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
        <h1 style="color: #1e3a5f;">Welcome to OSHA Mate Minutes!</h1>
        <p>Thanks for signing up. Please verify your email address to start receiving your weekly safety meeting minutes.</p>
        <div style="margin: 30px 0;">
          <a href="${verificationLink}" 
             style="background-color: #1e3a5f; color: white; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold;">
            Verify Email Address
          </a>
        </div>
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

export async function sendWelcomeEmail(to: string) {
  const { client, fromEmail } = await getUncachableResendClient();
  
  await client.emails.send({
    from: fromEmail,
    to: to,
    subject: 'Welcome to OSHA Mate Minutes - Your first minutes arrive Monday!',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h1 style="color: #1e3a5f;">You're All Set!</h1>
        <p>Your email is verified and your account is active.</p>
        <h2 style="color: #1e3a5f;">What happens next?</h2>
        <ul>
          <li><strong>Every Monday at 6:00 AM</strong> - You'll receive your OSHA-compliant safety meeting minutes PDF</li>
          <li><strong>Print, sign, file</strong> - Done in 5 minutes</li>
          <li><strong>Stay compliant</strong> - We handle the topics, you handle the work</li>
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
