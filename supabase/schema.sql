create extension if not exists pgcrypto;

create table if not exists public.wrapped (
  id uuid primary key default gen_random_uuid(),
  username text not null,
  year integer not null,
  data jsonb not null,
  views bigint not null default 0 check (views >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint wrapped_username_year_unique unique (username, year)
);

create table if not exists public.reactions (
  id uuid primary key default gen_random_uuid(),
  wrapped_id uuid not null references public.wrapped(id) on delete cascade,
  reaction text not null check (reaction in ('fogo', 'palmas', 'uau')),
  created_at timestamptz not null default now()
);

create index if not exists wrapped_year_views_idx on public.wrapped(year, views desc);
create index if not exists reactions_wrapped_id_idx on public.reactions(wrapped_id);
alter table public.wrapped enable row level security;
alter table public.reactions enable row level security;
drop policy if exists "Wrapped are publicly readable" on public.wrapped;
create policy "Wrapped are publicly readable" on public.wrapped for select to anon, authenticated using (true);
drop policy if exists "Reactions are publicly readable" on public.reactions;
create policy "Reactions are publicly readable" on public.reactions for select to anon, authenticated using (true);
grant select on public.wrapped, public.reactions to anon, authenticated;
grant select, insert, update, delete on public.wrapped, public.reactions to service_role;

create or replace function public.increment_wrapped_views(target_wrapped_id uuid)
returns void language sql security definer set search_path = '' as $$
  update public.wrapped set views = views + 1 where id = target_wrapped_id;
$$;
revoke all on function public.increment_wrapped_views(uuid) from public, anon, authenticated;
grant execute on function public.increment_wrapped_views(uuid) to service_role;
