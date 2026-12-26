-- Run once on a database created from an older schema.sql.
-- (A fresh database gets all of this from schema.sql already.)

create table if not exists brands (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_en text not null,
  name_ar text not null,
  sort_order int not null default 0
);

alter table products add column if not exists brand_id uuid references brands (id) on delete set null;
create index if not exists products_brand_id_idx on products (brand_id);

alter table product_variants add column if not exists label_en text;
alter table product_variants add column if not exists label_ar text;

alter table order_items add column if not exists variant_label_en text;
alter table order_items add column if not exists variant_label_ar text;

create table if not exists variant_costs (
  variant_id uuid primary key references product_variants (id) on delete cascade,
  dealer_cost numeric(10, 2) not null check (dealer_cost >= 0),
  updated_at timestamptz not null default now()
);

alter table brands enable row level security;
alter table variant_costs enable row level security;

drop policy if exists "brands are public" on brands;
create policy "brands are public" on brands for select using (true);
-- variant_costs: no policies -> only accessible via service_role (server-side)
