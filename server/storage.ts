import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
const { Pool } = pkg;
import { eq, sql } from "drizzle-orm";
import { users, subscriptions, safetyMinutes, renewalRemindersSent } from "@shared/schema";
import type { 
  User, 
  InsertUser, 
  Subscription, 
  InsertSubscription,
  SafetyMinutes,
  InsertSafetyMinutes,
  InsertRenewalReminder,
  RenewalReminderSent
} from "@shared/schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByVerificationToken(token: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUserStripeInfo(userId: string, stripeInfo: {
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
  }): Promise<User>;
  setVerificationToken(userId: string, token: string, expires: Date): Promise<User>;
  verifyEmail(userId: string): Promise<User>;
  
  // Subscription operations
  getSubscription(userId: string): Promise<Subscription | undefined>;
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  updateSubscription(id: string, data: Partial<Subscription>): Promise<Subscription>;
  
  // Safety Minutes operations
  getSafetyMinutes(userId: string, limit?: number): Promise<SafetyMinutes[]>;
  createSafetyMinutes(minutes: InsertSafetyMinutes): Promise<SafetyMinutes>;
  
  // Renewal reminder operations
  getActiveSubscriptionsWithUsers(): Promise<Array<{subscription: Subscription, user: User}>>;
  hasReminderBeenSent(subscriptionId: string, reminderType: string, renewalDate: Date): Promise<boolean>;
  recordReminderSent(reminder: InsertRenewalReminder): Promise<RenewalReminderSent>;
  updateUserRenewalOptOut(userId: string, optOut: boolean): Promise<User>;
  
  // Stripe data queries
  getProduct(productId: string): Promise<any>;
  listProducts(active?: boolean, limit?: number, offset?: number): Promise<any[]>;
  listProductsWithPrices(active?: boolean, limit?: number, offset?: number): Promise<any[]>;
  getPrice(priceId: string): Promise<any>;
  getPricesForProduct(productId: string): Promise<any[]>;
  getStripeSubscription(subscriptionId: string): Promise<any>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  async updateUserStripeInfo(userId: string, stripeInfo: {
    stripeCustomerId?: string;
    stripeSubscriptionId?: string;
  }): Promise<User> {
    const [user] = await db.update(users).set(stripeInfo).where(eq(users.id, userId)).returning();
    return user;
  }

  async getUserByVerificationToken(token: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.verificationToken, token)).limit(1);
    return user;
  }

  async setVerificationToken(userId: string, token: string, expires: Date): Promise<User> {
    const [user] = await db.update(users).set({
      verificationToken: token,
      verificationTokenExpires: expires
    }).where(eq(users.id, userId)).returning();
    return user;
  }

  async verifyEmail(userId: string): Promise<User> {
    const [user] = await db.update(users).set({
      emailVerified: new Date(),
      verificationToken: null,
      verificationTokenExpires: null
    }).where(eq(users.id, userId)).returning();
    return user;
  }

  async getSubscription(userId: string): Promise<Subscription | undefined> {
    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.userId, userId))
      .limit(1);
    return subscription;
  }

  async createSubscription(insertSubscription: InsertSubscription): Promise<Subscription> {
    const [subscription] = await db.insert(subscriptions).values(insertSubscription).returning();
    return subscription;
  }

  async updateSubscription(id: string, data: Partial<Subscription>): Promise<Subscription> {
    const [subscription] = await db
      .update(subscriptions)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(subscriptions.id, id))
      .returning();
    return subscription;
  }

  async getSafetyMinutes(userId: string, limit: number = 10): Promise<SafetyMinutes[]> {
    return await db
      .select()
      .from(safetyMinutes)
      .where(eq(safetyMinutes.userId, userId))
      .orderBy(safetyMinutes.weekOf)
      .limit(limit);
  }

  async createSafetyMinutes(insertMinutes: InsertSafetyMinutes): Promise<SafetyMinutes> {
    const [minutes] = await db.insert(safetyMinutes).values(insertMinutes).returning();
    return minutes;
  }

  // Renewal reminder operations
  async getActiveSubscriptionsWithUsers(): Promise<Array<{subscription: Subscription, user: User}>> {
    const result = await db
      .select({
        subscription: subscriptions,
        user: users
      })
      .from(subscriptions)
      .innerJoin(users, eq(subscriptions.userId, users.id))
      .where(eq(subscriptions.status, 'active'));
    return result;
  }

  async hasReminderBeenSent(subscriptionId: string, reminderType: string, renewalDate: Date): Promise<boolean> {
    const [existing] = await db
      .select()
      .from(renewalRemindersSent)
      .where(eq(renewalRemindersSent.subscriptionId, subscriptionId))
      .limit(1);
    
    if (!existing) return false;
    
    const results = await db
      .select()
      .from(renewalRemindersSent)
      .where(eq(renewalRemindersSent.subscriptionId, subscriptionId));
    
    return results.some(r => 
      r.reminderType === reminderType && 
      r.renewalDate.getTime() === renewalDate.getTime()
    );
  }

  async recordReminderSent(reminder: InsertRenewalReminder): Promise<RenewalReminderSent> {
    const [record] = await db.insert(renewalRemindersSent).values(reminder).returning();
    return record;
  }

  async updateUserRenewalOptOut(userId: string, optOut: boolean): Promise<User> {
    const [user] = await db
      .update(users)
      .set({ renewalReminderOptOut: optOut })
      .where(eq(users.id, userId))
      .returning();
    return user;
  }

  // Query Stripe data from stripe.* tables
  async getProduct(productId: string) {
    const result = await db.execute(
      sql`SELECT * FROM stripe.products WHERE id = ${productId}`
    );
    return result.rows[0] || null;
  }

  async listProducts(active = true, limit = 20, offset = 0) {
    const result = await db.execute(
      sql`SELECT * FROM stripe.products WHERE active = ${active} ORDER BY created DESC LIMIT ${limit} OFFSET ${offset}`
    );
    return result.rows;
  }

  async listProductsWithPrices(active = true, limit = 20, offset = 0) {
    const result = await db.execute(
      sql`
        WITH paginated_products AS (
          SELECT id, name, description, metadata, active
          FROM stripe.products
          WHERE active = ${active}
          ORDER BY created DESC
          LIMIT ${limit} OFFSET ${offset}
        )
        SELECT 
          p.id as product_id,
          p.name as product_name,
          p.description as product_description,
          p.active as product_active,
          p.metadata as product_metadata,
          pr.id as price_id,
          pr.unit_amount,
          pr.currency,
          pr.recurring,
          pr.active as price_active,
          pr.metadata as price_metadata
        FROM paginated_products p
        LEFT JOIN stripe.prices pr ON pr.product = p.id AND pr.active = true
        ORDER BY p.id, pr.unit_amount
      `
    );
    return result.rows;
  }

  async getPrice(priceId: string) {
    const result = await db.execute(
      sql`SELECT * FROM stripe.prices WHERE id = ${priceId}`
    );
    return result.rows[0] || null;
  }

  async getPricesForProduct(productId: string) {
    const result = await db.execute(
      sql`SELECT * FROM stripe.prices WHERE product = ${productId} AND active = true`
    );
    return result.rows;
  }

  async getStripeSubscription(subscriptionId: string) {
    const result = await db.execute(
      sql`SELECT * FROM stripe.subscriptions WHERE id = ${subscriptionId}`
    );
    return result.rows[0] || null;
  }
}

export const storage = new DatabaseStorage();
