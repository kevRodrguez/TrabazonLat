# APIs de tráfico para alimentar el estado de los tramos

Investigación hecha el 2026-12-11. Objetivo: tener datos automáticos cuando no hay reportes de la comunidad (hoy el tramo queda en `sin_datos`).
Necesitamos, por tramo (14 corredores × 5 tramos = **70 tramos**): velocidad actual vs. velocidad libre (→ fluido/lento/detenido) y cierres.

**Leyenda de confianza:** ✅ verificado en la página oficial de la fuente durante esta sesión · ⚠️ dicho por un resumen de búsqueda o por memoria, **no** verificado en la fuente · ❓ no se pudo comprobar.
Ninguna cuenta ni clave fue creada para esta investigación.

## Hallazgo principal

1. **Ninguna API comercial cubre las 14 ciudades.** TomTom (flujo + incidentes) cubre 10: CDMX, Austin, Nueva York, Toronto, San Francisco, Santiago, Rosario, Londres, Singapur y Seúl (con asterisco en su tabla). ✅ **No** aparecen El Salvador, Ecuador, Pakistán ni Mauritania en su tabla de cobertura. Es decir, **San Salvador/Los Chorros (nuestro corredor demo) queda fuera.**
2. **Los términos de uso son el riesgo real, no el precio.** TomTom, Google y Mapbox restringen guardar/cachear resultados, y TomTom además prohíbe cachear "para escalar resultados a varios usuarios" (cláusula 11.4 ⚠️; el texto completo con las excepciones no se pudo leer porque la página carga con JavaScript). Nuestra arquitectura (guardar en `segment_traffic` y servirlo a todos) es justo eso. Hay que leer la cláusula completa o preguntar a TomTom antes de implementar.
3. **Waze no es opción**: solo para agencias de gobierno u operadores de vías; el feed no es público y los socios no pueden redistribuirlo.
4. **El Salvador no tiene feed abierto** del MOP/VMT ⚠️ (solo solicitudes de transparencia y un sistema de conteo en proyecto).

## Tabla comparativa

| Fuente | Qué da | Gratis (verificado) | Cobertura en nuestras 14 ciudades | Guardar/mostrar en app pública | Clave |
|---|---|---|---|---|---|
| **TomTom Flow Segment Data** | `currentSpeed`, `freeFlowSpeed`, `currentTravelTime`, `freeFlowTravelTime`, `confidence`, `roadClosure` por punto ✅ | **20 K/mes** según docs.tomtom.com/pricing ✅. La página para desarrolladores y su FAQ hablaban de 2 500/día (aparece en resúmenes ⚠️): confirmar en el panel al crear la clave. Excedente $0.75/1000 ✅ | 10/14 ✅ (falta San Salvador, Manta, Peshawar, Nuakchot) | Caché restringida, sin multiusuario ⚠️ (cláusula 11.4). Atribución a TomTom: ❓ revisar | Sí, registro sin tarjeta ✅ |
| TomTom Traffic Incidents | Incidentes y cierres con geometría ⚠️ | 2.5 K/mes ✅ | igual que flujo | igual | misma clave |
| TomTom Vector Flow Tiles | Tile MVT con `traffic_level` por tramo vial, relativo (0–1) o absoluto en km/h ✅ | **200 K/mes** ✅ (una petición cubre toda un área) | igual que flujo | igual | misma clave |
| **HERE Traffic** (flow + incidents) | Flujo e incidentes ⚠️ | 5 000 transacciones/mes ⚠️ (no se pudo abrir la página oficial: 403). Excedente ~€2.20/1000 ⚠️ | ❓ no verificado | Términos HERE ❓ | Sí |
| **Google Routes API** (`TRAFFIC_AWARE`) | Duración con tráfico vs. `staticDuration` de una ruta (no hay "velocidad por tramo") | **Pro: 5 000/mes**, luego $10/1000 ✅ | Probablemente amplia en LatAm ❓ sin verificar por ciudad | **Caché de casi todo restringida; resultados sobre mapa deben ir en Google Map, o logo/atribución** ✅ (developers.google.com/maps/documentation/routes/policies) | Sí, facturación obligatoria |
| **Mapbox Directions** (`driving-traffic`) | Ruta con `congestion` por tramo y duración con tráfico (`duration_typical` ⚠️) | **100 000/mes** ✅ | Páginas de Mapbox listan Norteamérica, Europa occ., Oriente Medio, Oceanía, Japón/Corea; **Centroamérica no figura** ⚠️ | Un resumen de terceros dice que cachear/almacenar está prohibido sin acuerdo ⚠️ | Sí |
| **Waze for Cities / Partner Data Feed** | Alertas, atascos, cierres cada ~2 min, GeoRSS/JSON ⚠️ | Gratis pero **solo agencias de gobierno y operadores de vías** (también organizadores de eventos) ✅ (support.google.com/waze/partners) | Sí, pero **no somos elegibles**; los socios no pueden hacer públicos los datos ⚠️ | No | Solicitud revisada |
| 511 SF Bay (MTC) | Eventos/incidentes activos en autopistas | Gratis, **60 req/h por clave** (ampliable) ⚠️ | San Francisco | Ver términos de 511.org ❓ | Token |
| 511NY | Velocidades, incidentes, obras, cámaras | Gratis, **10 llamadas/60 s** ✅ | Nueva York | ❓ | Clave por correo |
| 511 Ontario | Eventos, cierres | Gratis; cachear ≥ 60 s ⚠️ | Toronto | ❓ | Clave |
| TfL Unified API | Estado y disrupciones por corredor (`/Road/all/Status`) | Gratis; ~500 req/min con clave ⚠️ | Londres | Open data TfL ❓ | app_id + key |
| LTA DataMall | *Traffic Speed Bands* (bandas de velocidad por tramo), incidentes ✅ | Cuenta gratis; límites desde sept 2025 ⚠️ | Singapur | Singapore Open Data Licence ✅ | AccountKey |
| Seúl TOPIS / Open Data Plaza | Velocidad en tiempo real por link ✅ | Gratis con clave, **uso no comercial** ✅ | Seúl | no comercial | Aprobación en Open Data Plaza |
| Austin, CDMX | Portales de datos abiertos de incidentes | ❓ no verificado | – | – | – |
| OpenStreetMap | Red vial, **sin tráfico en vivo** ✅ | – | – | – | – |
| MOP / VMT El Salvador | Sin API pública encontrada ⚠️ | – | San Salvador | – | – |

