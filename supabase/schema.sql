-- ============================================================================
-- CARTA ABERTA APP — SUPABASE / POSTGRESQL SCHEMA (Android, iOS & Painel Admin)
-- Inclui Row Level Security (RLS) com privacidade absoluta para Minha Carta
-- e Cartas Abertas entre cônjuges pareados (Cordão de Três Dobras - Ec 4:12)
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Perfis de Usuários
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  avatar_url text,
  gender text check (gender in ('masculino', 'feminino')),
  marital_status text check (marital_status in ('solteiro', 'noivo', 'casado')),
  whatsapp text,
  whatsapp_opt_in boolean not null default true,
  city text,
  persona text not null default 'casal' check (persona in ('eles', 'elas', 'casal')),
  role text not null default 'member' check (role in ('member', 'admin')),
  theme_preference text not null default 'auto' check (theme_preference in ('light', 'dark', 'auto')),
  font_scale numeric(3,2) not null default 1.00,
  vigilia_reminder_enabled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Pareamento de Casais (Cordão de Três Dobras)
create table if not exists public.couple_links (
  id uuid primary key default gen_random_uuid(),
  pair_code text unique not null,
  spouse_a uuid not null references public.profiles(id) on delete cascade,
  spouse_b uuid references public.profiles(id) on delete set null,
  paired_at timestamptz,
  created_at timestamptz not null default now()
);

