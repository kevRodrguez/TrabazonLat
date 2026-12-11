-- Patrones horarios: ¿a qué hora suele trabarse un tramo? (sin exponer user_id)
create index if not exists reports_segment_created_idx on public.reports(segment_id, created_at desc);

-- dow: 0 = domingo … 6 = sábado (hora y día en la zona horaria de la región)
create or replace function public.segment_hourly_pattern(p_segment_id uuid, p_weeks int default 8)
returns table (dow int, hour int, reports bigint, users bigint, avg_severity numeric)
language sql stable security definer set search_path = '' as $$
  select extract(dow from r.created_at at time zone g.timezone)::int,
         extract(hour from r.created_at at time zone g.timezone)::int,
         count(*), count(distinct r.user_id),
         round(avg(public.report_severity(r.type)), 2)
  from public.reports r
  join public.segments s on s.id = r.segment_id
  join public.corridors c on c.id = s.corridor_id
  join public.regions g on g.id = c.region_id
  where r.segment_id = p_segment_id
    and r.type <> 'despejado'
    and r.created_at > now() - make_interval(weeks => greatest(1, least(coalesce(p_weeks, 8), 52)))
  group by 1, 2
  order by 1, 2
$$;

create or replace function public.corridor_busiest_hours(p_slug text)
returns table (dow int, hour int, reports bigint, users bigint, avg_severity numeric)
language sql stable security definer set search_path = '' as $$
  select extract(dow from r.created_at at time zone g.timezone)::int,
         extract(hour from r.created_at at time zone g.timezone)::int,
         count(*), count(distinct r.user_id),
         round(avg(public.report_severity(r.type)), 2)
  from public.reports r
  join public.segments s on s.id = r.segment_id
  join public.corridors c on c.id = s.corridor_id
  join public.regions g on g.id = c.region_id
  where c.slug = p_slug and c.is_active
    and r.type <> 'despejado'
    and r.created_at > now() - interval '8 weeks'
  group by 1, 2
  order by count(*) desc, avg(public.report_severity(r.type)) desc, 1, 2
  limit 3
$$;

revoke all on function public.segment_hourly_pattern(uuid, int) from public;
revoke all on function public.corridor_busiest_hours(text) from public;
grant execute on function public.segment_hourly_pattern(uuid, int) to anon, authenticated;
grant execute on function public.corridor_busiest_hours(text) to anon, authenticated;
