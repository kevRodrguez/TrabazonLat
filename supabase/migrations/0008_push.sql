-- 0008 · Notificaciones push (Web Push / VAPID).
-- Diseño simple: cada alerta elige su canal (email | push | both) con una columna en alert_subscriptions.
-- Las alertas con push se envían a TODOS los dispositivos (push_subscriptions) del mismo user_id.

create table public.push_subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  endpoint text not null unique,
  p256dh text not null,
  auth text not null,
  user_agent text,
  created_at timestamptz not null default now()
);
create index push_subscriptions_user_idx on public.push_subscriptions(user_id);

alter table public.push_subscriptions enable row level security;
create policy "push_select_own" on public.push_subscriptions for select to authenticated using (user_id = (select auth.uid()));
create policy "push_insert_own" on public.push_subscriptions for insert to authenticated with check (user_id = (select auth.uid()));
create policy "push_update_own" on public.push_subscriptions for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "push_delete_own" on public.push_subscriptions for delete to authenticated using (user_id = (select auth.uid()));

-- Canal por alerta. El correo pasa a ser opcional cuando el canal es solo push.
alter table public.alert_subscriptions
  add column channel text not null default 'email' check (channel in ('email', 'push', 'both'));
alter table public.alert_subscriptions alter column email drop not null;
alter table public.alert_subscriptions
  add constraint alert_subscriptions_email_required check (channel = 'push' or email is not null);
