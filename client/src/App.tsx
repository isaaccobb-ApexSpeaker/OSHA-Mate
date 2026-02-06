import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import LandingPage from "@/pages/landing-page";
import Dashboard from "@/pages/dashboard";
import AuthPage from "@/pages/auth-page";
import ChoosePlan from "@/pages/choose-plan";
import TermsOfService from "@/pages/terms-of-service";
import PrivacyPolicy from "@/pages/privacy-policy";
import VerifyEmail from "@/pages/verify-email";
import ThankYou from "@/pages/thank-you";
import OshaComplianceGuide from "@/pages/blog/osha-compliance-guide";
import OshaExpectations from "@/pages/blog/osha-expectations";
import OshaSmallContractors from "@/pages/blog/osha-small-contractors";
import ToolboxTalkTopics from "@/pages/blog/toolbox-talk-topics";
import SafetyMeetingTemplate from "@/pages/blog/safety-meeting-template";
import BlogIndex from "@/pages/blog/index";

function Router() {
  return (
    <Switch>
      <Route path="/" component={LandingPage} />
      <Route path="/auth" component={AuthPage} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/choose-plan" component={ChoosePlan} />
      <Route path="/verify-email" component={VerifyEmail} />
      <Route path="/thank-you" component={ThankYou} />
      <Route path="/blog" component={BlogIndex} />
      <Route path="/blog/osha-compliance-guide" component={OshaComplianceGuide} />
      <Route path="/blog/osha-expectations" component={OshaExpectations} />
      <Route path="/blog/osha-small-contractors" component={OshaSmallContractors} />
      <Route path="/blog/toolbox-talk-topics" component={ToolboxTalkTopics} />
      <Route path="/blog/safety-meeting-template" component={SafetyMeetingTemplate} />
      <Route path="/terms" component={TermsOfService} />
      <Route path="/privacy" component={PrivacyPolicy} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;