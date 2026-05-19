-- Enable extensions
create extension if not exists "vector" with schema public;
create extension if not exists "uuid-ossp" with schema public;

-- Enums
create type store_enum as enum ('takealot', 'checkers_sixty60', 'woolworths', 'makro', 'game', 'pick_n_pay', 'amazon_za', 'temu', 'aliexpress');
create type stock_status_enum as enum ('in_stock', 'low_stock', 'out_of_stock');

-- Stores Table
create table public.stores (
  id uuid default uuid_generate_v4() primary key,
  slug store_enum not null unique,
  name text not null,
  logo_url text not null,
  base_url text not null,
  delivery_fee_base numeric(10, 2) default 0.00,
  is_active boolean default true,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Master Products (Canonical Catalog Item)
create table public.products (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  brand text,
  category_path text[],
  gtin text,
  sku text,
  image_urls text[] not null,
  embedding vector(1536),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Store Listings (Store-specific variations)
create table public.store_listings (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid references public.products(id) on delete cascade,
  store_slug store_enum not null references public.stores(slug),
  store_product_id text not null,
  url text not null,
  current_price numeric(10, 2) not null,
  list_price numeric(10, 2),
  stock_status stock_status_enum default 'in_stock' not null,
  delivery_eta text,
  is_verified_deal boolean default true,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(store_slug, store_product_id)
);
