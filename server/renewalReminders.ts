import { storage } from './storage';
import { sendRenewalReminderEmail } from './emailClient';
import { stripeService } from './stripeService';

const REMINDER_INTERVALS = [
  { type: '30_days' as const, daysBeforeRenewal: 30 },
  { type: '14_days' as const, daysBeforeRenewal: 14 },
  { type: '3_days' as const, daysBeforeRenewal: 3 },
  { type: 'day_of' as const, daysBeforeRenewal: 0 },
];

function getDaysDifference(date1: Date, date2: Date): number {
  const oneDay = 24 * 60 * 60 * 1000;
  return Math.round((date1.getTime() - date2.getTime()) / oneDay);
}

async function getBillingPortalUrl(customerId: string): Promise<string> {
  try {
    const session = await stripeService.createCustomerPortalSession(
      customerId,
      process.env.REPLIT_DOMAINS 
        ? `https://${process.env.REPLIT_DOMAINS.split(',')[0]}/dashboard`
        : 'https://oshamateminutes.com/dashboard'
    );
    return session.url;
  } catch (error) {
    console.error('Error creating billing portal session:', error);
    return 'https://oshamateminutes.com/dashboard';
  }
}

export async function processRenewalReminders(): Promise<void> {
  console.log('[RenewalReminders] Starting renewal reminder check...');
  
  try {
    const activeSubscriptions = await storage.getActiveSubscriptionsWithUsers();
    console.log(`[RenewalReminders] Found ${activeSubscriptions.length} active subscriptions`);
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (const { subscription, user } of activeSubscriptions) {
      if (!subscription.currentPeriodEnd) {
        console.log(`[RenewalReminders] Subscription ${subscription.id} has no renewal date, skipping`);
        continue;
      }
      
      const renewalDate = new Date(subscription.currentPeriodEnd);
      renewalDate.setHours(0, 0, 0, 0);
      
      const daysUntilRenewal = getDaysDifference(renewalDate, today);
      
      for (const reminder of REMINDER_INTERVALS) {
        if (daysUntilRenewal !== reminder.daysBeforeRenewal) {
          continue;
        }
        
        if (reminder.type !== 'day_of' && user.renewalReminderOptOut) {
          console.log(`[RenewalReminders] User ${user.id} opted out of reminders, skipping ${reminder.type}`);
          continue;
        }
        
        const alreadySent = await storage.hasReminderBeenSent(
          subscription.id,
          reminder.type,
          renewalDate
        );
        
        if (alreadySent) {
          console.log(`[RenewalReminders] Reminder ${reminder.type} already sent for subscription ${subscription.id}`);
          continue;
        }
        
        try {
          const stripePrice = await storage.getPrice(subscription.stripePriceId || '') as { product: string; unit_amount: number } | null;
          const stripeProduct = stripePrice 
            ? await storage.getProduct(stripePrice.product as string) as { name: string } | null
            : null;
          
          const planName: string = stripeProduct?.name || subscription.planType;
          const renewalAmount: number = stripePrice?.unit_amount || 0;
          
          const billingPortalUrl = subscription.stripeCustomerId 
            ? await getBillingPortalUrl(subscription.stripeCustomerId)
            : 'https://oshamateminutes.com/dashboard';
          
          if (process.env.NODE_ENV === 'development') {
            console.log(`[RenewalReminders] DEV MODE - Would send ${reminder.type} reminder to ${user.email}`);
            console.log({
              to: user.email,
              planName,
              billingInterval: subscription.billingInterval,
              renewalDate,
              renewalAmount,
              reminderType: reminder.type
            });
          } else {
            await sendRenewalReminderEmail({
              to: user.email,
              planName,
              billingInterval: subscription.billingInterval,
              renewalDate,
              renewalAmount,
              billingPortalUrl,
              reminderType: reminder.type
            });
            console.log(`[RenewalReminders] Sent ${reminder.type} reminder to ${user.email}`);
          }
          
          await storage.recordReminderSent({
            subscriptionId: subscription.id,
            reminderType: reminder.type,
            renewalDate
          });
          
        } catch (error) {
          console.error(`[RenewalReminders] Error sending reminder to ${user.email}:`, error);
        }
      }
    }
    
    console.log('[RenewalReminders] Renewal reminder check complete');
  } catch (error) {
    console.error('[RenewalReminders] Error processing renewal reminders:', error);
  }
}

let reminderInterval: NodeJS.Timeout | null = null;

export function startRenewalReminderScheduler(): void {
  console.log('[RenewalReminders] Starting scheduler - checking every hour');
  
  processRenewalReminders();
  
  reminderInterval = setInterval(() => {
    processRenewalReminders();
  }, 60 * 60 * 1000);
}

export function stopRenewalReminderScheduler(): void {
  if (reminderInterval) {
    clearInterval(reminderInterval);
    reminderInterval = null;
    console.log('[RenewalReminders] Scheduler stopped');
  }
}
