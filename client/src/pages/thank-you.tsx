import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle, Mail, Calendar, ArrowRight } from "lucide-react";
import logoImage from "@assets/generated_images/osha_mate_minutes_logo.png";

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center p-4">
      <Card className="w-full max-w-lg text-center">
        <CardContent className="pt-8 pb-8 px-8">
          <div className="flex justify-center mb-6">
            <img src={logoImage} alt="OSHA Mate Minutes" className="h-16" />
          </div>
          
          <div className="bg-green-100 dark:bg-green-900/30 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          
          <h1 className="text-3xl font-bold mb-4">Thank You for Subscribing!</h1>
          
          <p className="text-lg text-muted-foreground mb-8">
            Your subscription is now active. You're all set to receive OSHA-compliant safety meeting minutes.
          </p>
          
          <div className="bg-slate-100 dark:bg-slate-800 rounded-lg p-6 mb-8 text-left">
            <h2 className="font-semibold mb-4">What happens next:</h2>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>Your first safety meeting minutes will be emailed to you on Monday at 6:00 AM</span>
              </li>
              <li className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>You'll receive new minutes every week automatically</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                <span>Access your dashboard anytime to view past minutes and manage your subscription</span>
              </li>
            </ul>
          </div>
          
          <Link href="/dashboard">
            <Button size="lg" className="w-full font-bold" data-testid="button-go-to-dashboard">
              Go to Dashboard
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          
          <p className="text-sm text-muted-foreground mt-6">
            Questions? Contact us at support@oshamateminutes.com
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
