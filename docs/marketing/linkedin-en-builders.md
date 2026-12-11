# LinkedIn · English · Builder's lessons (2nd English post)

> Draft for an international, English-speaking audience. This is **not** a translation of `linkedin-en-global.md`: that one walks through the features; this one tells what I learned building it in 90 minutes, and each lesson leads to a feature. Post them on different days (e.g. this one 3–4 days after the first).
> It keeps the changes from the Spanish posts: thanks to @[supabase] for the platform, the public repo, the "feels like a game" angle and the Builder Day mentions. Tag `@[key]` mentions by hand from LinkedIn's menu (table at the end).

## Hook — option A
The traffic info I needed that morning already existed.
It was in the head of a driver ten minutes ahead of me.

## Hook — option B
I had 90 minutes at the @[supabase] Builder Day.
Here's what I learned building a traffic app that runs on people, not sensors.

---

## Body

On my way to the Builder Day in San Salvador, we got stuck on a mountain road under construction. My navigation app did show the jam, right after our last chance to take another way.

So that's what I built in those 90 minutes: Jammed (Trabazón in Spanish), live road status reported by the people driving it.

Three things I learned along the way:

1️⃣ Timing beats precision.
An alert that arrives after your last exit is just trivia. So Jammed only alerts you on the days and hours you actually drive, by email or push.

2️⃣ Every extra step kills a report.
No account, no forms: two taps and done. A segment only changes once 3 people confirm the same thing, so one bad report can't paint the whole road red.

3️⃣ Helping should feel like a game.
Each road status has its own character, confirmed reports earn points, and every segment has a public weekly leaderboard. Nobody opens a dashboard for fun.

Under the hood it's all @[supabase]: Postgres + PostGIS for the road segments, anonymous Auth + RLS so anyone can report safely, Realtime to update every screen, and Edge Functions + pg_cron for scheduled alerts. That stack is why 90 minutes was enough.

It started with one road. Since the Builder Day ran in 14 cities at once, it now tracks tough stretches in every host city, from Austin and New York to London, Seoul and Singapore, plus more roads across Latin America.

The code is public: github.com/kevRodrguez/TrabazonLat

👉 Try it (free, no sign-up needed): https://trabazon.lat
Want your city next? Vote for it: https://trabazon.lat/votar

Thanks to @[ailabs-sv], @[fuentescreativas], @[irenehl], @[wmoralesdev] and @[carolmonroe] for the Builder Day in San Salvador, and to @[supabase] for the platform that made it possible 🙌

⚠️ Never report while driving.

#SupabaseBuilderDay #Supabase #BuildInPublic #OpenSource #CivicTech

---

## How it differs from `linkedin-en-global.md`

| | Global post | This post |
|---|---|---|
| Angle | What the app does (feature tour) | What I learned building it (3 lessons) |
| Story | "The best alert is a person" | My own commute to the event, told for people who don't know the road |
| Supabase | Mentioned once | Stack explained: why 90 minutes was enough |
| Cities | Full list of 14 | A few examples, so it reads lighter |
| Hashtags | #Mobility #CommunityDriven #LatAm | #OpenSource #CivicTech #SupabaseBuilderDay |

## Images (in this order, one per lesson)
1. `screenshots/collage-linkedin.png` (1080×1350): cover.
2. `screenshots/05-alertas.png`: lesson 1, alerts on your schedule.
3. `screenshots/02-tablero-reportar.png`: lesson 2, two-tap report.
4. `screenshots/04-ranking.png`: lesson 3, points and leaderboard.
5. `screenshots/03-mapa-3d.png`: the 3D map.

Screenshots are in Spanish; for this audience English ones would be better (same routes with the app set to EN).

## LinkedIn mentions (how to tag them)

A LinkedIn mention only works if you pick it from the menu: type `@` and the first letters of the name, then choose the profile whose URL matches this table. In the text each mention shows as `@[key]`: replace it with the real tag (LinkedIn will show the profile's name).

| In the text | Profile |
|---|---|
| `@[supabase]` (main) | https://www.linkedin.com/company/supabase/ |
| `@[ailabs-sv]` | https://www.linkedin.com/company/ailabs-sv |
| `@[fuentescreativas]` | https://www.linkedin.com/in/fuentescreativas/ |
| `@[irenehl]` | https://www.linkedin.com/in/irenehl/ |
| `@[wmoralesdev]` | https://www.linkedin.com/in/wmoralesdev/ |
| `@[carolmonroe]` | https://www.linkedin.com/in/carolmonroe/ |

Tag at most 5–6 people per post; if you have more, tag the rest in the first comment.

## Notes
- Suggested first comment: "Builders: what would you add first, more cities or a public API for road status?"
- Verify `#SupabaseBuilderDay` is the event's official hashtag before posting.
