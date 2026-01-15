import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Re-export chat models
export { conversations, messages } from "./models/chat";
export type { Conversation, Message, InsertConversation, InsertMessage } from "./models/chat";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  companyName: text("company_name"),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  emailVerified: timestamp("email_verified"),
  verificationToken: text("verification_token"),
  verificationTokenExpires: timestamp("verification_token_expires"),
  renewalReminderOptOut: boolean("renewal_reminder_opt_out").notNull().default(false),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const subscriptions = pgTable("subscriptions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  stripeCustomerId: text("stripe_customer_id"),
  stripeSubscriptionId: text("stripe_subscription_id"),
  stripePriceId: text("stripe_price_id"),
  status: text("status").notNull().default("trialing"), // trialing, active, canceled, past_due
  planType: text("plan_type").notNull(), // single-site, multi-crew
  billingInterval: text("billing_interval").notNull().default("month"), // month, year
  recipientEmails: text("recipient_emails").array(), // For multi-crew plans
  trialEndsAt: timestamp("trial_ends_at"),
  currentPeriodEnd: timestamp("current_period_end"),
  canceledAt: timestamp("canceled_at"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
  updatedAt: timestamp("updated_at").notNull().default(sql`now()`),
});

export const safetyMinutes = pgTable("safety_minutes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: 'cascade' }),
  topic: text("topic").notNull(),
  content: text("content").notNull(),
  weekOf: timestamp("week_of").notNull(),
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const renewalRemindersSent = pgTable("renewal_reminders_sent", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  subscriptionId: varchar("subscription_id").notNull().references(() => subscriptions.id, { onDelete: 'cascade' }),
  reminderType: text("reminder_type").notNull(), // 30_days, 14_days, 3_days, day_of
  renewalDate: timestamp("renewal_date").notNull(),
  sentAt: timestamp("sent_at").notNull().default(sql`now()`),
});
// Note: Unique index on (subscription_id, reminder_type, date_trunc('day', renewal_date)) 
// is created via SQL migration for idempotency

// Insert Schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  companyName: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const insertSubscriptionSchema = createInsertSchema(subscriptions).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertSafetyMinutesSchema = createInsertSchema(safetyMinutes).omit({
  id: true,
  createdAt: true,
});

export const insertRenewalReminderSchema = createInsertSchema(renewalRemindersSent).omit({
  id: true,
  sentAt: true,
});

// Types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertSubscription = z.infer<typeof insertSubscriptionSchema>;
export type Subscription = typeof subscriptions.$inferSelect;

export type InsertSafetyMinutes = z.infer<typeof insertSafetyMinutesSchema>;
export type SafetyMinutes = typeof safetyMinutes.$inferSelect;

export type InsertRenewalReminder = z.infer<typeof insertRenewalReminderSchema>;
export type RenewalReminderSent = typeof renewalRemindersSent.$inferSelect;
