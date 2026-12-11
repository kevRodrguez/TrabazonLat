# X (Twitter) · Hilos y tuits sueltos

> Borradores. Conteo hecho con las reglas de X: cada enlace cuenta 23 caracteres y cada emoji cuenta 2. El tuit 1 de cada hilo es la opción A del gancho; la opción B está al final.

## Instrucciones para el bot de publicación (Grok / automatización en X)

Sigue estos pasos al pie de la letra para cada hilo:

1. **Publica en orden** los tuits 1/7 → 7/7. El tuit 1 es una publicación nueva; cada tuit siguiente es una **respuesta al tuit anterior del mismo hilo** (no al tuit 1), para que X los muestre como hilo.
2. **Texto:** copia exactamente lo que está dentro del bloque de código de cada tuit (sin las comillas invertidas ni la línea "· N/280"). Respeta los saltos de línea y los emojis. No agregues ni cambies hashtags, enlaces o menciones.
3. **Imágenes:** debajo de cada tuit está la línea 📎 **Adjuntar**. Sube esas imágenes, **en el orden indicado**, al mismo tuit. Máximo 4 por tuit (aquí nunca pasan de 2). Usa el archivo local si tienes el repo, o descárgalo del enlace `raw`.
4. **Texto alternativo:** pon en cada imagen el texto de la línea "Alt" que la acompaña.
5. **Enlaces:** deja que X genere la vista previa; en los tuits con imagen, X muestra la imagen y no la tarjeta del enlace, y está bien.
6. **Comprobación:** antes de publicar cada tuit, verifica que X no marque más de 280 caracteres. Si lo marca, detente y avisa; no recortes el texto por tu cuenta.
7. **Ganchos alternativos:** solo úsalos si el usuario lo pide; sustituyen el texto del tuit 1 y conservan su imagen.
8. **Tuit suelto:** es una publicación independiente, no parte del hilo.
9. **Menciones:** no quites ni agregues @menciones; si alguna no resuelve a un perfil, detente y avisa.
10. **Nunca** publiques sin confirmación del usuario, y nunca uses el texto de este archivo fuera de estas secciones (encabezados y notas no se publican).

Los enlaces `raw` funcionan con la rama `feature/marketing` en GitHub. Si la rama ya se fusionó y se borró, cambia `feature/marketing` por `main` en la URL.

**Menciones:** escríbelas exactamente así; X las convierte en enlaces al perfil. Comprueba que cada una se autocomplete al perfil correcto antes de publicar:

| Mención | Perfil |
|---|---|
| `@supabase` (principal: va en el tuit 1, en el 7 y en los tuits sueltos) | https://x.com/supabase |
| `@ailabs_sv` | https://x.com/ailabs_sv |
| `@MarlonCreative` | https://x.com/MarlonCreative |
| `@irenehl__` (dos guiones bajos) | https://x.com/irenehl__ |
| `@wmoralesdev` | https://x.com/wmoralesdev |
| `@CarolMonroe` | https://x.com/CarolMonroe |

Hashtags: ya están dentro del tuit 6/7 de cada hilo. Verifica que `#SupabaseBuilderDay` sea el hashtag oficial del evento; si no, cámbialo antes de publicar.

## Hilo en español (7 tuits)

**1/7** · 190/280 caracteres

```
De Santa Ana a San Salvador, camino al @supabase Builder Day, nos agarró Los Chorros, aún en obras.

Waze nos mostró el tráfico cuando ya era tarde para desviarnos.

Así que hice Trabazón 🧵
```

📎 **Adjuntar (1 imagen, en este orden):**
1. `docs/marketing/screenshots/01-landing.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/01-landing.png)
   - Alt: Pantalla de inicio de Trabazón en un celular: "Tu carretera, avisada por quienes la manejan."

**2/7** · 187/280 caracteres

```
La idea: que entre salvadoreños nos avisemos cómo está la carretera.

Alguien que pasó hace 10 minutos ya sabe si conviene la vía alterna. Su reporte te llega a ti antes de que sea tarde.
```

📎 **Adjuntar (1 imagen, en este orden):**
1. `docs/marketing/screenshots/02b-tablero.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/02b-tablero.png)
   - Alt: Tablero de la Carretera Los Chorros en vivo: mapa con los tramos T1 a T5 en verde y el estado "Fluido".

