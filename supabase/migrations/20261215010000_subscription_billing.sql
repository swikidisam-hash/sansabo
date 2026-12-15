-- SANSABO recurring subscription foundation.
-- Fixed monthly prices: user $1, provider $5, hospital/establishment $20.
-- Payment collection is intentionally server-only; never accept prices from the browser.

create extension if not exists pgcrypto;

create table if not exists public.subscription_plans (
  code text primary key check (code in ('user_monthly', 'provider_monthly', 'facility_monthly')),
  label text not null,
  monthly_amount_cents integer not null check (\n    (code = 'user_monthly' and monthly_amount_cents = 100) or\n    (code = 'provider_monthly' and monthly_amount_cents = 500) or\n    (code = 'facility_monthly' and monthly_amount_cents = 2000)\n  ),
  currency text not null default 'USD' check (currency = 'USD'),
  interval_unit text not null default 'month' check (interval_unit = 'month'),
  active boolean not null default true,
  created_at timestamptz not null default now()
);

insert into public.subscription_plans (code, label, monthly_amount_cents, currency, interval_unit)
values
  ('user_monthly', 'Utilisateur', 100, 'USD', 'month'),
  ('provider_monthly', 'Prestataire de santé', 500, 'USD', 'month'),
  ('facility_monthly', 'Hôpital / établissement', 2000, 'USD', 'month')
on conflict (code) do update
set label = excluded.label,
    monthly_amount_cents = excluded.monthly_amount_cents,
    currency = excluded.currency,
    interval_unit = excluded.interval_unit;

create table if not exists public.sansabo_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  plan_code text not null references public.subscription_plans(code),
  status text not null default 'pending'
    check (status in ('pending', 'active', 'past_due', 'canceled', 'expired')),
  provider_name text,
  provider_subscription_ref text unique,
  current_period_start timestamptz,
  current_period_end timestamptz,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists sansabo_subscriptions_user_id_idx
  on public.sansabo_subscriptions(user_id);
create index if not exists sansabo_subscriptions_status_idx
  on public.sansabo_subscriptions(status);

create table if not exists public.sansabo_payment_transactions (
  id uuid primary key default gen_random_uuid(),
  subscription_id uuid not null references public.sansabo_subscriptions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  provider_name text not null,
  provider_transaction_ref text unique,
  amount_cents integer not null check (amount_cents > 0),
  currency text not null default 'USD' check (currency = 'USD'),
  status text not null check (status in ('pending', 'succeeded', 'failed', 'refunded')),
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists sansabo_payment_transactions_user_id_idx
  on public.sansabo_payment_transactions(user_id);

alter table public.subscription_plans enable row level security;
alter table public.sansabo_subscriptions enable row level security;
alter table public.sansabo_payment_transactions enable row level security;

drop policy if exists "Anyone can read active subscription plans" on public.subscription_plans;
create policy "Anyone can read active subscription plans"
  on public.subscription_plans for select
  using (active = true);

drop policy if exists "Users can read their own subscriptions" on public.sansabo_subscriptions;
create policy "Users can read their own subscriptions"
  on public.sansabo_subscriptions for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can read their own payment transactions" on public.sansabo_payment_transactions;
create policy "Users can read their own payment transactions"
  on public.sansabo_payment_transactions for select
  to authenticated
  using (auth.uid() = user_id);

-- No client INSERT/UPDATE/DELETE policies are granted for subscription or payment
-- records. A verified payment webhook / trusted server using the service role
-- must create and update these records. Never expose the service-role key.
