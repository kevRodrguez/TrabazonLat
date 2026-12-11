# LinkedIn · Español · Supabase Builder Day

> Borrador. Etiqueta a la página de Supabase escribiendo "@Supabase" en LinkedIn y eligiendo la página oficial del menú (no pegues el texto tal cual). No menciono organizadores ni jurados por nombre: si quieres agradecer a alguien, añádelo tú.

## Gancho — opción A
90 minutos. Una carretera que me hizo llegar tarde.
Y una app en producción al final del Supabase Builder Day.

## Gancho — opción B
En el Supabase Builder Day San Salvador tuve 90 minutos para construir algo.
Construí la app que me habría ahorrado el tráfico de la mañana.

---

## Cuerpo

Camino al evento, de Santa Ana a San Salvador, nos agarró Los Chorros, todavía en obras. Waze nos mostró el tráfico cuando ya era muy tarde para desviarnos.

Así que eso construí: Trabazón 🚗
El estado en tiempo real de una carretera, partida en tramos, reportado por la gente que la maneja.

Lo que salió en esos 90 minutos, sobre @Supabase:

🗺️ Postgres + PostGIS: cada carretera es una línea partida en tramos, con su estado: fluido, lento, detenido, cerrado o sin datos.
🔐 Auth anónima + RLS: cualquiera reporta en dos toques sin registrarse, y las políticas cuidan qué puede escribir cada quien.
⚡ Realtime: cuando 3 personas confirman lo mismo, el tramo cambia de color en todas las pantallas.
⏰ pg_cron + pg_net + Edge Functions: alertas por correo y push en los días y horarios que cada quien elige.
🗂️ Storage para los archivos de la app.

La quise divertida, como un juego: cada estado tiene su personaje, mapa 3D con terreno real, un ranking semanal por tramo con puntos llamados "Chorritos", y todo en español e inglés.

Y como el evento pasó en 14 ciudades a la vez, la app recopiló los tramos más difíciles de cada sede: San Salvador, CDMX, Austin, Nueva York, Toronto, San Francisco, Santiago, Manta, Rosario, Londres, Seúl, Singapur, Peshawar y Nuakchot.

Después del evento le seguí: ya hay más carreteras de El Salvador, Centroamérica y Sudamérica, y se puede usar con o sin registro.

El código es público: github.com/kevRodrguez/TrabazonLat

👉 Pruébala: https://trabazon.lat
¿Tu ciudad o carretera no está? Vota por ella: https://trabazon.lat/votar

⚠️ Nunca reportes manejando.

#SupabaseBuilderDay #Supabase #BuildInPublic #ElSalvador #Postgres

---

## Imágenes (en este orden)
1. `screenshots/collage-linkedin.png` (1080×1350): portada.
2. `screenshots/03-mapa-3d.png`: la vista 3D llama la atención en un post técnico.
3. `screenshots/06-ciudades.png`: las 14 ciudades del Builder Day.
4. `screenshots/08-tarjeta-compartir.png`: la tarjeta para compartir de Los Chorros.

## Notas
- Verifica el hashtag oficial del evento antes de publicar (usé `#SupabaseBuilderDay`; si el evento usó otro, cámbialo).
- La línea de servicios es real según el repo; si quieres algo más corto, deja solo PostGIS, Auth anónima, Realtime y pg_cron.
- Primer comentario sugerido: el enlace al repo y "¿Qué tramo de tu ciudad agregarías?".
