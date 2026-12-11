# LinkedIn · Español · Supabase Builder Day

> Borrador. Las menciones `@[clave]` se etiquetan a mano desde el menú de LinkedIn: ver la tabla "Menciones" al final.

## Gancho — opción A
90 minutos. Una carretera que me hizo llegar tarde.
Y una app en producción al final del Supabase Builder Day.

## Gancho — opción B
En el Supabase Builder Day San Salvador tuve 90 minutos para construir algo.
Construí la app que me habría ahorrado el tráfico de la mañana.

## Ganchos más naturales (opciones C–G)

**C**
No llegué al Builder Day con la idea.
Me la encontré en el camino, atorado en Los Chorros.

**D**
Si vienes de Santa Ana a San Salvador, ya sabes lo que es Los Chorros en obras.
Eso fue lo que me tocó camino al Supabase Builder Day, y de ahí salió lo que construí.

**E**
No pensaba hacer una app de tráfico en el Builder Day.
Los Chorros decidió por mí.

**F**
Waze nos avisó del tráfico cuando ya no había por dónde salir.
Ese mismo día, en el Supabase Builder Day, me puse a construir lo que me hubiera gustado tener.

**G**
Tenía 90 minutos para construir algo en el Supabase Builder Day.
La idea ya la traía del camino: el rato que pasamos atorados en Los Chorros.

> Si usas C, D, E o G, el primer párrafo del cuerpo repite el viaje: recórtalo a "Waze nos mostró el tráfico cuando ya era muy tarde para desviarnos." Con F, quita esa frase del cuerpo.

---

## Cuerpo

Camino al evento, de Santa Ana a San Salvador, nos agarró Los Chorros, todavía en obras. Waze nos mostró el tráfico cuando ya era muy tarde para desviarnos.

Así que eso construí: Trabazón 🚗
El estado en tiempo real de una carretera, partida en tramos, reportado por la gente que la maneja.

Lo que salió en esos 90 minutos, sobre @[supabase]:

🗺️ Postgres + PostGIS: cada carretera es una línea partida en tramos, con su estado: fluido, lento, detenido, cerrado o sin datos.
🔐 Auth anónima + RLS: cualquiera reporta en dos toques sin registrarse, y las políticas cuidan qué puede escribir cada quien.
⚡ Realtime: cuando 3 personas confirman lo mismo, el tramo cambia de color en todas las pantallas.
⏰ pg_cron + pg_net + Edge Functions: alertas por correo y push en los días y horarios que cada quien elige.
🗂️ Storage para los archivos de la app.

La quise divertida, como un juego: cada estado tiene su personaje, mapa 3D con terreno real, un ranking semanal por tramo con puntos llamados "Chorritos", y todo en español e inglés.

Y como el evento pasó en 14 ciudades a la vez, la app recopiló los tramos más difíciles de cada sede: San Salvador, CDMX, Austin, Nueva York, Toronto, San Francisco, Santiago, Manta, Rosario, Londres, Seúl, Singapur, Peshawar y Nuakchot.

Después del evento le seguí: ya hay más carreteras de El Salvador, Centroamérica y Sudamérica, y se puede usar con o sin registro.

Gracias a @[ailabs-sv], @[fuentescreativas], @[irenehl], @[wmoralesdev] y @[carolmonroe] por el Builder Day en San Salvador 🙌 Y a @[supabase] por la plataforma que hizo posible construirla en 90 minutos.

El código es público: github.com/kevRodrguez/TrabazonLat

👉 Pruébala: https://trabazon.lat
¿Tu ciudad o carretera no está? Vota por ella: https://trabazon.lat/votar

⚠️ Nunca reportes manejando.

#SupabaseBuilderDay #Supabase #BuildInPublic #ElSalvador #Postgres

---

## Menciones en LinkedIn (cómo etiquetarlas)

En LinkedIn una mención solo funciona si la eliges del menú: escribe `@` y las primeras letras del nombre, y elige el perfil cuya URL coincide con la de esta tabla. En el texto, cada mención aparece como `@[clave]`: sustitúyela por la etiqueta real (LinkedIn mostrará el nombre del perfil).

| En el texto | Perfil |
|---|---|
| `@[supabase]` (principal) | https://www.linkedin.com/company/supabase/ |
| `@[ailabs-sv]` | https://www.linkedin.com/company/ailabs-sv |
| `@[fuentescreativas]` | https://www.linkedin.com/in/fuentescreativas/ |
| `@[irenehl]` | https://www.linkedin.com/in/irenehl/ |
| `@[wmoralesdev]` | https://www.linkedin.com/in/wmoralesdev/ |
| `@[carolmonroe]` | https://www.linkedin.com/in/carolmonroe/ |

LinkedIn no notifica bien a más de unas 5–6 personas por post; si te sobra alguien, mejor etiquétalo en el primer comentario.

## Imágenes (en este orden)
1. `screenshots/collage-linkedin.png` (1080×1350): portada.
2. `screenshots/03-mapa-3d.png`: la vista 3D llama la atención en un post técnico.
3. `screenshots/06-ciudades.png`: las 14 ciudades del Builder Day.
4. `screenshots/08-tarjeta-compartir.png`: la tarjeta para compartir de Los Chorros.

## Notas
- Verifica el hashtag oficial del evento antes de publicar (usé `#SupabaseBuilderDay`; si el evento usó otro, cámbialo).
- La línea de servicios es real según el repo; si quieres algo más corto, deja solo PostGIS, Auth anónima, Realtime y pg_cron.
- Primer comentario sugerido: el enlace al repo y "¿Qué tramo de tu ciudad agregarías?".
