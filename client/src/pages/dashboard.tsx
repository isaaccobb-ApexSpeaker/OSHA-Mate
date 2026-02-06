import { useEffect, useState } from "react";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { CreditCard, CheckCircle, Clock, FileText, Settings, LogOut, Loader2 } from "lucide-react";
import logoImage from "@assets/3416FCD8-9100-4575-8C62-54DAB94F5BC2_1767122133571.png";
import { getMe, logout, getSubscription, getProducts, createCheckout } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<any>(null);
  const [subscription, setSubscription] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [userData, subData, productsData] = await Promise.all([
        getMe(),
        getSubscription(),
        getProducts(),
      ]);

      setUser(userData.user);
      setSubscription(subData);
      setProducts(productsData.data || []);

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
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-800 border-r border-border min-h-screen flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center">
            <img src={logoImage} alt="OSHA Mate Notes" className="h-10" />
          </div>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <Button variant="ghost" className="w-full justify-start font-medium text-slate-600 dark:text-slate-300">
            <Clock className="mr-2 h-4 w-4" /> Overview
          </Button>
          <Button variant="ghost" className="w-full justify-start font-medium text-slate-600 dark:text-slate-300">
            <FileText className="mr-2 h-4 w-4" /> Past Minutes
          </Button>
          <Button variant="secondary" className="w-full justify-start font-bold">
            <CreditCard className="mr-2 h-4 w-4" /> Subscription
          </Button>
          <Button variant="ghost" className="w-full justify-start font-medium text-slate-600 dark:text-slate-300">
            <Settings className="mr-2 h-4 w-4" /> Settings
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

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12">
        <div className="max-w-4xl mx-auto">
          
          <header className="mb-8">
            <h1 className="text-3xl font-heading font-bold mb-2">Billing & Subscription</h1>
            <p className="text-muted-foreground">Manage your payment method and plan.</p>
          </header>

          {/* Trial Status Banner */}
          {subscription?.subscription?.status === 'trialing' && (
            <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-8 flex items-start gap-4">
              <Clock className="h-6 w-6 text-orange-600 mt-1" />
              <div className="flex-1">
                <h3 className="font-bold text-orange-800 dark:text-orange-200" data-testid="text-trial-status">
                  Trial Active: {daysRemaining} Days Remaining
                </h3>
                <p className="text-sm text-orange-700 dark:text-orange-300 mb-3">
                  Your free trial ends on {new Date(subscription.subscription.trialEndsAt).toLocaleDateString()}. Add a payment method to ensure your Monday morning minutes continue without interruption.
                </p>
                <div className="w-full bg-orange-200 dark:bg-orange-800 rounded-full h-2">
                  <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${(daysRemaining / 14) * 100}%` }}></div>
                </div>
              </div>
            </div>
          )}

          <div className="grid gap-8 md:grid-cols-2">
            
            {/* Upgrade CTA */}
            <Card className="md:col-span-1 border-primary/20 shadow-md">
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
                    ✓ 14-day free trial<br />
                    ✓ Secure checkout via Stripe<br />
                    ✓ Cancel anytime
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Current Plan Summary */}
            <Card className="bg-slate-50 dark:bg-slate-800/50">
              <CardHeader>
                <CardTitle>Current Plan</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-baseline mb-6 border-b pb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-primary" data-testid="text-plan-name">
                      {subscription?.subscription?.planType === 'multi-crew' ? 'Multi-Crew' : 'Single Site'}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {subscription?.subscription?.planType === 'multi-crew' ? 'Up to 3 recipients' : '1 recipient'}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold" data-testid="text-plan-price">
                      ${subscription?.subscription?.planType === 'multi-crew' ? '149' : '99'}
                    </span>
                    <span className="text-muted-foreground">/mo</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-sm uppercase tracking-wide text-muted-foreground">Included Features</h4>
                  <ul className="space-y-3">
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Weekly PDF Minutes</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>{subscription?.subscription?.planType === 'multi-crew' ? '3' : '1'} Email Recipients</span>
                    </li>
                    {subscription?.subscription?.planType === 'multi-crew' && (
                      <>
                        <li className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span>Priority 6 AM Delivery</span>
                        </li>
                        <li className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span>Archive Access</span>
                        </li>
                      </>
                    )}
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}