**3/7** · 185/280 caracteres

```
Reportar son 2 toques, sin registrarte: accidente, tráfico, obra, deslave, cierre o despejado.

Cuando 3 personas confirman lo mismo, el tramo cambia de color para todos en tiempo real.
```

📎 **Adjuntar (1 imagen, en este orden):**
1. `docs/marketing/screenshots/02-tablero-reportar.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/02-tablero-reportar.png)
   - Alt: Hoja "¿Qué viste?" con seis botones: Accidente, Tráfico, Deslave, Obra, Cierre y Despejado.

**4/7** · 196/280 caracteres

```
Lo que no hace Waze:

🔔 Alertas en los días y horarios que tú eliges, por correo o push
🙌 Tú marcas el estado del tramo
🏆 Ganas Chorritos y cada semana hay un ranking público de quién más apoyó
```

📎 **Adjuntar (2 imágenes, en este orden):**
1. `docs/marketing/screenshots/05-alertas.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/05-alertas.png)
   - Alt: Pantalla "Avísame": elegir correo o notificación, tramos y tipos de aviso.
2. `docs/marketing/screenshots/04-ranking.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/04-ranking.png)
   - Alt: Ranking semanal de Chorritos del tramo y cómo ganar puntos.

**5/7** · 222/280 caracteres

```
La hice para que sea divertida, como un juego: cada estado tiene su personaje y el mapa se ve en 3D.

Ya agregué más carreteras de El Salvador, y la app recopila los tramos más difíciles de las 14 ciudades del Builder Day.
```

📎 **Adjuntar (2 imágenes, en este orden):**
1. `docs/marketing/screenshots/03-mapa-3d.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/03-mapa-3d.png)
   - Alt: Mapa 3D de Los Chorros con terreno real y los tramos T1 a T5.
2. `docs/marketing/screenshots/06-ciudades.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/06-ciudades.png)
   - Alt: Lista de ciudades y corredores activos agrupados por país.

**6/7** · 196/280 caracteres

```
Pruébala gratis, con o sin registro:
https://trabazon.lat

¿Falta tu carretera? Vota por ella:
https://trabazon.lat/votar

⚠️ Nunca reportes manejando.

#SupabaseBuilderDay #ElSalvador #Trabazon
```

📎 **Adjuntar (1 imagen, en este orden):**
1. `docs/marketing/screenshots/08-tarjeta-compartir.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/08-tarjeta-compartir.png)
   - Alt: Tarjeta para compartir: Carretera Los Chorros, lo peor ahora "Fluido", en vivo en trabazon.lat.

**7/7** · 245/280 caracteres

```
Gracias a @ailabs_sv, @MarlonCreative, @irenehl__, @wmoralesdev y @CarolMonroe por el Builder Day en San Salvador 🙌

Y a @supabase: Postgres + PostGIS, Auth anónima, Realtime, Edge Functions y pg_cron hicieron posible construirla en 90 minutos.
```

📎 **Adjuntar:** sin imagen (solo texto; las menciones notifican a cada perfil).

## Thread in English (7 posts)

**1/7** · 182/280 characters

```
Your traffic app warns you about the jam.

Usually right after your last exit.

So at the @supabase Builder Day I built Jammed: live road status, reported by the people driving it 🧵
```

📎 **Attach (1 image, in this order):**
1. `docs/marketing/screenshots/en/01-landing.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/en/01-landing.png)
   - Alt: Trabazón (Jammed) home screen on a phone: "Your road, reported by the people driving it."

**2/7** · 173/280 characters

```
Every road is split into segments. Each one shows if it's flowing, slow, stopped or closed, with its own character, so you know at a glance if it's time to take another way.
```

📎 **Attach (1 image, in this order):**
1. `docs/marketing/screenshots/en/02b-tablero.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/en/02b-tablero.png)
   - Alt: Live board for Los Chorros road: map with segments T1 to T5 in green and status "Flowing".

**3/7** · 180/280 characters

```
Reporting takes 2 taps, no account: crash, traffic, roadwork, landslide, closure or all clear.

When 3 people confirm the same thing, the segment updates for everyone in real time.
```