-- 3. Momento Diário (Devocionais criados por Rai & Lu)
create table if not exists public.devotionals (
  id uuid primary key default gen_random_uuid(),
  publish_date date not null,
  persona text not null check (persona in ('eles', 'elas', 'casal', 'all')),
  title text not null,
  verse_text text not null,
  verse_ref text not null,
  opening_prayer text,
  body_paragraphs jsonb not null default '[]'::jsonb,
  table_question text not null,
  audio_url text,
  duration_label text default '6 min',
  host_label text not null default 'Rai & Lu',
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

-- 4. Trilhas de Discipulado (resolve a falta de playlists no YouTube)
create table if not exists public.trilhas (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  category text not null check (category in ('eles', 'elas', 'casal', 'biblia', 'batalha')),
  title text not null,
  description text not null,
  is_private_battle boolean not null default false,
  reflection_questions jsonb not null default '[]'::jsonb,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 5. Episódios do Cast & Lives Arquivadas (YouTube + Áudio Background)
create table if not exists public.episodes (
  id uuid primary key default gen_random_uuid(),
  trilha_id uuid references public.trilhas(id) on delete set null,
  series_slug text not null default 'podcast-t3',
  series_label text not null default 'Carta Aberta Cast — Temporada 2 & 3',
  code text not null,
  content_type text not null check (content_type in ('podcast', 'eles', 'elas', 'live', 'pilula')),
  title text not null,
  host text not null default 'Rai & Lu',
  duration_label text not null,
  scripture_refs text,
  youtube_video_id text,
  audio_stream_url text,
  is_scheduled boolean not null default false,
  chapters jsonb not null default '[]'::jsonb,
  verses jsonb not null default '[]'::jsonb,
  published_at timestamptz not null default now()
);

-- 6. Agenda de Lives & Quarta Vigília (Quartas 12h / Vigília 03:00 AM / Séries)
create table if not exists public.live_schedules (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  theme_description text,
  schedule_type text not null check (schedule_type in ('quarta_12h', 'quarta_vigilia_03h', 'podcast_17h', 'serie_sazonal')),
  scheduled_at timestamptz not null,
  youtube_live_url text,
  is_live_now boolean not null default false,
  campaign_tag text,
  created_at timestamptz not null default now()
);

-- 7. Cartas Abertas do Casal (Exclusivas entre os dois cônjuges pareados)
create table if not exists public.couple_letters (
  id uuid primary key default gen_random_uuid(),
  couple_link_id uuid not null references public.couple_links(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

-- 8. Mural de Intercessão Pastoral (Moderado, sem likes vaidosos)
create table if not exists public.prayer_requests (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references public.profiles(id) on delete set null,
  display_name text not null default 'Anônimo',
  is_anonymous boolean not null default false,
  category text not null default 'Oração',
  content text not null,
  status text not null default 'pending' check (status in ('pending', 'approved', 'archived')),
  prayed_by_hosts boolean not null default false,
  host_note text,
  prayer_count int not null default 0,
  created_at timestamptz not null default now()
);

-- Registro de "Orei por você" (evita duplicidade por usuário)
create table if not exists public.prayer_intercessions (
  prayer_request_id uuid not null references public.prayer_requests(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (prayer_request_id, user_id)
);

-- 9. Minha Carta — Caderno Espiritual 100% Privado (Reflexões & Memórias de Betel)
create table if not exists public.journal_notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  note_type text not null check (note_type in ('Reflexão', 'Memória de Betel', 'Oração')),
  source_label text,
  episode_id uuid references public.episodes(id) on delete set null,
  episode_timestamp_sec int,
  content text not null,
  created_at timestamptz not null default now()
);

-- 10. Notificações Push (Ao Vivo Agora, Live Programada e Mensagem Livre do Rai & Lu)
create table if not exists public.push_notifications (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('live_now', 'scheduled', 'custom')),
  target_audience text not null default 'all' check (target_audience in ('all', 'eles', 'elas', 'casal', 'vigilia')),
  title text not null,
  body text not null,
  action_type text default 'open_home',
  action_target text,
  scheduled_for timestamptz,
  sent_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 11. Tokens Push dos Celulares (Expo Push / FCM Android / APNs iOS) + Preferências
create table if not exists public.device_push_tokens (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  expo_push_token text unique not null,
  platform text not null check (platform in ('ios', 'android', 'web')),
  pref_live_online boolean not null default true,
  pref_live_scheduled boolean not null default true,
  pref_custom_messages boolean not null default true,
  updated_at timestamptz not null default now()
);

-- ============================================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.profiles enable row level security;
alter table public.couple_links enable row level security;
alter table public.devotionals enable row level security;
alter table public.trilhas enable row level security;
alter table public.episodes enable row level security;
alter table public.live_schedules enable row level security;
alter table public.couple_letters enable row level security;
alter table public.prayer_requests enable row level security;
alter table public.prayer_intercessions enable row level security;
alter table public.journal_notes enable row level security;
alter table public.push_notifications enable row level security;
alter table public.device_push_tokens enable row level security;

-- Helper: verificar se o usuário autenticado é administrador (Rai ou Lu)
create or replace function public.is_admin()
returns boolean
language sql
stable
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Perfis: usuário gerencia o próprio perfil
create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

-- Conteúdo editorial: leitura pública, escrita apenas por admins (Rai & Lu)
create policy "Public read devotionals" on public.devotionals
  for select using (is_published = true or public.is_admin());
create policy "Admin write devotionals" on public.devotionals
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read trilhas" on public.trilhas
  for select using (true);
create policy "Admin write trilhas" on public.trilhas
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read episodes" on public.episodes
  for select using (true);
create policy "Admin write episodes" on public.episodes
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Public read lives" on public.live_schedules
  for select using (true);
create policy "Admin write lives" on public.live_schedules
  for all using (public.is_admin()) with check (public.is_admin());

-- Minha Carta: privacidade absoluta (somente o próprio dono vê e escreve)
create policy "Private journal notes" on public.journal_notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Cartas Abertas do Casal: somente os 2 cônjuges vinculados veem/escrevem
create policy "Couple members read/write letters" on public.couple_letters
  for all using (
    exists (
      select 1 from public.couple_links cl
      where cl.id = couple_link_id
        and (cl.spouse_a = auth.uid() or cl.spouse_b = auth.uid())
    )
  )
  with check (
    auth.uid() = sender_id and exists (
      select 1 from public.couple_links cl
      where cl.id = couple_link_id
        and (cl.spouse_a = auth.uid() or cl.spouse_b = auth.uid())
    )
  );

-- Mural de Intercessão: todos veem aprovados; autor vê o próprio; admins moderam
create policy "Read approved prayers" on public.prayer_requests
  for select using (status = 'approved' or author_id = auth.uid() or public.is_admin());
create policy "Authenticated create prayer" on public.prayer_requests
  for insert with check (auth.uid() is not null);
create policy "Admin moderate prayers" on public.prayer_requests
  for update using (public.is_admin());

-- Notificações: usuários leem notificações publicadas; apenas Rai & Lu (admins) criam/disparam
create policy "Read notifications" on public.push_notifications
  for select using (sent_at is not null or scheduled_for is not null or public.is_admin());
create policy "Admin create notifications" on public.push_notifications
  for all using (public.is_admin()) with check (public.is_admin());

-- Device Push Tokens: cada usuário gerencia apenas os próprios dispositivos
create policy "Users manage own push tokens" on public.device_push_tokens
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
