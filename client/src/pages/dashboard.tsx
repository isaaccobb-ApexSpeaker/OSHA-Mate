import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, CreditCard, CheckCircle, Clock, AlertTriangle, FileText, Settings, LogOut } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white dark:bg-slate-800 border-r border-border min-h-screen flex flex-col">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="text-xl font-heading font-bold uppercase tracking-tight">SafetyBot</span>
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
          <Button variant="outline" className="w-full justify-start text-destructive hover:text-destructive">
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
          <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4 mb-8 flex items-start gap-4">
            <Clock className="h-6 w-6 text-orange-600 mt-1" />
            <div className="flex-1">
              <h3 className="font-bold text-orange-800 dark:text-orange-200">Trial Active: 13 Days Remaining</h3>
              <p className="text-sm text-orange-700 dark:text-orange-300 mb-3">
                Your free trial ends on Jan 14, 2025. Add a payment method to ensure your Monday morning minutes continue without interruption.
              </p>
              <div className="w-full bg-orange-200 dark:bg-orange-800 rounded-full h-2">
                <div className="bg-orange-500 h-2 rounded-full" style={{ width: '7%' }}></div>
              </div>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            
            {/* Payment Method - The "How you get paid" part */}
            <Card className="md:col-span-1 border-primary/20 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  Payment Method
                </CardTitle>
                <CardDescription>Securely processed by Stripe</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="card-name">Name on Card</Label>
                    <Input id="card-name" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="card-number">Card Number</Label>
                    <div className="relative">
                      <Input id="card-number" placeholder="0000 0000 0000 0000" />
                      <div className="absolute right-3 top-3">
                        <div className="flex gap-1">
                          <div className="w-6 h-4 bg-slate-200 rounded-sm"></div>
                          <div className="w-6 h-4 bg-slate-200 rounded-sm"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Expiry</Label>
                      <Input id="expiry" placeholder="MM / YY" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvc">CVC</Label>
                      <Input id="cvc" placeholder="123" />
                    </div>
                  </div>
                  
                  <Button className="w-full font-bold uppercase mt-4" size="lg">
                    Activate Subscription
                  </Button>
                  <p className="text-xs text-center text-muted-foreground mt-2">
                    You won't be charged until your trial ends.
                  </p>
                </form>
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
                    <h3 className="text-2xl font-bold text-primary">Multi-Crew</h3>
                    <p className="text-sm text-muted-foreground">Up to 3 recipients</p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold">$149</span>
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
                      <span>3 Email Recipients</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-green-600" />
                      <span>Priority 6 AM Delivery</span>
                    </li>
                  </ul>
                </div>
                
                <div className="mt-8 pt-6 border-t">
                  <Button variant="link" className="text-muted-foreground p-0 h-auto">Change Plan</Button>
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </main>
    </div>
  );
}