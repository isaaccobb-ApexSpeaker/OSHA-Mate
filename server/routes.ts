import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { stripeService } from "./stripeService";
import { sendVerificationEmail, sendWelcomeEmail } from "./emailClient";
import passport from "passport";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { insertUserSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";
import { registerChatRoutes } from "./replit_integrations/chat/routes";
import { sendMinutesNow, processWeeklyMinutes } from "./weeklyScheduler";

// Middleware to check if user is authenticated
function isAuthenticated(req: any, res: any, next: any) {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ error: 'Not authenticated' });
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  // Auth routes
  app.post('/api/auth/signup', async (req, res, next) => {
    try {
      const validation = insertUserSchema.safeParse(req.body);
      if (!validation.success) {
        return res.status(400).json({ 
          error: fromZodError(validation.error).toString() 
        });
      }

      const { email, password, companyName } = validation.data;

      const existingUser = await storage.getUserByEmail(email);
      if (existingUser) {
        return res.status(400).json({ error: 'Email already registered' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        email,
        password: hashedPassword,
        companyName,
      });

      // Generate verification token
      const verificationToken = crypto.randomBytes(32).toString('hex');
      const tokenExpires = new Date();
      tokenExpires.setHours(tokenExpires.getHours() + 24);
      await storage.setVerificationToken(user.id, verificationToken, tokenExpires);

      // Send verification email
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      try {
        await sendVerificationEmail(email, verificationToken, baseUrl);
      } catch (emailError) {
        console.error('Failed to send verification email:', emailError);
      }

      req.login(user, (err) => {
        if (err) return next(err);
        res.json({ 
          user: { 
            id: user.id, 
            email: user.email, 
            companyName: user.companyName,
            emailVerified: user.emailVerified
          },
          message: 'Please check your email to verify your account'
        });
      });
    } catch (error: any) {
      next(error);
    }
  });

  app.post('/api/auth/login', (req, res, next) => {
    passport.authenticate('local', (err: any, user: any, info: any) => {
      if (err) return next(err);
      if (!user) {
        return res.status(401).json({ error: info?.message || 'Invalid credentials' });
      }

      req.login(user, (err) => {
        if (err) return next(err);
        res.json({ 
          user: { 
            id: user.id, 
            email: user.email, 
            companyName: user.companyName 
          } 
        });
      });
    })(req, res, next);
  });

  app.post('/api/auth/logout', (req, res) => {
    req.logout(() => {
      res.json({ success: true });
    });
  });

  app.get('/api/auth/me', isAuthenticated, (req: any, res) => {
    const user = req.user;
    res.json({ 
      user: { 
        id: user.id, 
        email: user.email, 
        companyName: user.companyName,
        stripeCustomerId: user.stripeCustomerId,
        stripeSubscriptionId: user.stripeSubscriptionId,
        emailVerified: user.emailVerified,
        renewalReminderOptOut: user.renewalReminderOptOut,
      } 
    });
  });

  // Verify email
  app.get('/api/auth/verify-email', async (req, res) => {
    try {
      const { token } = req.query;
      
      if (!token || typeof token !== 'string') {
        return res.status(400).json({ error: 'Invalid verification token' });
      }

      const user = await storage.getUserByVerificationToken(token);
      
      if (!user) {
        return res.status(400).json({ error: 'Invalid or expired verification token' });
      }

      if (user.verificationTokenExpires && new Date() > user.verificationTokenExpires) {
        return res.status(400).json({ error: 'Verification token has expired' });
      }

      await storage.verifyEmail(user.id);

      // Send welcome email
      try {
        const baseUrl = `${req.protocol}://${req.get('host')}`;
        await sendWelcomeEmail(user.email, baseUrl);
      } catch (emailError) {
        console.error('Failed to send welcome email:', emailError);
      }

      res.json({ success: true, message: 'Email verified successfully' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Resend verification email
  app.post('/api/auth/resend-verification', isAuthenticated, async (req: any, res) => {
    try {
      const user = req.user;

      if (user.emailVerified) {
        return res.status(400).json({ error: 'Email already verified' });
      }

      // Generate new verification token
      const verificationToken = crypto.randomBytes(32).toString('hex');
      const tokenExpires = new Date();
      tokenExpires.setHours(tokenExpires.getHours() + 24);
      await storage.setVerificationToken(user.id, verificationToken, tokenExpires);

      // Send verification email
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      await sendVerificationEmail(user.email, verificationToken, baseUrl);

      res.json({ success: true, message: 'Verification email sent' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Subscription routes
  app.get('/api/subscription', isAuthenticated, async (req: any, res) => {
    try {
      const user = req.user;
      
      // Get subscription from app database
      const subscription = await storage.getSubscription(user.id);
      
      // If user has a Stripe subscription, get latest data from Stripe schema
      let stripeSubscription = null;
      if (user.stripeSubscriptionId) {
        stripeSubscription = await storage.getStripeSubscription(user.stripeSubscriptionId);
      }

      res.json({ 
        subscription,
        stripeSubscription,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Create checkout session
  app.post('/api/checkout', isAuthenticated, async (req: any, res) => {
    try {
      const user = req.user;
      const { priceId, planType } = req.body;

      if (!user.emailVerified) {
        return res.status(403).json({ error: 'Please verify your email before subscribing. Check your inbox for the verification link.' });
      }

      if (!priceId || !planType) {
        return res.status(400).json({ error: 'priceId and planType required' });
      }

      // Create or get Stripe customer
      let customerId = user.stripeCustomerId;
      if (!customerId) {
        const customer = await stripeService.createCustomer(
          user.email, 
          user.id, 
          user.companyName
        );
        await storage.updateUserStripeInfo(user.id, { 
          stripeCustomerId: customer.id 
        });
        customerId = customer.id;
      }

      // Create checkout session
      const baseUrl = `${req.protocol}://${req.get('host')}`;
      const session = await stripeService.createCheckoutSession(
        customerId,
        priceId,
        `${baseUrl}/thank-you`,
        `${baseUrl}/dashboard?checkout=canceled`
      );

      // Create subscription record in app database
      const trialEndsAt = new Date();
      trialEndsAt.setDate(trialEndsAt.getDate() + 14);

      await storage.createSubscription({
        userId: user.id,
        stripeCustomerId: customerId,
        stripePriceId: priceId,
        planType,
        status: 'trialing',
        trialEndsAt,
      });

      res.json({ url: session.url });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get products and prices from Stripe API directly
  app.get('/api/products', async (_req, res) => {
    try {
      const { getUncachableStripeClient } = await import('./stripeClient');
      const stripe = await getUncachableStripeClient();
      
      // Fetch products and prices directly from Stripe
      const [products, prices] = await Promise.all([
        stripe.products.list({ active: true, limit: 100 }),
        stripe.prices.list({ active: true, limit: 100 })
      ]);

      // Group prices by product
      const productsWithPrices = products.data.map(product => ({
        id: product.id,
        name: product.name,
        description: product.description,
        active: product.active,
        metadata: product.metadata,
        prices: prices.data
          .filter(price => price.product === product.id)
          .map(price => ({
            id: price.id,
            unit_amount: price.unit_amount,
            currency: price.currency,
            recurring: price.recurring,
            active: price.active,
            metadata: price.metadata,
          }))
      }));

      res.json({ data: productsWithPrices });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Renewal reminder opt-out toggle
  app.patch('/api/user/renewal-reminders', isAuthenticated, async (req: any, res) => {
    try {
      const user = req.user;
      const { optOut } = req.body;

      if (typeof optOut !== 'boolean') {
        return res.status(400).json({ error: 'optOut must be a boolean' });
      }

      const updatedUser = await storage.updateUserRenewalOptOut(user.id, optOut);
      res.json({ renewalReminderOptOut: updatedUser.renewalReminderOptOut });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Customer portal
  app.post('/api/customer-portal', isAuthenticated, async (req: any, res) => {
    try {
      const user = req.user;

      if (!user.stripeCustomerId) {
        return res.status(400).json({ error: 'No Stripe customer found' });
      }

      const baseUrl = `${req.protocol}://${req.get('host')}`;
      const session = await stripeService.createCustomerPortalSession(
        user.stripeCustomerId,
        `${baseUrl}/dashboard`
      );

      res.json({ url: session.url });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Get past safety minutes for the authenticated user
  app.get('/api/safety-minutes', isAuthenticated, async (req: any, res) => {
    try {
      const user = req.user;
      const limit = parseInt(req.query.limit as string) || 20;
      const minutes = await storage.getSafetyMinutes(user.id, limit);
      res.json({ minutes });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Send safety minutes immediately (for testing or on-demand)
  app.post('/api/send-minutes-now', isAuthenticated, async (req: any, res) => {
    try {
      const user = req.user;
      
      if (user.email !== 'isaaccobb70@gmail.com') {
        return res.status(403).json({ error: 'Not authorized' });
      }

      const success = await sendMinutesNow(user.id);
      
      if (success) {
        res.json({ success: true, message: 'Safety minutes generated and sent to your email!' });
      } else {
        res.status(500).json({ error: 'Failed to generate or send minutes. Check server logs.' });
      }
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Bypass payment code for testing (development only)
  app.post('/api/bypass-payment', isAuthenticated, async (req: any, res) => {
    try {
      const { code } = req.body;
      
      const user = req.user;

      if (user.email !== 'isaaccobb70@gmail.com' || code !== 'OSHAVIP2025') {
        return res.status(400).json({ error: 'Invalid bypass code' });
      }

      if (!user.emailVerified) {
        await storage.verifyEmail(user.id);
      }

      const existing = await storage.getSubscription(user.id);
      if (existing && (existing.status === 'active' || existing.status === 'trialing')) {
        return res.json({ success: true, message: 'You already have an active subscription' });
      }

      const trialEndsAt = new Date();
      trialEndsAt.setDate(trialEndsAt.getDate() + 14);

      await storage.createSubscription({
        userId: user.id,
        stripeCustomerId: 'bypass_test',
        stripePriceId: 'bypass_test',
        planType: 'multi-crew',
        status: 'active',
        trialEndsAt,
      });

      res.json({ success: true, message: 'Test subscription activated! Redirecting to dashboard...' });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Register AI chat routes
  registerChatRoutes(app);

  return httpServer;
}
