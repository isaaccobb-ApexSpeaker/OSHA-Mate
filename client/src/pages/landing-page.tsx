import { useState } from "react";
import { Link } from "wouter";
import { useTranslation } from "react-i18next";
import i18n from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Clock, CheckCircle, FileText, Download, AlertTriangle, Menu, X, Shield, Star, Users, Award } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SafetyBotChat } from "@/components/SafetyBotChat";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { 
  useSEO, 
  OrganizationSchema, 
  ProductSchema, 
  FAQSchema, 
  LocalBusinessSchema,
  WebsiteSchema 
} from "@/lib/seo";
import heroImage from "@assets/generated_images/professional_safety_meeting_minutes_pdf_on_desk_with_phone_notification.png";
import logoImage from "@assets/generated_images/osha_mate_minutes_logo.png";
import hvacImage from "@assets/stock_images/hvac_contractor_tech_b1df40d1.jpg";
import rooferImage from "@assets/stock_images/roofer_construction__57041746.jpg";
import landscaperImage from "@assets/stock_images/landscaper_gardener__773bd2ca.jpg";

const faqItems = [
  {
    question: "What is OSHA Mate Minutes?",
    answer: "OSHA Mate Minutes is an automated service that generates OSHA-compliant safety meeting minutes for home-service contractors like HVAC technicians, roofers, and landscapers. We deliver professional PDFs to your inbox every Monday at 6 AM."
  },
  {
    question: "Do small contractors need safety meetings?",
    answer: "Yes. While OSHA doesn't require formal written safety programs for businesses with 10 or fewer employees, documented safety meetings demonstrate due diligence, can lower insurance premiums, and protect you during inspections or liability claims."
  },
  {
    question: "How much does OSHA Mate Minutes cost?",
    answer: "We offer two plans: Single Site at $99/month (or $990/year) for one crew, and Multi-Crew at $149/month (or $1,490/year) for multiple teams. Both include a 14-day free trial with no credit card required."
  },
  {
    question: "What topics do the safety minutes cover?",
    answer: "Our safety minutes cover trade-specific hazards (falls, electrical, heat illness), seasonal topics (cold stress, holiday safety), and rotating OSHA-mandated subjects tailored to HVAC, roofing, landscaping, plumbing, and electrical trades."
  },
  {
    question: "Is OSHA Mate Minutes veteran-owned?",
    answer: "Yes, OSHA Mate Minutes is a proud veteran-owned business committed to helping fellow contractors maintain safe, compliant workplaces."
  }
];

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [billingInterval, setBillingInterval] = useState<'month' | 'year'>('year');
  const { t } = useTranslation();

  useSEO({
    title: "Automated OSHA Safety Meeting Minutes for Contractors",
    description: "OSHA-compliant safety meeting minutes delivered weekly for HVAC, roofing, and landscaping contractors. Start your 14-day free trial. Veteran-owned.",
    canonical: "https://oshamateminutes.com/",
    keywords: "OSHA compliance, safety meeting minutes, contractor safety, HVAC safety, roofing safety, landscaping safety, toolbox talks",
  });

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans">
      <OrganizationSchema />
      <WebsiteSchema />
      <LocalBusinessSchema />
      <ProductSchema 
        name="OSHA Mate Minutes - Single Site Plan"
        description="Weekly OSHA-compliant safety meeting minutes for one crew. Perfect for small contractors."
        price="99.00"
        url="https://oshamateminutes.com/#pricing"
      />
      <FAQSchema items={faqItems} />
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoImage} alt="OSHA Mate Minutes" className="h-10 md:h-12" />
            <button 
              onClick={() => i18n.changeLanguage(i18n.language === 'es' ? 'en' : 'es')}
              className="hidden sm:flex items-center gap-1.5 bg-secondary/10 hover:bg-secondary/20 text-secondary-foreground px-3 py-1.5 rounded-full text-sm font-medium transition-colors border border-secondary/20"
              data-testid="button-espanol-quick"
            >
              <span>🇪🇸</span>
              <span>{i18n.language === 'es' ? 'English' : 'Español'}</span>
            </button>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">How it Works</a>
            <a href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">{t('nav.pricing')}</a>
            <Link href="/blog/osha-compliance-guide">
              <span className="text-sm font-medium hover:text-primary transition-colors cursor-pointer">{t('nav.blog')}</span>
            </Link>
            <Link href="/auth">
              <Button size="sm" className="font-bold uppercase tracking-wide">{t('nav.startFreeTrial')}</Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button 
              onClick={() => i18n.changeLanguage(i18n.language === 'es' ? 'en' : 'es')}
              className="flex items-center gap-1 bg-secondary/10 text-secondary-foreground px-2 py-1 rounded-full text-xs font-medium border border-secondary/20"
              data-testid="button-espanol-mobile"
            >
              <span>🇪🇸</span>
              <span>{i18n.language === 'es' ? 'EN' : 'ES'}</span>
            </button>
            <button 
              className="p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t bg-background"
            >
              <nav className="container mx-auto px-4 py-4 flex flex-col gap-4">
                <a 
                  href="#how-it-works" 
                  className="text-base font-medium py-2 hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  How it Works
                </a>
                <a 
                  href="#pricing" 
                  className="text-base font-medium py-2 hover:text-primary transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {t('nav.pricing')}
                </a>
                <Link href="/blog/osha-compliance-guide">
                  <span 
                    className="text-base font-medium py-2 hover:text-primary transition-colors block cursor-pointer"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {t('nav.blog')}
                  </span>
                </Link>
                <Link href="/auth">
                  <Button className="w-full font-bold uppercase tracking-wide mt-2">
                    {t('nav.startFreeTrial')}
                  </Button>
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        {/* Hero Section - Bold Gradient Design */}
        <section className="relative py-16 md:py-24 lg:py-36 overflow-hidden">
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-orange-500/20 via-transparent to-transparent"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>
          
          {/* Floating orbs - hidden on mobile for performance */}
          <motion.div 
            className="hidden md:block absolute top-20 right-[20%] w-48 md:w-72 h-48 md:h-72 bg-orange-500/30 rounded-full blur-3xl"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="hidden md:block absolute bottom-20 left-[10%] w-64 md:w-96 h-64 md:h-96 bg-blue-500/20 rounded-full blur-3xl"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          
          <div className="container mx-auto px-4 relative z-10">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={fadeIn}
                className="max-w-2xl text-center lg:text-left"
              >
                <motion.div 
                  className="inline-flex items-center rounded-full border border-orange-400/40 bg-orange-500/20 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-bold text-orange-300 mb-6 md:mb-8 backdrop-blur-sm"
                  animate={{ boxShadow: ["0 0 20px rgba(249, 115, 22, 0.3)", "0 0 40px rgba(249, 115, 22, 0.5)", "0 0 20px rgba(249, 115, 22, 0.3)"] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="flex h-2 w-2 rounded-full bg-orange-400 mr-2 animate-pulse"></span>
                  OSHA Compliant Safety Minutes
                </motion.div>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-heading font-black leading-[1.1] mb-6 md:mb-8 text-white">
                  {t('hero.title')} <br />
                  <span className="bg-gradient-to-r from-orange-400 via-orange-500 to-yellow-500 bg-clip-text text-transparent">{t('hero.titleHighlight')}</span>
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-300 mb-8 md:mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  {t('hero.subtitle')}
                </p>
                
                <div className="flex flex-col gap-4 max-w-sm mx-auto lg:mx-0">
                  <Link href="/auth" className="w-full group">
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Button size="lg" className="h-14 md:h-16 px-6 md:px-10 text-base md:text-xl font-black uppercase w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 shadow-[0_0_40px_rgba(249,115,22,0.4)] hover:shadow-[0_0_60px_rgba(249,115,22,0.6)] border-0 transition-all duration-300" data-testid="button-get-started-hero">
                        {t('hero.cta')} →
                      </Button>
                    </motion.div>
                  </Link>
                </div>
                <p className="mt-4 md:mt-6 text-sm md:text-base text-slate-400 flex items-center justify-center lg:justify-start gap-2">
                  <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-400" /> {t('hero.ctaSubtext')}
                </p>
                <motion.p 
                  className="mt-2 md:mt-3 text-sm md:text-base font-bold text-orange-400 flex items-center justify-center lg:justify-start gap-2"
                  animate={{ opacity: [1, 0.6, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Clock className="h-4 w-4 md:h-5 md:w-5" /> {t('hero.urgency')}
                </motion.p>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, x: 40, rotateY: -10 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="relative perspective-1000"
              >
                <div className="absolute -inset-8 bg-gradient-to-r from-orange-500/40 to-blue-500/40 rounded-3xl blur-3xl opacity-60"></div>
                <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-2xl p-2 border border-white/20 shadow-2xl">
                  <video 
                    src="https://content.dashtoon.ai/frameo-merged-videos/projects/PROJveRQO4fvFvXtsBX2/final_merged_d1cf4a3b.mp4"
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="rounded-xl w-full"
                  />
                </div>
                
                {/* Floating Badge */}
                <motion.div 
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.2, duration: 0.6 }}
                  className="hidden sm:flex absolute -bottom-8 -left-8 bg-white/95 backdrop-blur-sm p-5 rounded-xl shadow-2xl border border-slate-200 items-center gap-4"
                >
                  <div className="bg-gradient-to-br from-green-400 to-green-600 p-3 rounded-full shadow-lg">
                    <CheckCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Sent Monday, 6:00 AM</p>
                    <p className="text-sm text-slate-500">To: owner@constructionsite.com</p>
                  </div>
                </motion.div>

                {/* Stats floating card */}
                <motion.div 
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.4, duration: 0.6 }}
                  className="hidden md:flex absolute -top-6 -right-6 bg-white/95 backdrop-blur-sm px-5 py-3 rounded-xl shadow-2xl border border-slate-200 items-center gap-3"
                >
                  <div className="flex -space-x-2">
                    <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">M</div>
                    <div className="w-8 h-8 rounded-full bg-green-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">J</div>
                    <div className="w-8 h-8 rounded-full bg-orange-500 border-2 border-white flex items-center justify-center text-white text-xs font-bold">R</div>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">47+ Contractors</p>
                    <p className="text-xs text-slate-500">Trust OSHA Mate</p>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Trust Badges & Social Proof */}
        <section className="py-6 md:py-8 bg-white dark:bg-slate-950 border-b">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center items-center gap-4 md:gap-12">
              <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-muted-foreground">
                <Award className="h-4 w-4 md:h-5 md:w-5 text-primary flex-shrink-0" />
                <span>Veteran-Owned</span>
              </div>
              <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-muted-foreground">
                <Shield className="h-4 w-4 md:h-5 md:w-5 text-green-600 flex-shrink-0" />
                <span>SSL Secure</span>
              </div>
              <div className="flex items-center gap-2 text-xs md:text-sm font-medium text-muted-foreground">
                <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-green-600 flex-shrink-0" />
                <span>30-Day Guarantee</span>
              </div>
              <div className="flex items-center gap-1 text-xs md:text-sm font-medium text-muted-foreground">
                <div className="flex">
                  {[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 md:h-4 md:w-4 fill-yellow-400 text-yellow-400" />)}
                </div>
                <span className="ml-1">4.9/5 (47 reviews)</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-8 md:py-12 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
              <div>
                <p className="text-2xl md:text-4xl font-bold">500+</p>
                <p className="text-xs md:text-sm opacity-80">Minutes Delivered</p>
              </div>
              <div>
                <p className="text-2xl md:text-4xl font-bold">47</p>
                <p className="text-xs md:text-sm opacity-80">Happy Contractors</p>
              </div>
              <div>
                <p className="text-2xl md:text-4xl font-bold">$0</p>
                <p className="text-xs md:text-sm opacity-80">OSHA Fines</p>
              </div>
              <div>
                <p className="text-2xl md:text-4xl font-bold">5 min</p>
                <p className="text-xs md:text-sm opacity-80">Weekly Effort</p>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Testimonial */}
        <section className="py-10 md:py-12 bg-slate-100 dark:bg-slate-800">
          <div className="container mx-auto px-4 max-w-3xl text-center">
            <div className="flex justify-center mb-3 md:mb-4">
              {[1,2,3,4,5].map(i => <Star key={i} className="h-5 w-5 md:h-6 md:w-6 fill-yellow-400 text-yellow-400" />)}
            </div>
            <blockquote className="text-lg md:text-2xl font-medium italic mb-3 md:mb-4 px-4">
              "Finally, something that actually makes OSHA compliance easy. Monday mornings just got a lot less stressful."
            </blockquote>
            <p className="text-sm md:text-base text-muted-foreground font-medium">— Mike R., HVAC Contractor, Texas</p>
          </div>
        </section>

        {/* Problem vs Solution */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Contractors Switch</h2>
              <p className="text-lg text-muted-foreground">Most safety software is built for enterprise compliance teams, not guys in the field.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* The Old Way */}
              <Card className="border-destructive/20 bg-destructive/5">
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <AlertTriangle className="h-8 w-8 text-destructive" />
                    <h3 className="text-2xl font-bold text-destructive">The "Big SaaS" Way</h3>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-destructive font-bold text-xl">✗</span>
                      <p className="text-muted-foreground">Costs $199/month for features you never use.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-destructive font-bold text-xl">✗</span>
                      <p className="text-muted-foreground">Requires logins, apps, and "adoption."</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-destructive font-bold text-xl">✗</span>
                      <p className="text-muted-foreground">Complex dashboards that confuse the crew.</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              {/* The OSHAMate Way */}
              <Card className="border-primary/20 bg-primary/5 shadow-lg relative overflow-hidden">
                <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">RECOMMENDED</div>
                <CardContent className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <h3 className="text-2xl font-bold text-primary">The OSHA Mate Way</h3>
                  </div>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <span className="text-green-600 font-bold text-xl">✓</span>
                      <p className="font-medium">Flat fee. No per-user pricing.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-600 font-bold text-xl">✓</span>
                      <p className="font-medium">Zero logins. It just arrives in your inbox.</p>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-green-600 font-bold text-xl">✓</span>
                      <p className="font-medium">Print, sign, file. Done in 5 minutes.</p>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="py-24 bg-slate-50 dark:bg-slate-900 border-y">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Set It and Forget It</h2>
              <p className="text-lg text-muted-foreground">We handle the compliance, you handle the work.</p>
            </div>

            <motion.div 
              className="grid md:grid-cols-3 gap-8"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {[
                { 
                  icon: <AlertTriangle className="h-10 w-10 text-secondary" />, 
                  title: "1. We Grab the Topic", 
                  desc: "Our system pulls the latest relevant OSHA safety topic for your trade (HVAC, Roofing, etc.)." 
                },
                { 
                  icon: <FileText className="h-10 w-10 text-primary" />, 
                  title: "2. AI Generates Minutes", 
                  desc: "We generate a branded, 1-page PDF with talking points and sign-off lines." 
                },
                { 
                  icon: <Mail className="h-10 w-10 text-green-600" />, 
                  title: "3. You Get an Email", 
                  desc: "Monday at 6:00 AM, it's in your inbox. Print it out or read it from your phone." 
                }
              ].map((step, i) => (
                <motion.div key={i} variants={fadeIn} className="bg-background p-8 rounded-xl shadow-sm border text-center hover:shadow-md transition-shadow">
                  <div className="bg-slate-100 dark:bg-slate-800 w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-6">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Who We Serve */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Built for Local Contractors</h2>
              <p className="text-lg text-muted-foreground">Trusted by home-service professionals who value simplicity and compliance.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative group overflow-hidden rounded-xl shadow-lg"
              >
                <img 
                  src={hvacImage} 
                  alt="HVAC Contractor" 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">HVAC Technicians</h3>
                    <p className="text-slate-200 text-sm">Heating, cooling & ventilation pros</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative group overflow-hidden rounded-xl shadow-lg"
              >
                <img 
                  src={rooferImage} 
                  alt="Roofer" 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">Roofers</h3>
                    <p className="text-slate-200 text-sm">Residential & commercial roofing</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative group overflow-hidden rounded-xl shadow-lg"
              >
                <img 
                  src={landscaperImage} 
                  alt="Landscaper" 
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">Landscapers</h3>
                    <p className="text-slate-200 text-sm">Lawn care & outdoor services</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Pricing/CTA */}
        <section id="pricing" className="py-24">
          <div className="container mx-auto px-4 text-center max-w-4xl">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary mb-6">
              <span className="flex h-2 w-2 rounded-full bg-primary mr-2 animate-pulse"></span>
              Early Access
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Start Your Automation</h2>
            <p className="text-xl text-muted-foreground mb-6">
              Join 45+ local contractors who have automated their Monday mornings.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-10">
              <button
                onClick={() => setBillingInterval('month')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  billingInterval === 'month' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted hover:bg-muted/80'
                }`}
                data-testid="toggle-monthly"
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingInterval('year')}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  billingInterval === 'year' 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-muted hover:bg-muted/80'
                }`}
                data-testid="toggle-annual"
              >
                Annual
              </button>
              {billingInterval === 'year' && (
                <span className="text-sm font-medium text-green-600 bg-green-100 px-3 py-1 rounded-full">
                  Save 2 months
                </span>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto items-center">
               {/* Standard Plan */}
               <div className="bg-card border p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                 <h3 className="text-2xl font-bold mb-2">Single Site</h3>
                 <p className="text-muted-foreground mb-6">Perfect for owner-operators.</p>
                 <div className="flex items-baseline mb-2">
                   {billingInterval === 'month' ? (
                     <>
                       <span className="text-4xl font-bold tracking-tight">$99</span>
                       <span className="text-muted-foreground ml-1">/mo</span>
                     </>
                   ) : (
                     <>
                       <span className="text-4xl font-bold tracking-tight">$990</span>
                       <span className="text-muted-foreground ml-1">/year</span>
                     </>
                   )}
                 </div>
                 {billingInterval === 'year' && (
                   <p className="text-xs text-green-600 font-medium mb-4">$82.50/mo billed annually</p>
                 )}
                 <ul className="space-y-3 mb-8 text-left">
                   <li className="flex items-center gap-2">
                     <CheckCircle className="h-4 w-4 text-primary" />
                     <span>1 Email Recipient</span>
                   </li>
                   <li className="flex items-center gap-2">
                     <CheckCircle className="h-4 w-4 text-primary" />
                     <span>Weekly PDF Minutes</span>
                   </li>
                   <li className="flex items-center gap-2">
                     <CheckCircle className="h-4 w-4 text-primary" />
                     <span>OSHA Topic Database</span>
                   </li>
                 </ul>
                 <Link href="/auth">
                   <Button variant="outline" className="w-full font-bold uppercase" data-testid="button-start-trial-single">
                     Start Free Trial
                   </Button>
                 </Link>
               </div>

               {/* Pro Plan */}
               <div className="bg-primary/5 border-2 border-primary p-8 rounded-2xl shadow-lg relative transform md:-translate-y-4">
                 <div className="absolute top-0 right-0 left-0 -mt-4 flex justify-center">
                   <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</span>
                 </div>
                 <h3 className="text-2xl font-bold mb-2 text-primary">Multi-Crew</h3>
                 <p className="text-muted-foreground mb-6">For growing teams.</p>
                 <div className="flex items-baseline mb-2">
                   {billingInterval === 'month' ? (
                     <>
                       <span className="text-5xl font-bold tracking-tight">$149</span>
                       <span className="text-muted-foreground ml-1">/mo</span>
                     </>
                   ) : (
                     <>
                       <span className="text-5xl font-bold tracking-tight">$1,490</span>
                       <span className="text-muted-foreground ml-1">/year</span>
                     </>
                   )}
                 </div>
                 {billingInterval === 'year' ? (
                   <p className="text-xs text-green-600 font-medium mb-8">$124.17/mo billed annually</p>
                 ) : (
                   <p className="text-xs text-muted-foreground mb-8">Up to 3 recipients included</p>
                 )}
                 
                 <ul className="space-y-3 mb-8 text-left">
                   <li className="flex items-center gap-2">
                     <CheckCircle className="h-5 w-5 text-green-600" />
                     <span className="font-medium">Everything in Single</span>
                   </li>
                   <li className="flex items-center gap-2">
                     <CheckCircle className="h-5 w-5 text-green-600" />
                     <span className="font-medium">Up to 3 Email Recipients</span>
                   </li>
                   <li className="flex items-center gap-2">
                     <CheckCircle className="h-5 w-5 text-green-600" />
                     <span className="font-medium">Priority 6:00 AM Delivery</span>
                   </li>
                   <li className="flex items-center gap-2">
                     <CheckCircle className="h-5 w-5 text-green-600" />
                     <span className="font-medium">Archive Access</span>
                   </li>
                 </ul>
                 <Link href="/auth">
                   <Button size="lg" className="w-full font-bold uppercase h-12 shadow-md" data-testid="button-get-started-pricing">
                     Get Started Now
                   </Button>
                 </Link>
               </div>
            </div>
            <p className="text-sm text-muted-foreground mt-8">Annual plans available — preferred by growing teams.</p>
          </div>
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center">
            <img src={logoImage} alt="OSHA Mate Minutes" className="h-10" />
          </div>
          <div className="flex gap-8 text-sm">
            <Link href="/blog" className="hover:text-white transition-colors">Blog</Link>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <span className="text-slate-300">Contact: support@oshamateminutes.com</span>
          </div>
          <div className="text-sm text-slate-500 text-center md:text-right">
            <p className="font-medium text-slate-400">A Veteran Owned Business</p>
            <p>© 2025 OSHA Mate Minutes.</p>
          </div>
        </div>
      </footer>

      <SafetyBotChat />
    </div>
  );
}