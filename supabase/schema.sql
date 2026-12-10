-- Esquema del admin de ENISA. Ejecutar una vez en el SQL Editor de Supabase.

-- Consultas que llegan desde formularios del sitio
create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  nombre text not null,
  telefono text not null,
  operacion text,
  mensaje text,
  pagina text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  gclid text,
  -- Consentimiento explícito para recibir novedades (default false: nunca se asume)
  marketing_consent boolean not null default false,
  status text not null default 'nuevo',
  notes text
);

-- Campañas de Google Ads (una fila por campaña)
create table if not exists public.campaigns (
  id text primary key,
  name text not null,
  updated_at timestamptz not null default now()
);

-- Métricas diarias por campaña (se cargan desde el CSV de Google Ads o la API)
create table if not exists public.campaign_metrics (
  campaign_id text not null references public.campaigns(id) on delete cascade,
  day date not null,
  impressions integer not null default 0,
  clicks integer not null default 0,
  cost numeric(14, 2) not null default 0,
  conversions numeric(12, 2) not null default 0,
  primary key (campaign_id, day)
);

-- Seguridad: solo usuarios autenticados (el admin) pueden leer.
-- Las escrituras se hacen desde el servidor con la service_role key, que ignora RLS.
alter table public.leads enable row level security;
alter table public.campaigns enable row level security;
alter table public.campaign_metrics enable row level security;

create policy "admin lee leads" on public.leads for select to authenticated using (true);
create policy "admin actualiza leads" on public.leads for update to authenticated using (true) with check (true);
create policy "admin lee campañas" on public.campaigns for select to authenticated using (true);
create policy "admin lee métricas" on public.campaign_metrics for select to authenticated using (true);
