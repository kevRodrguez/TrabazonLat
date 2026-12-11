-- Trabazón · Mi ruta: tramos favoritos por usuario (solo cuentas no anónimas;
-- sin login se guardan en localStorage del navegador).
create table public.favorite_segments (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  segment_id uuid not null references public.segments(id) on delete cascade,
  position smallint not null default 0,
  created_at timestamptz not null default now(),
  primary key (user_id, segment_id)
);

create index favorite_segments_segment_idx on public.favorite_segments (segment_id);

alter table public.favorite_segments enable row level security;

create policy "favorite_segments_select_own" on public.favorite_segments for select to authenticated
  using (user_id = (select auth.uid()));
create policy "favorite_segments_insert_own" on public.favorite_segments for insert to authenticated
  with check (user_id = (select auth.uid())
              and ((select auth.jwt()) ->> 'is_anonymous')::boolean is not true);
create policy "favorite_segments_update_own" on public.favorite_segments for update to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "favorite_segments_delete_own" on public.favorite_segments for delete to authenticated
  using (user_id = (select auth.uid()));

grant select, insert, update, delete on public.favorite_segments to authenticated;
