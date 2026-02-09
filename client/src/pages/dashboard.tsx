import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CreditCard, CheckCircle, Clock, FileText, Settings, LogOut, Loader2, Send, Mail } from "lucide-react";
import logoImage from "@assets/3416FCD8-9100-4575-8C62-54DAB94F5BC2_1767122133571.png";
import { getMe, logout, getSubscription, getProducts, createCheckout, getSafetyMinutes, sendMinutesNow } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);
  const [subscription, setSubscription] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [pastMinutes, setPastMinutes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);
  const [sendingMinutes, setSendingMinutes] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'minutes' | 'subscription' | 'settings'>('overview');
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [userData, subData, productsData, minutesData] = await Promise.all([
        getMe(),
        getSubscription(),
        getProducts(),
        getSafetyMinutes(20).catch(() => ({ minutes: [] })),
      ]);

      setUser(userData.user);
      setSubscription(subData);
      setProducts(productsData.data || []);
      setPastMinutes(minutesData.minutes || []);

      const subStatus = subData?.subscription?.status;
      if (!subStatus || (subStatus !== 'active' && subStatus !== 'trialing')) {
        setLocation('/choose-plan');
        return;
      }
    } catch (error: any) {
      if (error.message.includes('Not authenticated')) {
        setLocation('/auth');
      } else {
        toast({
          title: "Error loading data",
          description: error.message,
          variant: "destructive",
        });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      setLocation('/');
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleUpgrade = async (priceId: string, planType: string) => {
    setCheckingOut(true);
    try {
      const { url } = await createCheckout(priceId, planType);
      window.location.href = url;
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
      setCheckingOut(false);
    }
  };

  const handleSendMinutesNow = async () => {
    setSendingMinutes(true);
    try {
      const result = await sendMinutesNow();
      toast({
        title: "Minutes Sent!",
        description: result.message,
      });
      const minutesData = await getSafetyMinutes(20).catch(() => ({ minutes: [] }));
      setPastMinutes(minutesData.minutes || []);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setSendingMinutes(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const multiCrewProduct = products.find(p => p.metadata?.planType === 'multi-crew');
  const multiCrewPrice = multiCrewProduct?.prices?.[0];

  const daysRemaining = subscription?.subscription?.trialEndsAt 
    ? Math.max(0, Math.ceil((new Date(subscription.subscription.trialEndsAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)))
    : 14;

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col md:flex-row">
      <aside className="w-full md:w-64 bg-white dark:bg-slate-800 border-r border-border md:min-h-screen flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center">
            <img src={logoImage} alt="OSHA Mate Minutes" className="h-10" />
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Button 
            variant={activeTab === 'overview' ? 'secondary' : 'ghost'} 
            className={`w-full justify-start ${activeTab === 'overview' ? 'font-bold' : 'font-medium text-slate-600 dark:text-slate-300'}`}
            onClick={() => setActiveTab('overview')}
            data-testid="button-tab-overview"
          >
            <Clock className="mr-2 h-4 w-4" /> Overview
          </Button>
          <Button 
            variant={activeTab === 'minutes' ? 'secondary' : 'ghost'} 
            className={`w-full justify-start ${activeTab === 'minutes' ? 'font-bold' : 'font-medium text-slate-600 dark:text-slate-300'}`}
            onClick={() => setActiveTab('minutes')}
            data-testid="button-tab-minutes"
          >
            <FileText className="mr-2 h-4 w-4" /> Past Minutes
          </Button>
          <Button 
            variant={activeTab === 'subscription' ? 'secondary' : 'ghost'} 
            className={`w-full justify-start ${activeTab === 'subscription' ? 'font-bold' : 'font-medium text-slate-600 dark:text-slate-300'}`}
            onClick={() => setActiveTab('subscription')}
            data-testid="button-tab-subscription"
          >
            <CreditCard className="mr-2 h-4 w-4" /> Subscription
          </Button>
        </nav>

        <div className="p-4 border-t border-border">
          <Button 
            variant="outline" 
            className="w-full justify-start text-destructive hover:text-destructive"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="mr-2 h-4 w-4" /> Sign Out
          </Button>
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-12">
        <div className="max-w-4xl mx-auto">

          {activeTab === 'overview' && (
            <>
              <header className="mb-8">
                <h1 className="text-3xl font-heading font-bold mb-2">Welcome{user?.companyName ? `, ${user.companyName}` : ''}!</h1>
                <p className="text-muted-foreground">Your safety meeting minutes are delivered every Monday at 6 AM.</p>
              </header>

              {subscription?.subscription?.status === 'trialing' && (
                <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-8 flex items-start gap-4">
                  <Clock className="h-6 w-6 text-orange-600 mt-1 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-bold text-orange-800 dark:text-orange-200" data-testid="text-trial-status">
                      Trial Active: {daysRemaining} Days Remaining
                    </h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300 mb-3">
                      Your free trial ends on {new Date(subscription.subscription.trialEndsAt).toLocaleDateString()}.
                    </p>
                    <div className="w-full bg-orange-200 dark:bg-orange-800 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${(daysRemaining / 14) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid gap-6 md:grid-cols-2 mb-8">
                <Card className="border-primary/20 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <Send className="h-5 w-5 text-primary" />
                      Send Minutes Now
                    </CardTitle>
                    <CardDescription>Generate and send this week's safety minutes to your email right now</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button
                      className="w-full font-bold uppercase bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500"
                      size="lg"
                      onClick={handleSendMinutesNow}
                      disabled={sendingMinutes}
                      data-testid="button-send-minutes-now"
                    >
                      {sendingMinutes ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Generating & Sending...
                        </>
                      ) : (
                        <>
                          <Mail className="mr-2 h-4 w-4" />
                          Send My Minutes Now
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-center text-muted-foreground mt-3">
                      AI-generated OSHA-compliant meeting minutes delivered as a PDF to your inbox
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-slate-50 dark:bg-slate-800/50">
                  <CardHeader>
                    <CardTitle className="text-lg">Your Plan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-baseline mb-4 border-b pb-4">
                      <div>
                        <h3 className="text-xl font-bold text-primary" data-testid="text-plan-name">
                          {subscription?.subscription?.planType === 'multi-crew' ? 'Multi-Crew' : 'Single Site'}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {subscription?.subscription?.planType === 'multi-crew' ? 'Up to 3 recipients' : '1 recipient'}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-bold" data-testid="text-plan-price">
                          ${subscription?.subscription?.planType === 'multi-crew' ? '149' : '99'}
                        </span>
                        <span className="text-muted-foreground">/mo</span>
                      </div>
                    </div>
                    <ul className="space-y-2">
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        Weekly PDF Minutes
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        Monday 6 AM Delivery
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        OSHA-Compliant Content
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>

              {pastMinutes.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Recent Minutes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {pastMinutes.slice(0, 5).map((m: any) => (
                        <div key={m.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg" data-testid={`row-minutes-${m.id}`}>
                          <div className="flex items-center gap-3">
                            <FileText className="h-4 w-4 text-primary" />
                            <div>
                              <p className="font-medium text-sm">{m.topic}</p>
                              <p className="text-xs text-muted-foreground">
                                Week of {new Date(m.weekOf).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            {m.sentAt && (
                              <span className="text-xs text-green-600 flex items-center gap-1">
                                <CheckCircle className="h-3 w-3" /> Sent
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    {pastMinutes.length > 5 && (
                      <Button 
                        variant="ghost" 
                        className="w-full mt-4 text-primary"
                        onClick={() => setActiveTab('minutes')}
                      >
                        View All Minutes
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )}
            </>
          )}

          {activeTab === 'minutes' && (
            <>
              <header className="mb-8">
                <h1 className="text-3xl font-heading font-bold mb-2">Past Minutes</h1>
                <p className="text-muted-foreground">All safety meeting minutes that have been generated and sent.</p>
              </header>

              {pastMinutes.length === 0 ? (
                <Card className="text-center py-12">
                  <CardContent>
                    <FileText className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-bold mb-2">No minutes yet</h3>
                    <p className="text-muted-foreground mb-6">Your first safety minutes will be generated and sent on Monday at 6 AM.</p>
                    <Button
                      onClick={handleSendMinutesNow}
                      disabled={sendingMinutes}
                      data-testid="button-send-first-minutes"
                    >
                      {sendingMinutes ? (
                        <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</>
                      ) : (
                        <><Send className="mr-2 h-4 w-4" /> Send My First Minutes Now</>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-3">
                  {pastMinutes.map((m: any) => (
                    <Card key={m.id} data-testid={`card-minutes-${m.id}`}>
                      <CardContent className="flex items-center justify-between p-4">
                        <div className="flex items-center gap-4">
                          <div className="bg-primary/10 p-2 rounded-lg">
                            <FileText className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <p className="font-bold">{m.topic}</p>
                            <p className="text-sm text-muted-foreground">
                              Week of {new Date(m.weekOf).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          {m.sentAt ? (
                            <span className="text-sm text-green-600 flex items-center gap-1">
                              <CheckCircle className="h-4 w-4" /> 
                              Sent {new Date(m.sentAt).toLocaleDateString()}
                            </span>
                          ) : (
                            <span className="text-sm text-muted-foreground">Pending</span>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </>
          )}

          {activeTab === 'subscription' && (
            <>
              <header className="mb-8">
                <h1 className="text-3xl font-heading font-bold mb-2">Billing & Subscription</h1>
                <p className="text-muted-foreground">Manage your payment method and plan.</p>
              </header>

              {subscription?.subscription?.status === 'trialing' && (
                <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-8 flex items-start gap-4">
                  <Clock className="h-6 w-6 text-orange-600 mt-1" />
                  <div className="flex-1">
                    <h3 className="font-bold text-orange-800 dark:text-orange-200">
                      Trial Active: {daysRemaining} Days Remaining
                    </h3>
                    <p className="text-sm text-orange-700 dark:text-orange-300 mb-3">
                      Your free trial ends on {new Date(subscription.subscription.trialEndsAt).toLocaleDateString()}.
                    </p>
                    <div className="w-full bg-orange-200 dark:bg-orange-800 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${(daysRemaining / 14) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
              )}

              <div className="grid gap-8 md:grid-cols-2">
                <Card className="border-primary/20 shadow-md">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5 text-primary" />
                      Complete Setup
                    </CardTitle>
                    <CardDescription>Add payment to activate your subscription</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg">
                        <p className="text-sm text-muted-foreground mb-2">You're on the</p>
                        <p className="text-2xl font-bold text-primary">
                          {subscription?.subscription?.planType === 'multi-crew' ? 'Multi-Crew' : 'Single Site'} Plan
                        </p>
                      </div>
                      
                      {multiCrewPrice && (
                        <Button 
                          className="w-full font-bold uppercase mt-4" 
                          size="lg"
                          onClick={() => handleUpgrade(multiCrewPrice.id, 'multi-crew')}
                          disabled={checkingOut}
                          data-testid="button-activate-subscription"
                        >
                          {checkingOut ? (
                            <>
                              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                              Processing...
                            </>
                          ) : (
                            'Add Payment Method'
                          )}
                        </Button>
                      )}
                      
                      <p className="text-xs text-center text-muted-foreground mt-2">
                        14-day free trial | Secure checkout via Stripe | Cancel anytime
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-slate-50 dark:bg-slate-800/50">
                  <CardHeader>
                    <CardTitle>Current Plan</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-between items-baseline mb-6 border-b pb-6">
                      <div>
                        <h3 className="text-2xl font-bold text-primary">
                          {subscription?.subscription?.planType === 'multi-crew' ? 'Multi-Crew' : 'Single Site'}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {subscription?.subscription?.planType === 'multi-crew' ? 'Up to 3 recipients' : '1 recipient'}
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-3xl font-bold">
                          ${subscription?.subscription?.planType === 'multi-crew' ? '149' : '99'}
                        </span>
                        <span className="text-muted-foreground">/mo</span>
                      </div>
                    </div>
                    <ul className="space-y-3">
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        Weekly PDF Minutes
                      </li>
                      <li className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-green-600" />
                        {subscription?.subscription?.planType === 'multi-crew' ? '3' : '1'} Email Recipients
                      </li>
                      {subscription?.subscription?.planType === 'multi-crew' && (
                        <>
                          <li className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            Priority 6 AM Delivery
                          </li>
                          <li className="flex items-center gap-2 text-sm">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            Archive Access
                          </li>
                        </>
                      )}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