Latencia: TomTom y Mapbox son casi en tiempo real (se consulta al momento); Waze ~2 min ⚠️. Los 511 y los de gobierno se refrescan según cada portal (típicamente 1–5 min ❓).

## Cálculo de consumo (70 tramos)

Supuesto: 1 petición por tramo y por refresco, 30 días/mes.

| Opción | Tramos | Peticiones/refresco | Gratis | Refresco máximo dentro del plan gratis |
|---|---|---|---|---|
| TomTom Flow Segment (20 K/mes) | 50 (10 ciudades) | 50 | 20 000 | 400 refrescos/mes ≈ **cada 108 min 24/7** (o cada ~67 min solo 6–21 h) |
| TomTom Flow Segment pagado | 50 | 50 | – | cada 30 min = 72 K/mes → ~$39/mes; cada 15 min = 144 K/mes → ~$93/mes |
| TomTom Vector Flow Tiles (200 K/mes) | 50 | ~30 tiles (≈3 por ciudad, supuesto) | 200 000 | ≈ **cada 10 min** (130 K/mes). Cada 5 min se pasa un poco. Requiere decodificar MVT y asociar a la geometría del tramo |
| Google Routes Pro (5 K/mes) | 70 | 70 | 5 000 | 71 refrescos/mes ≈ cada 10 h (solo sirve para **San Salvador**: 5 tramos → 1 000 refrescos/mes ≈ **cada 43 min**) |
| Mapbox Directions (100 K/mes) | 70 | 70 | 100 000 | 1 428 refrescos/mes ≈ **cada 30 min** (al límite; seguro cada 40 min) |
| HERE (5 K/mes) | 70 | 70 | 5 000 | ≈ cada 10 h |

Reducir consumo: refresco por demanda (solo corredores abiertos en los últimos minutos, con caché de 10–15 min), más frecuente en horas pico, y omitir tramos con reportes vigentes.

## Recomendación

**Principal: TomTom Flow Segment Data** (+ Incidents para cierres) para las 10 ciudades cubiertas.
- Es el único con flujo *por punto* (`currentSpeed/freeFlowSpeed`), indicador de cierre (`roadClosure`) y plan gratuito sin tarjeta.
- Regla de traducción propuesta (a ajustar con datos reales): ratio ≥ 0.75 fluido · 0.45–0.75 lento · < 0.45 detenido · `roadClosure` = cerrado.
- Consumo: para el demo, refresco por demanda + cada ~60–110 min en el plan gratuito. Si se activa pago, ~$39/mes a 30 min. Para refrescar cada 10 min sin pagar, pasar a Vector Flow Tiles (más trabajo).

**Respaldo / complementos:**
- **Ciudades con datos abiertos oficiales** (más limpias legalmente): Singapur (LTA), Londres (TfL), Nueva York (511NY), San Francisco y Toronto (511, solo incidentes/cierres). Útiles si la cláusula de caché de TomTom resulta inviable.
- **San Salvador (demo):** ninguna fuente verificada. La única candidata es **Google Routes Pro** (5 tramos ≈ cada 43 min en el plan gratuito), pero sus términos limitan guardar resultados y piden Google Map o atribución. Alternativa: dejar San Salvador solo con reportes de la comunidad. **Decisión tuya.**
- Manta, Peshawar y Nuakchot: sin fuente; solo comunidad.

