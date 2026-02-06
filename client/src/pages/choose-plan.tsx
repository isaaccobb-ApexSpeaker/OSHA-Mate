import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { CheckCircle, Loader2, Shield, Star, Award, Users, Zap, KeyRound } from "lucide-react";
import logoImage from "@assets/generated_images/osha_mate_minutes_logo.png";
import { getMe, getProducts, createCheckout, bypassPayment } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";

export default function ChoosePlan() {
  const [, setLocation] = useLocation();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkingOut, setCheckingOut] = useState<string | null>(null);
  const [billingInterval, setBillingInterval] = useState<'month' | 'year'>('year');
  const [bypassCode, setBypassCode] = useState('');
  const [bypassLoading, setBypassLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [userData, productsData] = await Promise.all([
        getMe(),
        getProducts(),
      ]);

      if (!userData?.user) {
        setLocation('/auth');
        return;
      }

      setProducts(productsData.data || []);
    } catch (error: any) {
      if (error.message.includes('Not authenticated')) {
        setLocation('/auth');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async (priceId: string, planType: string) => {
    setCheckingOut(planType);
    try {
      const { url } = await createCheckout(priceId, planType);
      window.location.href = url;
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
      setCheckingOut(null);
    }
  };

  const handleBypass = async () => {
    if (!bypassCode.trim()) return;
    setBypassLoading(true);
    try {
      const result = await bypassPayment(bypassCode.trim());
      toast({
        title: "Success",
        description: result.message,
      });
      setTimeout(() => setLocation('/dashboard'), 1500);
    } catch (error: any) {
      toast({
        title: "Invalid Code",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setBypassLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const singleSiteProduct = products.find(p => p.metadata?.planType === 'single-site');
  const multiCrewProduct = products.find(p => p.metadata?.planType === 'multi-crew');

  const getPrice = (product: any, interval: 'month' | 'year') => {
    if (!product?.prices) return null;
    return product.prices.find((p: any) => p.recurring?.interval === interval) || product.prices[0];
  };

  const singlePrice = getPrice(singleSiteProduct, billingInterval);
  const multiPrice = getPrice(multiCrewProduct, billingInterval);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex flex-col">
      <div className="container mx-auto px-4 py-8 flex-1">
        <div className="text-center mb-8">
          <img src={logoImage} alt="OSHA Mate Minutes" className="h-14 mx-auto mb-6" />
          <h1 className="text-3xl md:text-5xl font-heading font-black text-white mb-4">
            Choose Your Plan
          </h1>
          <p className="text-lg text-slate-300 max-w-xl mx-auto mb-6">
            Start your 14-day free trial. No charge until the trial ends. Cancel anytime.
          </p>

          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full p-1 border border-white/20">
            <button
              onClick={() => setBillingInterval('month')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${billingInterval === 'month' ? 'bg-white text-slate-900' : 'text-white/70 hover:text-white'}`}
              data-testid="button-monthly-billing"
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingInterval('year')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${billingInterval === 'year' ? 'bg-orange-500 text-white' : 'text-white/70 hover:text-white'}`}
              data-testid="button-annual-billing"
            >
              Annual <span className="text-xs opacity-80">Save 17%</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-12">
          <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white relative overflow-hidden">
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2 mb-2">
                <Users className="h-5 w-5 text-blue-400" />
                <CardTitle className="text-xl text-white">Single Site</CardTitle>
              </div>
              <p className="text-slate-300 text-sm">Perfect for one crew or location</p>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <span className="text-5xl font-black" data-testid="text-single-price">
                  ${billingInterval === 'year' ? '82' : '99'}
                </span>
                <span className="text-slate-400">/mo</span>
                {billingInterval === 'year' && (
                  <p className="text-sm text-green-400 mt-1">Billed $990/year (save $198)</p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                  Weekly OSHA-compliant minutes PDF
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                  1 email recipient
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                  Trade-specific topics
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                  Monday 6 AM delivery
                </li>
              </ul>

              <Button
                className="w-full font-bold uppercase h-12 bg-white text-slate-900 hover:bg-slate-100"
                onClick={() => singlePrice && handleCheckout(singlePrice.id, 'single-site')}
                disabled={!!checkingOut || !singlePrice}
                data-testid="button-choose-single"
              >
                {checkingOut === 'single-site' ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</>
                ) : (
                  'Start Free Trial'
                )}
              </Button>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-sm border-orange-400/40 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-lg">
              MOST POPULAR
            </div>
            <CardHeader className="pb-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap className="h-5 w-5 text-orange-400" />
                <CardTitle className="text-xl text-white">Multi-Crew</CardTitle>
              </div>
              <p className="text-slate-300 text-sm">For multiple teams or job sites</p>
            </CardHeader>
            <CardContent>
              <div className="mb-6">
                <span className="text-5xl font-black" data-testid="text-multi-price">
                  ${billingInterval === 'year' ? '124' : '149'}
                </span>
                <span className="text-slate-400">/mo</span>
                {billingInterval === 'year' && (
                  <p className="text-sm text-green-400 mt-1">Billed $1,490/year (save $298)</p>
                )}
              </div>

              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-green-400 flex-shrink-0" />
                  Everything in Single Site
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-orange-400 flex-shrink-0" />
                  Up to 3 email recipients
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-orange-400 flex-shrink-0" />
                  Priority delivery
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-4 w-4 text-orange-400 flex-shrink-0" />
                  Full archive access
                </li>
              </ul>

              <Button
                className="w-full font-bold uppercase h-12 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 border-0 shadow-[0_0_30px_rgba(249,115,22,0.3)]"
                onClick={() => multiPrice && handleCheckout(multiPrice.id, 'multi-crew')}
                disabled={!!checkingOut || !multiPrice}
                data-testid="button-choose-multi"
              >
                {checkingOut === 'multi-crew' ? (
                  <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...</>
                ) : (
                  'Start Free Trial'
                )}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10 mb-8">
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Award className="h-4 w-4 text-blue-400" />
            Veteran-Owned
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <Shield className="h-4 w-4 text-green-400" />
            Secure Checkout
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-400">
            <CheckCircle className="h-4 w-4 text-green-400" />
            Cancel Anytime
          </div>
          <div className="flex items-center gap-1 text-sm text-slate-400">
            <div className="flex">
              {[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />)}
            </div>
            <span className="ml-1">4.9/5</span>
          </div>
        </div>

        <div className="max-w-md mx-auto mt-4 mb-8">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-3">
              <KeyRound className="h-4 w-4 text-slate-400" />
              <span className="text-sm text-slate-400">Have an access code?</span>
            </div>
            <div className="flex gap-2">
              <Input
                type="text"
                placeholder="Enter code"
                value={bypassCode}
                onChange={(e) => setBypassCode(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleBypass()}
                className="bg-white/10 border-white/20 text-white placeholder:text-slate-500"
                data-testid="input-bypass-code"
              />
              <Button
                onClick={handleBypass}
                disabled={bypassLoading || !bypassCode.trim()}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10 shrink-0"
                data-testid="button-bypass-submit"
              >
                {bypassLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Apply'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
