-- Legacy Kits E-Commerce Database Schema (PostgreSQL)

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Products / Vintage Kits table
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  club TEXT NOT NULL,
  nation TEXT,
  season TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('Home', 'Away', 'Third', 'Special Edition')),
  era TEXT NOT NULL CHECK (era IN ('1970s', '1980s', '1990s', '2000s')),
  badge_text TEXT,
  price_gbp NUMERIC(10, 2) NOT NULL CHECK (price_gbp >= 0),
  currency TEXT NOT NULL DEFAULT 'GBP',
  condition TEXT NOT NULL CHECK (
    condition IN ('Deadstock / NWT', 'Mint Vintage', 'Match Issue', 'Match Worn', 'Excellent')
  ),
  provenance TEXT NOT NULL,
  story TEXT,
  features TEXT[] NOT NULL DEFAULT '{}',
  stock INTEGER NOT NULL DEFAULT 1 CHECK (stock >= 0),
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_era ON products (era);
CREATE INDEX IF NOT EXISTS idx_products_type ON products (type);
CREATE INDEX IF NOT EXISTS idx_products_condition ON products (condition);
CREATE INDEX IF NOT EXISTS idx_products_club ON products (club);

-- Product Images table
CREATE TABLE IF NOT EXISTS product_images (
  id SERIAL PRIMARY KEY,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  alt_text TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  is_primary BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_product_images_product_id ON product_images (product_id);

-- Customers / Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'shipped', 'delivered', 'cancelled')),
  total_gbp NUMERIC(10, 2) NOT NULL CHECK (total_gbp >= 0),
  currency TEXT NOT NULL DEFAULT 'GBP',
  shipping_address JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id INTEGER NOT NULL REFERENCES products(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price_gbp NUMERIC(10, 2) NOT NULL CHECK (unit_price_gbp >= 0)
);