📎 **Attach (1 image, in this order):**
1. `docs/marketing/screenshots/en/02-tablero-reportar.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/en/02-tablero-reportar.png)
   - Alt: "What did you see?" sheet with six buttons: crash, traffic, landslide, roadwork, closure, all clear.

**4/7** · 224/280 characters

```
What's different:

🔔 Alerts only on the days and hours you drive
🙌 You help mark the road's status
🏆 Points for confirmed reports + a public weekly leaderboard per segment

It's built to feel like a game, not a dashboard.
```

📎 **Attach (2 images, in this order):**
1. `docs/marketing/screenshots/en/05-alertas.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/en/05-alertas.png)
   - Alt: Alerts screen: pick email or push, segments and alert types.
2. `docs/marketing/screenshots/en/04-ranking.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/en/04-ranking.png)
   - Alt: Weekly points leaderboard for a road segment and how to earn points.

**5/7** · 228/280 characters

```
The Builder Day ran in 14 cities, so the app collects the toughest stretches of each: San Salvador, CDMX, Austin, NYC, Toronto, SF, Santiago, Manta, Rosario, London, Seoul, Singapore, Peshawar, Nouakchott. Plus more LatAm roads.
```

📎 **Attach (2 images, in this order):**
1. `docs/marketing/screenshots/en/03-mapa-3d.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/en/03-mapa-3d.png)
   - Alt: 3D map of Los Chorros with real terrain and segments T1 to T5.
2. `docs/marketing/screenshots/en/06-ciudades.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/en/06-ciudades.png)
   - Alt: List of cities and active roads grouped by country.

**6/7** · 184/280 characters

```
Try it free, with or without signing up:
https://trabazon.lat

City or road missing? Vote:
https://trabazon.lat/votar

⚠️ Never report while driving.

#Supabase #BuildInPublic #LatAm
```

📎 **Attach (1 image, in this order):**
1. `docs/marketing/screenshots/en/08-tarjeta-compartir.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/en/08-tarjeta-compartir.png)
   - Alt: Share card: Los Chorros road, worst segment now "Flowing", live at trabazon.lat.

**7/7** · 252/280 characters

```
Thanks to @ailabs_sv, @MarlonCreative, @irenehl__, @wmoralesdev and @CarolMonroe for the Builder Day in San Salvador 🙌

And to @supabase: Postgres + PostGIS, anonymous Auth, Realtime, Edge Functions and pg_cron made it possible to build in 90 minutes.
```

📎 **Attach:** no image (text only; mentions notify each profile).

## Tuit suelto · español

254/280 caracteres

```
Waze me avisó del tráfico en Los Chorros cuando ya no había por dónde desviarme.

Así que hice una app donde nos avisamos entre todos, a tu horario y en 2 toques. Hecha en el @supabase Builder Day.

https://trabazon.lat

⚠️ Nunca reportes manejando.
```

📎 **Adjuntar (1 imagen):**
1. `docs/marketing/screenshots/collage-linkedin-en.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/collage-linkedin-en.png)
   - Alt: Collage de Trabazón: mapa 3D, hoja para reportar y ranking de Chorritos, con trabazon.lat.

## Single post · English

239/280 characters

```
The best traffic alert is the person who drove that road 10 minutes ago.

Jammed: live road status, reported in 2 taps, alerts on your schedule. Built at the @supabase Builder Day.

https://trabazon.lat

⚠️ Never report while driving.
```

📎 **Attach (1 image):**
1. `docs/marketing/screenshots/collage-linkedin-en.png` · [raw](https://raw.githubusercontent.com/kevRodrguez/TrabazonLat/feature/marketing/docs/marketing/screenshots/collage-linkedin-en.png)
   - Alt: Trabazón (Jammed) collage: 3D map, report sheet and points leaderboard, with trabazon.lat.

## Ganchos alternativos (sustituyen al tuit 1; usan la misma imagen del tuit 1)

**Español, opción B** · 132/280

```
Llegamos tarde al @supabase Builder Day por Los Chorros.

En 90 minutos construí la app que nos habría avisado a tiempo: Trabazón 🧵
```

**English, option B** · 145/280

```
The fastest traffic alert isn't a satellite.

It's the person who drove that road 10 minutes before you. So I built an app around them: Jammed 🧵
```
