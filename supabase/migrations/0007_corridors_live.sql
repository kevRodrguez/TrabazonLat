-- Post Builder Day: los 14 corredores pasan a ser reales (sin franja "Datos de ejemplo"
-- y con recálculo por cron). Los estados se reiniciaron a 'sin_datos' a mano el 2026-12-11.
-- Ojo: los archivos supabase/seed_cities.sql y supabase/seeds/*.sql aún insertan is_sample = true;
-- si se vuelven a correr, aplica esta migración otra vez.
update public.corridors set is_sample = false where is_sample;
