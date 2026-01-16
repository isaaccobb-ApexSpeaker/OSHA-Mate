# OSHA Mate Minutes

## Overview

OSHA Mate Minutes (oshamateminutes.com) is a SaaS application that automatically generates OSHA-compliant safety meeting minutes for local home-service contractors (HVAC, roofers, landscapers). The application provides a "set-and-forget" solution where contractors subscribe and receive weekly safety meeting PDFs delivered via email every Monday.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS v4 with shadcn/ui component library (New York style)
- **Build Tool**: Vite with custom plugins for Replit integration
- **Fonts**: Inter (body) and Oswald (headings) for industrial aesthetic

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ES modules
- **Session Management**: Express-session with connect-pg-simple for PostgreSQL-backed sessions
- **Authentication**: Passport.js with local strategy, bcryptjs for password hashing
- **API Pattern**: RESTful endpoints under `/api/` prefix

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` (shared between client and server)
- **Tables**: 
  - `users` - User accounts with Stripe customer references
  - `subscriptions` - Subscription status and plan details
  - `safetyMinutes` - Generated safety meeting documents
- **Migrations**: Drizzle Kit with `db:push` command

### Authentication Flow
- Session-based authentication with PostgreSQL session store
- Passport local strategy for email/password login
- Protected routes use `isAuthenticated` middleware
- User state available at `/api/auth/me`

### Payment Integration
- **Provider**: Stripe via Replit's connector system
- **Sync Library**: stripe-replit-sync for webhook handling and data synchronization
- **Features**: 
  - Subscription billing with 14-day trial periods
  - Customer portal for self-service billing management
  - Managed webhooks auto-configured for deployment domain
  - Monthly and annual billing options
- **Products**: Single Site ($99/mo or $990/year) and Multi-Crew ($149/mo or $1,490/year)

### Renewal Reminders
- **Scheduler**: Hourly background job checks for upcoming renewals
- **Email Schedule**: 30 days, 14 days, 3 days before, and day of renewal
- **Idempotency**: `renewal_reminders_sent` table prevents duplicate emails
- **Opt-out**: Users can disable reminder emails (except day-of confirmation) via `/api/user/renewal-reminders`
- **Database Index**: Unique index on (subscription_id, reminder_type, date_trunc('day', renewal_date))

### Build System
- **Development**: Vite dev server with HMR on port 5000
- **Production**: esbuild bundles server, Vite builds client to `dist/public`
- **Server Entry**: `server/index.ts` compiled to `dist/index.cjs`

### AI Chatbot (SafetyBot)
- **Provider**: OpenAI via Replit AI Integrations
- **Model**: gpt-4o-mini for cost-effective responses
- **Endpoint**: `/api/chat` (stateless, conversation history passed from client)
- **System Prompt**: OSHA-focused assistant for compliance questions
- **UI Component**: `client/src/components/SafetyBotChat.tsx`

### SEO Optimization
- **SEO Utility**: `client/src/lib/seo.tsx` with useSEO hook and JSON-LD schema components
- **Structured Data**: Organization, Product, FAQ, BlogPosting, Breadcrumb, LocalBusiness, Website schemas
- **Sitemap**: `public/sitemap.xml` with all public pages
- **Robots**: `public/robots.txt` allowing all crawlers, blocking /dashboard and /auth
- **Internal Linking**: RelatedArticles component cross-links blog posts
- **Resource Links**: Links to official OSHA resources for authority

### Multi-Language Support (i18n)
- **Library**: react-i18next with i18next-browser-languagedetector
- **Languages**: English (default) and Spanish
- **Configuration**: `client/src/lib/i18n.ts`
- **Translation Files**: `client/src/locales/en.json` and `client/src/locales/es.json`
- **Language Switcher**: Prominent "Español" button next to logo for easy access
- **Persistence**: Language preference saved to localStorage

## External Dependencies

### Third-Party Services
- **Stripe**: Payment processing and subscription management (accessed via Replit connector)
- **PostgreSQL**: Primary database (DATABASE_URL environment variable required)

### Key npm Packages
- `drizzle-orm` / `drizzle-kit`: Database ORM and migrations
- `stripe` / `stripe-replit-sync`: Payment integration
- `passport` / `passport-local`: Authentication
- `express-session` / `connect-pg-simple`: Session management
- `@tanstack/react-query`: Client-side data fetching
- `framer-motion`: Landing page animations
- Full shadcn/ui component suite via Radix primitives

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `REPLIT_DOMAINS`: Deployment domain for webhook configuration
- Stripe credentials managed via Replit connector system