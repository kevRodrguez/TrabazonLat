-- Votación pública de nuevas ciudades, carreteras y tramos.
-- Solo votación: el desarrollador cambia `status` desde el panel de Supabase (Table Editor),
-- nada se crea automáticamente.

create table public.road_requests (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('ciudad', 'carretera', 'tramo')),
  city text not null check (char_length(btrim(city)) between 2 and 80),
  country text not null check (char_length(btrim(country)) between 2 and 60),
  road_name text check (road_name is null or char_length(btrim(road_name)) between 2 and 100),
  corridor_id uuid references public.corridors(id) on delete set null,
  description text check (description is null or char_length(description) <= 280),
  status text not null default 'abierta'
    check (status in ('abierta', 'en_evaluacion', 'planificada', 'implementada', 'descartada')),
  vote_count integer not null default 0,
  created_by uuid default auth.uid() references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  -- carretera y tramo necesitan nombre; solo tramo lleva corredor
  constraint road_requests_shape check (
    (kind = 'ciudad' and corridor_id is null)
    or (kind = 'carretera' and road_name is not null and corridor_id is null)
    or (kind = 'tramo' and road_name is not null)
  )
);

-- Duplicados obvios: misma ciudad + misma carretera (sin importar mayúsculas ni espacios).
create unique index road_requests_unique_idx
  on public.road_requests (lower(btrim(city)), lower(btrim(coalesce(road_name, ''))));
create index road_requests_rank_idx on public.road_requests (vote_count desc, created_at);
create index road_requests_created_by_idx on public.road_requests (created_by, created_at);
create index road_requests_corridor_idx on public.road_requests (corridor_id);

create table public.road_request_votes (
  request_id uuid not null references public.road_requests(id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (request_id, user_id)
);
create index road_request_votes_user_idx on public.road_request_votes (user_id);

-- Antes de insertar: autor = quien llama, estado inicial fijo y máx. 5 pedidos por día.
create or replace function public.road_requests_before_insert()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  n integer;
begin
  if auth.uid() is not null then
    new.created_by := auth.uid();
    new.status := 'abierta';
    new.vote_count := 0;
    new.created_at := now();
    select count(*) into n from public.road_requests
      where created_by = auth.uid() and created_at > now() - interval '1 day';
    if n >= 5 then
      raise exception 'road_requests_daily_limit' using errcode = 'P0001', hint = 'max 5 per day';
    end if;
  end if;
  new.city := btrim(new.city);
  new.country := btrim(new.country);
  new.road_name := nullif(btrim(coalesce(new.road_name, '')), '');
  new.description := nullif(btrim(coalesce(new.description, '')), '');
  return new;
end $$;

create trigger road_requests_before_insert before insert on public.road_requests
  for each row execute function public.road_requests_before_insert();

-- Quien propone vota automáticamente por su pedido.
create or replace function public.road_requests_after_insert()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if new.created_by is not null then
    insert into public.road_request_votes (request_id, user_id) values (new.id, new.created_by)
      on conflict do nothing;
  end if;
  return null;
end $$;

create trigger road_requests_after_insert after insert on public.road_requests
  for each row execute function public.road_requests_after_insert();

-- Contador de votos (los votos individuales no son públicos).
create or replace function public.road_request_votes_after_change()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if tg_op = 'INSERT' then
    update public.road_requests set vote_count = vote_count + 1 where id = new.request_id;
  else
    update public.road_requests set vote_count = greatest(vote_count - 1, 0) where id = old.request_id;
  end if;
  return null;
end $$;

create trigger road_request_votes_after_change after insert or delete on public.road_request_votes
  for each row execute function public.road_request_votes_after_change();

revoke execute on function public.road_requests_before_insert() from public, anon, authenticated;
revoke execute on function public.road_requests_after_insert() from public, anon, authenticated;
revoke execute on function public.road_request_votes_after_change() from public, anon, authenticated;

-- RLS
alter table public.road_requests enable row level security;
alter table public.road_request_votes enable row level security;

create policy "road_requests_read" on public.road_requests
  for select to anon, authenticated using (true);
create policy "road_requests_insert" on public.road_requests
  for insert to authenticated with check (created_by = (select auth.uid()) and status = 'abierta');
-- Sin políticas de update/delete: nadie cambia el estado ni borra desde el cliente.

create policy "road_request_votes_read_own" on public.road_request_votes
  for select to authenticated using (user_id = (select auth.uid()));
create policy "road_request_votes_insert" on public.road_request_votes
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "road_request_votes_delete_own" on public.road_request_votes
  for delete to authenticated using (user_id = (select auth.uid()));

revoke insert, update, delete, truncate on public.road_requests from anon;
revoke update, delete, truncate on public.road_requests from authenticated;
revoke insert, update, delete, truncate on public.road_request_votes from anon;
revoke update, truncate on public.road_request_votes from authenticated;

-- Lista pública con conteo y si el usuario actual votó (security invoker: respeta RLS).
create view public.road_requests_ranked with (security_invoker = true) as
select
  r.id, r.kind, r.city, r.country, r.road_name, r.corridor_id,
  c.name as corridor_name, r.description, r.status, r.vote_count, r.created_at,
  exists (
    select 1 from public.road_request_votes v
    where v.request_id = r.id and v.user_id = (select auth.uid())
  ) as voted_by_me,
  coalesce(r.created_by = (select auth.uid()), false) as mine
from public.road_requests r
left join public.corridors c on c.id = r.corridor_id
order by r.vote_count desc, r.created_at asc;

grant select on public.road_requests_ranked to anon, authenticated;
