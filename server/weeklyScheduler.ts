import { storage } from "./storage";
import { generateMinutesContent, generatePDF } from "./minutesGenerator";
import { getWeeklyTopic, getWeekNumber } from "./safetyTopics";
import { getUncachableResendClient } from "./emailClient";

let schedulerInterval: NodeJS.Timeout | null = null;

async function sendMinutesToSubscriber(
  userId: string,
  email: string,
  companyName: string | null,
  planType: string
): Promise<boolean> {
  try {
    const weekNumber = getWeekNumber();
    const topic = getWeeklyTopic(weekNumber);

    console.log(`[WeeklyMinutes] Generating minutes for ${email} - Topic: "${topic.title}"`);

    const content = await generateMinutesContent(topic, companyName || undefined);
    const pdf = await generatePDF(content, topic.title, companyName || undefined);

    const today = new Date();
    const weekOf = new Date(today);
    weekOf.setDate(weekOf.getDate() - weekOf.getDay() + 1);

    const { client, fromEmail } = await getUncachableResendClient();

    const dateStr = today.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });

    await client.emails.send({
      from: fromEmail,
      to: email,
      subject: `Your Safety Meeting Minutes - ${topic.title} (${dateStr})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background-color: #1e3a5f; padding: 20px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 22px;">OSHA Mate Minutes</h1>
            <p style="color: #94a3b8; margin: 5px 0 0 0; font-size: 13px;">Weekly Safety Meeting Minutes</p>
          </div>
          
          <div style="padding: 30px 20px;">
            <p style="color: #333;">Good morning${companyName ? ', ' + companyName : ''}!</p>
            
            <p style="color: #333;">Your safety meeting minutes for this week are attached. This week's topic:</p>
            
            <div style="background-color: #f8fafc; border-left: 4px solid #f97316; padding: 15px 20px; margin: 20px 0;">
              <h2 style="color: #1e3a5f; margin: 0 0 5px 0; font-size: 18px;">${topic.title}</h2>
              <p style="color: #666; margin: 0; font-size: 14px;">Category: ${topic.category}</p>
            </div>
            
            <h3 style="color: #1e3a5f;">How to use these minutes:</h3>
            <ol style="color: #333; line-height: 1.8;">
              <li><strong>Print</strong> the attached PDF</li>
              <li><strong>Gather</strong> your crew for a 5-10 minute meeting</li>
              <li><strong>Read</strong> through the topic discussion points</li>
              <li><strong>Have everyone sign</strong> the attendance sheet</li>
              <li><strong>File</strong> the signed document for your records</li>
            </ol>
            
            <p style="color: #666; font-size: 14px; margin-top: 20px;">
              Keep signed copies for at least 5 years. OSHA may request documentation of safety training during inspections.
            </p>
          </div>
          
          <div style="background-color: #f8fafc; padding: 15px 20px; border-top: 1px solid #e2e8f0;">
            <p style="color: #999; font-size: 12px; margin: 0;">
              OSHA Mate Minutes - Automated safety compliance for contractors<br>
              Questions? Reply to this email or contact support@oshamateminutes.com
            </p>
          </div>
        </div>
      `,
      attachments: [
        {
          filename: `Safety-Minutes-${today.toISOString().split('T')[0]}.pdf`,
          content: pdf.toString('base64'),
          contentType: 'application/pdf',
        }
      ],
    });

    await storage.createSafetyMinutes({
      userId,
      topic: topic.title,
      content,
      weekOf,
      sentAt: new Date(),
    });

    console.log(`[WeeklyMinutes] Successfully sent minutes to ${email}`);
    return true;
  } catch (error) {
    console.error(`[WeeklyMinutes] Failed to send minutes to ${email}:`, error);
    return false;
  }
}

export async function processWeeklyMinutes(): Promise<{ sent: number; failed: number }> {
  console.log('[WeeklyMinutes] Starting weekly minutes generation...');

  const activeSubscriptions = await storage.getActiveSubscriptionsWithUsers();
  console.log(`[WeeklyMinutes] Found ${activeSubscriptions.length} active subscriptions`);

  let sent = 0;
  let failed = 0;

  for (const { subscription, user } of activeSubscriptions) {
    if (subscription.status !== 'active' && subscription.status !== 'trialing') {
      continue;
    }

    const today = new Date();
    const weekOf = new Date(today);
    weekOf.setDate(weekOf.getDate() - weekOf.getDay() + 1);
    weekOf.setHours(0, 0, 0, 0);

    const existingMinutes = await storage.getSafetyMinutes(user.id, 5);
    const alreadySentThisWeek = existingMinutes.some(m => {
      const mWeek = new Date(m.weekOf);
      mWeek.setHours(0, 0, 0, 0);
      return mWeek.getTime() === weekOf.getTime();
    });

    if (alreadySentThisWeek) {
      console.log(`[WeeklyMinutes] Skipping ${user.email} - minutes already sent for week of ${weekOf.toISOString().split('T')[0]}`);
      continue;
    }

    const success = await sendMinutesToSubscriber(
      user.id,
      user.email,
      user.companyName,
      subscription.planType
    );

    if (success) {
      sent++;
    } else {
      failed++;
    }

    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  console.log(`[WeeklyMinutes] Complete. Sent: ${sent}, Failed: ${failed}`);
  return { sent, failed };
}

export async function sendMinutesNow(userId: string): Promise<boolean> {
  const user = await storage.getUser(userId);
  if (!user) {
    throw new Error('User not found');
  }

  const subscription = await storage.getSubscription(userId);
  if (!subscription || (subscription.status !== 'active' && subscription.status !== 'trialing')) {
    throw new Error('No active subscription found');
  }

  return sendMinutesToSubscriber(
    user.id,
    user.email,
    user.companyName,
    subscription.planType
  );
}

function getEasternTime(): { day: number; hour: number; dateStr: string } {
  const now = new Date();
  const eastern = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    weekday: 'short',
    hour: 'numeric',
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const parts: Record<string, string> = {};
  for (const part of eastern) {
    parts[part.type] = part.value;
  }

  const dayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const day = dayMap[parts.weekday] ?? now.getDay();
  const hour = parseInt(parts.hour, 10);
  const dateStr = `${parts.year}-${parts.month}-${parts.day}`;

  return { day, hour, dateStr };
}

function isMonday6AM(): boolean {
  const { day, hour } = getEasternTime();
  return day === 1 && hour === 6;
}

let lastRunDate: string | null = null;

async function checkAndSend(): Promise<void> {
  const { dateStr } = getEasternTime();

  if (isMonday6AM() && lastRunDate !== dateStr) {
    console.log('[WeeklyMinutes] Monday 6 AM ET detected - triggering weekly send');
    lastRunDate = dateStr;
    try {
      await processWeeklyMinutes();
    } catch (error) {
      console.error('[WeeklyMinutes] Error during scheduled send:', error);
    }
  }
}

export function startWeeklyScheduler(): void {
  console.log('[WeeklyMinutes] Starting weekly scheduler - checking every 30 minutes');

  checkAndSend();

  schedulerInterval = setInterval(() => {
    checkAndSend();
  }, 30 * 60 * 1000);
}

export function stopWeeklyScheduler(): void {
  if (schedulerInterval) {
    clearInterval(schedulerInterval);
    schedulerInterval = null;
  }
}
