-- PostgreSQL Database Schema for Yuva Tech AI Automations Marketplace
-- Suitable for deployment on Supabase PostgreSQL

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- PROFILES / USERS
create table if not exists public.profiles (
    id uuid primary key references auth.users on delete cascade,
    email text unique not null,
    full_name text,
    avatar_url text,
    role text not null default 'user' check (role in ('user', 'admin')),
    created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Allow public read access to profiles" on public.profiles
    for select using (true);

create policy "Allow individual write access to own profile" on public.profiles
    for update using (auth.uid() = id);

-- CATEGORIES
create table if not exists public.categories (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    slug text unique not null,
    description text,
    created_at timestamptz not null default now()
);

alter table public.categories enable row level security;

create policy "Allow public read access to categories" on public.categories
    for select using (true);

create policy "Allow admin write access to categories" on public.categories
    for all using (
        exists (
            select 1 from public.profiles
            where profiles.id = auth.uid() and profiles.role = 'admin'
        )
    );

-- PRODUCTS / AUTOMATIONS
create table if not exists public.products (
    id uuid primary key default uuid_generate_v4(),
    title text not null,
    slug text unique not null,
    description text not null,
    short_description text not null,
    price numeric not null check (price >= 0),
    category_id uuid references public.categories(id) on delete set null,
    rating numeric not null default 5.0 check (rating >= 0 and rating <= 5),
    demo_url text,
    download_url text,
    features text[] not null default '{}',
    thumbnail_url text,
    created_at timestamptz not null default now()
);

alter table public.products enable row level security;

create policy "Allow public read access to products" on public.products
    for select using (true);

create policy "Allow admin write access to products" on public.products
    for all using (
        exists (
            select 1 from public.profiles
            where profiles.id = auth.uid() and profiles.role = 'admin'
        )
    );

-- ORDERS
create table if not exists public.orders (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid references public.profiles(id) on delete cascade,
    total_amount numeric not null check (total_amount >= 0),
    status text not null default 'pending' check (status in ('pending', 'completed', 'failed')),
    payment_id text,
    gateway text check (gateway in ('stripe', 'razorpay')),
    created_at timestamptz not null default now()
);

alter table public.orders enable row level security;

create policy "Allow users to read their own orders" on public.orders
    for select using (auth.uid() = user_id or exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

create policy "Allow users to create their own orders" on public.orders
    for insert with check (auth.uid() = user_id);

create policy "Allow admin to update orders" on public.orders
    for update using (exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

-- REVIEWS
create table if not exists public.reviews (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid references public.profiles(id) on delete cascade,
    product_id uuid references public.products(id) on delete cascade,
    rating integer not null check (rating >= 1 and rating <= 5),
    comment text,
    created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

create policy "Allow public read access to reviews" on public.reviews
    for select using (true);

create policy "Allow authenticated users to write reviews" on public.reviews
    for insert with check (auth.uid() = user_id);

create policy "Allow users to delete or update their own reviews" on public.reviews
    for all using (auth.uid() = user_id or exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

-- COUPONS
create table if not exists public.coupons (
    id uuid primary key default uuid_generate_v4(),
    code text unique not null,
    discount_percent numeric not null check (discount_percent > 0 and discount_percent <= 100),
    expiry_date timestamptz not null,
    is_active boolean not null default true,
    created_at timestamptz not null default now()
);

alter table public.coupons enable row level security;

create policy "Allow read access to active coupons" on public.coupons
    for select using (is_active = true and expiry_date > now() or exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

create policy "Allow admin write access to coupons" on public.coupons
    for all using (exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

-- SUBSCRIPTIONS
create table if not exists public.subscriptions (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid references public.profiles(id) on delete cascade,
    plan_id text not null check (plan_id in ('starter', 'growth', 'agency', 'enterprise')),
    status text not null,
    current_period_start timestamptz not null,
    current_period_end timestamptz not null,
    created_at timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

create policy "Allow users to read their own subscriptions" on public.subscriptions
    for select using (auth.uid() = user_id or exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

create policy "Allow admin write access to subscriptions" on public.subscriptions
    for all using (exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

-- BOOKINGS
create table if not exists public.bookings (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    email text not null,
    company text,
    booking_date date not null,
    booking_time time not null,
    status text not null default 'scheduled' check (status in ('scheduled', 'completed', 'cancelled')),
    form_answers jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

create policy "Allow admin to read and write all bookings" on public.bookings
    for all using (exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

create policy "Allow public to create bookings" on public.bookings
    for insert with check (true);

create policy "Allow client to read their bookings by email" on public.bookings
    for select using (true); -- Custom filters should be handled at client level or by matching auth profile email

-- LEADS
create table if not exists public.leads (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    email text not null,
    company text,
    business_type text,
    challenges text[] not null default '{}',
    answers jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now()
);

alter table public.leads enable row level security;

create policy "Allow admin to manage leads" on public.leads
    for all using (exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

create policy "Allow public to submit leads" on public.leads
    for insert with check (true);

-- BLOG POSTS
create table if not exists public.blog_posts (
    id uuid primary key default uuid_generate_v4(),
    title text not null,
    slug text unique not null,
    content text not null,
    image_url text,
    author text not null,
    category text not null,
    published_at timestamptz not null default now()
);

alter table public.blog_posts enable row level security;

create policy "Allow public read access to blog posts" on public.blog_posts
    for select using (true);

create policy "Allow admin to manage blog posts" on public.blog_posts
    for all using (exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

-- NOTIFICATIONS
create table if not exists public.notifications (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid references public.profiles(id) on delete cascade,
    title text not null,
    message text not null,
    is_read boolean not null default false,
    created_at timestamptz not null default now()
);

alter table public.notifications enable row level security;

create policy "Allow users to manage their own notifications" on public.notifications
    for all using (auth.uid() = user_id);

-- AFFILIATES
create table if not exists public.affiliates (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid references public.profiles(id) on delete cascade,
    referral_code text unique not null,
    balance numeric not null default 0.0 check (balance >= 0),
    referrals_count integer not null default 0 check (referrals_count >= 0),
    created_at timestamptz not null default now()
);

alter table public.affiliates enable row level security;

create policy "Allow users to read their own affiliate stats" on public.affiliates
    for select using (auth.uid() = user_id or exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

create policy "Allow users to register as affiliate" on public.affiliates
    for insert with check (auth.uid() = user_id);

-- SUPPORT TICKETS
create table if not exists public.support_tickets (
    id uuid primary key default uuid_generate_v4(),
    user_id uuid references public.profiles(id) on delete cascade,
    subject text not null,
    status text not null default 'open' check (status in ('open', 'pending', 'closed')),
    priority text not null default 'medium' check (priority in ('low', 'medium', 'high')),
    messages jsonb not null default '[]'::jsonb, -- array of {sender: 'user'|'agent', text: string, timestamp: timestamptz}
    created_at timestamptz not null default now()
);

alter table public.support_tickets enable row level security;

create policy "Allow users to manage their own support tickets" on public.support_tickets
    for all using (auth.uid() = user_id or exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

-- INTEGRATIONS
create table if not exists public.integrations (
    id uuid primary key default uuid_generate_v4(),
    name text not null,
    slug text unique not null,
    logo_url text,
    category text not null,
    description text,
    created_at timestamptz not null default now()
);

alter table public.integrations enable row level security;

create policy "Allow public read access to integrations" on public.integrations
    for select using (true);

create policy "Allow admin to manage integrations" on public.integrations
    for all using (exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));

-- CASE STUDIES
create table if not exists public.case_studies (
    id uuid primary key default uuid_generate_v4(),
    title text not null,
    slug text unique not null,
    client text not null,
    logo_url text,
    metrics jsonb not null default '{}'::jsonb, -- {revenue_growth: string, time_saved: string, leads_generated: string, roi: string}
    before_text text,
    after_text text,
    video_url text,
    created_at timestamptz not null default now()
);

alter table public.case_studies enable row level security;

create policy "Allow public read access to case studies" on public.case_studies
    for select using (true);

create policy "Allow admin to manage case studies" on public.case_studies
    for all using (exists (
        select 1 from public.profiles where profiles.id = auth.uid() and profiles.role = 'admin'
    ));
