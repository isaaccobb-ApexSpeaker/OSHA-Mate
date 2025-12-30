import { Link } from "wouter";
import logoImage from "@assets/generated_images/oshamate_safety_compliance_logo.png";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={logoImage} alt="OSHAMate Logo" className="h-10 w-10" />
              <span className="text-xl font-heading font-bold uppercase tracking-tight">OSHAMate</span>
            </div>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: January 1, 2025</p>

        <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              By accessing or using OSHAMate's safety meeting minutes automation service ("Service"), you agree to be bound by these Terms of Service ("Terms"). If you disagree with any part of these terms, you may not access the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
            <p className="text-muted-foreground leading-relaxed">
              OSHAMate provides an automated safety meeting minutes generation and delivery service for contractors and businesses. The Service includes:
            </p>
            <ul className="list-disc pl-6 mt-4 space-y-2 text-muted-foreground">
              <li>Weekly generation of OSHA-compliant safety meeting minutes in PDF format</li>
              <li>Automated email delivery every Monday at 6:00 AM local time</li>
              <li>Access to our library of safety topics relevant to your industry</li>
              <li>Dashboard access for subscription management</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">3. Account Registration</h2>
            <p className="text-muted-foreground leading-relaxed">
              To use the Service, you must create an account by providing accurate, complete, and current information. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">4. Subscription and Payment</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              OSHAMate offers subscription-based pricing plans:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li><strong>Single Site Plan:</strong> $99/month - Includes weekly PDF delivery to 1 email recipient</li>
              <li><strong>Multi-Crew Plan:</strong> $149/month - Includes weekly PDF delivery to up to 3 email recipients with priority delivery</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              All plans include a 14-day free trial. Payment is processed securely through Stripe. Subscriptions automatically renew monthly unless cancelled. You may cancel your subscription at any time through your account dashboard or by contacting support.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">5. Refund Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you are not satisfied with the Service, you may request a refund within 30 days of your initial payment. After the 30-day period, refunds are provided at our discretion on a prorated basis. To request a refund, contact us at support@oshamate.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">6. Acceptable Use</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You agree not to:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
              <li>Use the Service for any unlawful purpose</li>
              <li>Share your account credentials with unauthorized parties</li>
              <li>Resell, redistribute, or commercially exploit the Service without authorization</li>
              <li>Attempt to reverse engineer, decompile, or disassemble any part of the Service</li>
              <li>Interfere with or disrupt the Service or servers</li>
              <li>Use automated systems to access the Service without permission</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">7. Intellectual Property</h2>
            <p className="text-muted-foreground leading-relaxed">
              The Service, including all content, features, and functionality, is owned by OSHAMate and is protected by copyright, trademark, and other intellectual property laws. You are granted a limited, non-exclusive, non-transferable license to use the Service for your internal business purposes only.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">8. Disclaimer of Warranties</h2>
            <p className="text-muted-foreground leading-relaxed">
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. OSHAMate does not warrant that the Service will be uninterrupted, error-free, or completely secure. While we strive to provide accurate safety information, the generated minutes are intended as a starting point and should be reviewed by qualified safety personnel.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">9. Limitation of Liability</h2>
            <p className="text-muted-foreground leading-relaxed">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, OSHAMate SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR BUSINESS OPPORTUNITIES. Our total liability shall not exceed the amount paid by you to OSHAMate in the twelve (12) months preceding the claim.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">10. Indemnification</h2>
            <p className="text-muted-foreground leading-relaxed">
              You agree to indemnify and hold harmless OSHAMate, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from your use of the Service or violation of these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">11. Termination</h2>
            <p className="text-muted-foreground leading-relaxed">
              We may terminate or suspend your account immediately, without prior notice, for conduct that we determine violates these Terms or is harmful to other users, us, or third parties. Upon termination, your right to use the Service will immediately cease.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">12. Changes to Terms</h2>
            <p className="text-muted-foreground leading-relaxed">
              We reserve the right to modify these Terms at any time. We will notify you of material changes by email or through the Service. Your continued use of the Service after such modifications constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">13. Governing Law</h2>
            <p className="text-muted-foreground leading-relaxed">
              These Terms shall be governed by and construed in accordance with the laws of the State of Delaware, United States, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-4">14. Contact Information</h2>
            <p className="text-muted-foreground leading-relaxed">
              If you have any questions about these Terms, please contact us at:
            </p>
            <p className="text-muted-foreground mt-4">
              <strong>Email:</strong> support@oshamate.com<br />
              <strong>Address:</strong> OSHAMate, LLC
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t">
          <Link href="/">
            <span className="text-primary hover:underline cursor-pointer">← Back to Home</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
