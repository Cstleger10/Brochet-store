-- 001_create_products.sql
-- Creates the products table for Brochet Store

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price NUMERIC NOT NULL,
  description TEXT,
  image TEXT,
  is_digital BOOLEAN DEFAULT FALSE,
  is_new BOOLEAN DEFAULT FALSE,
  stock INTEGER DEFAULT 0,
  colors TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- You may also want to create related tables: deals, phone_discounts, gift_cards, orders, customers, giveaways.
-- Example (optional):
-- CREATE TABLE IF NOT EXISTS deals (
--   id TEXT PRIMARY KEY,
--   name TEXT NOT NULL,
--   percent INTEGER NOT NULL,
--   scope TEXT NOT NULL,
--   active BOOLEAN DEFAULT TRUE,
--   min_spend NUMERIC DEFAULT 0,
--   start_at TIMESTAMPTZ,
--   end_at TIMESTAMPTZ,
--   created_at TIMESTAMPTZ DEFAULT now()
-- );