## Decisiones que necesito de ti

1. ¿Apruebas TomTom como principal? Antes de crear la clave, ¿leemos la cláusula 11.4 completa (developer.tomtom.com/terms-and-conditions, abrir con navegador) o preguntamos a TomTom si guardar el ratio por tramo y mostrarlo a todos los usuarios está permitido?
2. ¿Aceptas que 4 ciudades (San Salvador, Manta, Peshawar, Nuakchot) queden solo con comunidad, o quieres probar Google Routes para San Salvador (riesgo de términos)?
3. ¿Plan gratuito con refresco por demanda, o activar pago (~$39/mes a 30 min)?
4. Tú creas la clave y la cargas como secreto de Supabase (`TOMTOM_API_KEY`). No me registro ni creo claves.

## Fuentes principales

- TomTom precios: https://docs.tomtom.com/pricing · cobertura: https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage · Flow Segment Data: https://docs.tomtom.com/traffic-api/documentation/traffic-flow/flow-segment-data · Vector Flow Tiles: https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/traffic-flow/vector-flow-tiles · términos: https://developer.tomtom.com/terms-and-conditions
- Google precios: https://developers.google.com/maps/billing-and-pricing/pricing · políticas Routes: https://developers.google.com/maps/documentation/routes/policies
- Mapbox precios: https://www.mapbox.com/pricing · tráfico: https://docs.mapbox.com/data/traffic
- Waze for Cities: https://support.google.com/waze/partners/answer/10453062
- HERE: https://developer.here.com/pricing (no accesible por 403; cifras vía resúmenes de búsqueda)
- 511 SF: https://511.org/open-data/traffic · 511NY: https://511ny.org/developers/doc · 511 Ontario: https://511on.ca/developers/doc · TfL: https://api.tfl.gov.uk/ · LTA: https://datamall.lta.gov.sg · Seúl: https://topis.seoul.go.kr/refRoom/openRefRoom_4.do

---

## Actualización (2026-12-11, tras decisiones del usuario)

**Cláusula 11.4 de TomTom, leída del texto oficial** (docs.tomtom.com/legal/terms-and-conditions, última actualización 1 dic 2026):
- Guardar o cachear resultados está **prohibido**, salvo caché en el *cliente* según las cabeceras `cache-control`, sin superar su edad máxima.
- "Nada de la cláusula 11.4 permite cachear para **escalar resultados y servir a varios clientes o usuarios**."
- 11.6.1 prohíbe crear con ese contenido una base de datos secundaria o derivada.
- **Conclusión: la integración prevista (`ingest-traffic` → tabla `segment_traffic` → mostrar a todos) incumple los términos de TomTom.** Solo sería válido como pasarela en vivo por usuario (una llamada por visita, sin guardar), lo que agota los 20 K/mes casi de inmediato y no encaja con `recompute_segment_state`. **TomTom queda descartado como principal.**

**San Salvador sí está fuera.** Además de TomTom, tampoco aparece en las tablas oficiales de cobertura de tráfico de **HERE** (docs.here.com/traffic-api, 7 países/regiones de América listadas, ninguna centroamericana) ni de **Azure Maps** (learn.microsoft.com/azure/azure-maps/traffic-coverage). Google y Mapbox quedan sin verificar, y ambos limitan guardar resultados.

**Decisión del usuario:** solo plan gratuito, sin gasto; ciudades sin fuente → solo reportes de la comunidad.

**Opción coherente con "gratis" y con los términos:** datos abiertos oficiales con licencia que permite reutilizar, solo para las ciudades que los publican (LTA Singapur con Singapore Open Data Licence, TfL Londres, 511NY, 511 SF Bay, 511 Ontario). Ninguna cubre San Salvador, CDMX, Santiago, Rosario ni Manta. Los términos de almacenamiento de cada una están sin verificar (ver tabla).

## Conclusión final (cerrada por el usuario)

No hay una fuente automática gratuita y legal para guardar el estado de tráfico en nuestra base, y menos para San Salvador/Los Chorros. **Los tramos seguirán alimentándose solo con reportes de la comunidad. No se implementa la fase 2 (`ingest-traffic`, `segment_traffic`).**

Ideas abiertas, sin investigar a fondo (decisión futura de producto):
- Datos abiertos oficiales en Singapur, Londres, Nueva York, San Francisco y Toronto (falta confirmar licencias de almacenamiento).
- Mosaicos de tráfico de TomTom pintados en el cliente sin guardar (falta confirmar que los términos permitan mostrarlos sobre nuestro mapa; no cubre San Salvador).
- Velocidad pasiva compartida por los propios usuarios al conducir (fuente propia, sin términos de terceros; requiere permisos de ubicación, privacidad y masa crítica).
