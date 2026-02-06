// Email client using Resend integration
import { Resend } from 'resend';

let connectionSettings: any;

async function getCredentials() {
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME;
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=resend',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  if (!connectionSettings || (!connectionSettings.settings.api_key)) {
    throw new Error('Resend not connected');
  }
  return {
    apiKey: connectionSettings.settings.api_key, 
    fromEmail: connectionSettings.settings.from_email
  };
}

// WARNING: Never cache this client.
// Access tokens expire, so a new client must be created each time.
export async function getUncachableResendClient() {
  const credentials = await getCredentials();
  return {
    client: new Resend(credentials.apiKey),
    fromEmail: connectionSettings.settings.from_email
  };
}

export async function sendVerificationEmail(to: string, verificationToken: string, baseUrl: string) {
  const { client, fromEmail } = await getUncachableResendClient();
  
  const verificationLink = `${baseUrl}/verify-email?token=${verificationToken}`;
  
  await client.emails.send({
    from: fromEmail,
    to: to,
    subject: 'Verify your OSHA Mate Minutes account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #1e3a5f;">Almost There!</h1>
        <p>Thanks for signing up. Please verify your email address to continue setting up your account.</p>
        <div style="margin: 30px 0;">
          <a href="${verificationLink}" 
             style="background-color: #1e3a5f; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold;">
            Verify Email Address
          </a>
        </div>
        <p style="color: #666; font-size: 14px;">
          After verifying, you'll choose your plan and start your 14-day free trial.
        </p>
        <p style="color: #666; font-size: 14px;">
          Or copy and paste this link into your browser:<br>
          <a href="${verificationLink}">${verificationLink}</a>
        </p>
        <p style="color: #666; font-size: 14px;">
          This link expires in 24 hours.
        </p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #999; font-size: 12px;">
          OSHA Mate Minutes - Automated safety compliance for contractors
        </p>
      </div>
    `
  });
}

export async function sendWelcomeEmail(to: string, baseUrl?: string) {
  const siteUrl = baseUrl || 'https://oshamateminutes.com';
  const { client, fromEmail } = await getUncachableResendClient();
  
  await client.emails.send({
    from: fromEmail,
    to: to,
    subject: 'Email Verified - Choose Your Plan to Get Started',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #1e3a5f;">Email Verified!</h1>
        <p>Your email address has been confirmed. You're one step away from automated OSHA compliance.</p>
        <h2 style="color: #1e3a5f;">Next Step: Choose Your Plan</h2>
        <p>Select a plan and start your <strong>14-day free trial</strong> to begin receiving weekly safety meeting minutes every Monday at 6 AM.</p>
        <div style="margin: 30px 0;">
          <a href="${siteUrl}/choose-plan" 
             style="background-color: #f97316; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold; font-size: 16px;">
            Choose Your Plan →
          </a>
        </div>
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p style="margin: 0 0 10px 0; font-weight: bold; color: #1e3a5f;">What you'll get:</p>
          <ul style="margin: 0; padding-left: 20px; color: #333;">
            <li>Weekly OSHA-compliant safety meeting minutes PDF</li>
            <li>Trade-specific topics for HVAC, roofing, landscaping & more</li>
            <li>Print, sign, file — done in 5 minutes</li>
            <li>14-day free trial, cancel anytime</li>
          </ul>
        </div>
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #999; font-size: 12px;">
          Questions? Reply to this email or contact support@oshamateminutes.com
        </p>
      </div>
    `
  });
}

export async function sendSubscriptionActiveEmail(to: string) {
  const { client, fromEmail } = await getUncachableResendClient();
  
  await client.emails.send({
    from: fromEmail,
    to: to,
    subject: 'You\'re All Set! Your First Safety Minutes Arrive Monday',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #1e3a5f;">You're All Set! 🎉</h1>
        <p>Your subscription is active and your account is fully set up.</p>
        <h2 style="color: #1e3a5f;">What happens next?</h2>
        <ul>
          <li><strong>Every Monday at 6:00 AM</strong> — You'll receive your OSHA-compliant safety meeting minutes PDF</li>
          <li><strong>Print, sign, file</strong> — Done in 5 minutes</li>
          <li><strong>Stay compliant</strong> — We handle the topics, you handle the work</li>
        </ul>
        <p>Your first safety minutes will arrive this coming Monday morning.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #999; font-size: 12px;">
          Questions? Reply to this email or contact support@oshamateminutes.com
        </p>
      </div>
    `
  });
}

interface RenewalReminderDetails {
  to: string;
  planName: string;
  billingInterval: string;
  renewalDate: Date;
  renewalAmount: number;
  billingPortalUrl: string;
  reminderType: '30_days' | '14_days' | '3_days' | 'day_of';
}

export async function sendRenewalReminderEmail(details: RenewalReminderDetails) {
  const { client, fromEmail } = await getUncachableResendClient();
  
  const formattedDate = details.renewalDate.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  
  const formattedAmount = `$${(details.renewalAmount / 100).toFixed(2)}`;
  const intervalLabel = details.billingInterval === 'year' ? 'annually' : 'monthly';
  
  const subjects: Record<string, string> = {
    '30_days': `Reminder: Your ${details.planName} subscription renews in 30 days`,
    '14_days': `Reminder: Your ${details.planName} subscription renews in 2 weeks`,
    '3_days': `Reminder: Your ${details.planName} subscription renews in 3 days`,
    'day_of': `Your ${details.planName} subscription renews today`
  };
  
  const timeframes: Record<string, string> = {
    '30_days': 'in 30 days',
    '14_days': 'in 2 weeks',
    '3_days': 'in 3 days',
    'day_of': 'today'
  };
  
  await client.emails.send({
    from: fromEmail,
    to: details.to,
    subject: subjects[details.reminderType],
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #1e3a5f;">Subscription Renewal Reminder</h1>
        <p>This is a friendly reminder that your OSHA Mate Minutes subscription will renew ${timeframes[details.reminderType]}.</p>
        
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h2 style="color: #1e3a5f; margin-top: 0;">Subscription Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 8px 0; color: #666;">Plan:</td>
              <td style="padding: 8px 0; font-weight: bold;">${details.planName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Billing:</td>
              <td style="padding: 8px 0; font-weight: bold;">Billed ${intervalLabel}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Renewal Date:</td>
              <td style="padding: 8px 0; font-weight: bold;">${formattedDate}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #666;">Amount:</td>
              <td style="padding: 8px 0; font-weight: bold;">${formattedAmount}</td>
            </tr>
          </table>
        </div>
        
        <p>No action is needed if you wish to continue your subscription. Your card on file will be charged automatically.</p>
        
        <div style="margin: 30px 0;">
          <a href="${details.billingPortalUrl}" 
             style="background-color: #1e3a5f; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold;">
            Manage Subscription
          </a>
        </div>
        
        <p style="color: #666; font-size: 14px;">
          Use the link above to update your payment method, change your plan, or cancel your subscription.
        </p>
        
        <hr style="border: none; border-top: 1px solid #eee; margin: 30px 0;">
        <p style="color: #999; font-size: 12px;">
          Questions? Contact us at <a href="mailto:support@oshamateminutes.com">support@oshamateminutes.com</a>
        </p>
        <p style="color: #999; font-size: 12px;">
          OSHA Mate Minutes - Automated safety compliance for contractors
        </p>
      </div>
    `
  });
}
