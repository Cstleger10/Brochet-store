# Brochet Store

This repository contains the Brochet Store storefront and Back Office. The project has been scaffolded for Netlify deployments with serverless function support.

What's included in the feat/products-crud branch:

- public/index.html (the storefront + back office UI)
- migrations/001_create_products.sql (Supabase table schema for products)
- netlify/functions/create-payment-intent.js (Stripe PaymentIntent creation scaffold)
- src/lib/supabaseClient.js (client helper to initialize Supabase)
- src/admin/productsHelper.js (frontend helper functions: fetch/save products with Supabase fallback to localStorage)

Environment variables (Netlify)

- SUPABASE_URL: https://your-project.supabase.co
- SUPABASE_ANON_KEY: public anon key (for client-side reads)
- SUPABASE_SERVICE_ROLE: (server-side only) service_role key — do NOT commit this to git
- STRIPE_SECRET_KEY: Stripe secret key for serverless functions
- PAYPAL_CLIENT_ID: PayPal client id (sandbox or live)

Local development

1. Clone the repo and checkout the feature branch:
   git clone git@github.com:Cstleger10/Brochet-store.git
   cd Brochet-store
   git checkout feat/products-crud

2. Add the public/index.html file (coming in the PR) to the public/ folder or use the single-file version temporarily.

3. Deploy to Netlify and set the environment variables listed above in the Netlify site settings > Build & deploy > Environment.

Next PRs planned (incremental):
- feat/deals-discounts: Deal builder UI, scopes, and checkout integration
- feat/phone-discounts: Phone number discounts CRUD & checkout recognition
- feat/gift-cards: Gift card issuing, balance management, redemption
- feat/giveaways: Giveaway manager and entries
- feat/payments-integration: Complete PayPal + Stripe wiring (client & server)

Security note

Do not commit your SUPABASE_SERVICE_ROLE or STRIPE_SECRET_KEY to the repository. Use Netlify environment variables for secrets.
