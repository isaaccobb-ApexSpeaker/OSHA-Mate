import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
const { Pool } = pkg;
import { eq } from "drizzle-orm";
import { users, subscriptions, safetyMinutes } from "@shared/schema";
import type { 
  User, 
  InsertUser, 
  Subscription, 
  InsertSubscription,
  SafetyMinutes,
  InsertSafetyMinutes 
} from "@shared/schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Subscription operations
  getSubscription(userId: string): Promise<Subscription | undefined>;
  createSubscription(subscription: InsertSubscription): Promise<Subscription>;
  updateSubscription(id: string, data: Partial<Subscription>): Promise<Subscription>;
  
  // Safety Minutes operations
  getSafetyMinutes(userId: string, limit?: number): Promise<SafetyMinutes[]>;
  createSafetyMinutes(minutes: InsertSafetyMinutes): Promise<SafetyMinutes>;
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
}

export const storage = new DatabaseStorage();
