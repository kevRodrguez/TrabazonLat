// @ts-nocheck — archivo Deno; el build de Next no debe tipar esto.
// Edge Function (Deno). Recibe { segment_id, status, confidence, top_type } y envía alertas por correo (Resend)
// y/o push (Web Push con VAPID) según el canal de cada alerta. Con { test: true } y el JWT del usuario,
// manda un push de prueba SOLO a los dispositivos de ese usuario.
import { createClient } from "npm:@supabase/supabase-js@2";
import webpush from "npm:web-push@3.6.7";

const COLORS: Record<string, string> = { fluido: "#2BC46B", lento: "#FFC53D", detenido: "#FF6B2C", cerrado: "#FF3B4E", sin_datos: "#CFC8BA" };
const LABELS: Record<string, string> = { fluido: "Fluido", lento: "Lento", detenido: "Detenido", cerrado: "Cerrado", sin_datos: "Sin datos" };
const APP_URL = "https://trabazon.lat";
const DEDUPE_MIN = 30;
// La clave pública VAPID no es secreta (es la misma NEXT_PUBLIC_VAPID_PUBLIC_KEY del cliente).
const VAPID_PUBLIC = Deno.env.get("VAPID_PUBLIC_KEY") ?? "BOeRRUuW1-j9KYhCu4XsaJJPKlJBnmyNOlfim-8by0HuxjIXva0jrrr1Sm7JFfWw7DpiSnnNQ8nsbz4a6DpfHNE";

type PushRow = { id: string; user_id: string; endpoint: string; p256dh: string; auth: string };
// deno-lint-ignore no-explicit-any
type Db = any;

function vapidReady() {
  const priv = Deno.env.get("VAPID_PRIVATE_KEY"), subject = Deno.env.get("VAPID_SUBJECT");
  if (!priv || !subject) return false;
  webpush.setVapidDetails(subject, VAPID_PUBLIC, priv);
  return true;
}

/** Envía a todos los dispositivos dados; borra los que el servicio push da por muertos (404/410). */
async function sendPush(supabase: Db, rows: PushRow[], payload: Record<string, unknown>) {
  let sent = 0;
  const errors: string[] = [];
  await Promise.all(rows.map(async (r) => {
    try {
      await webpush.sendNotification({ endpoint: r.endpoint, keys: { p256dh: r.p256dh, auth: r.auth } }, JSON.stringify(payload), { TTL: 1800, urgency: "high" });
      sent++;
    } catch (e) {
      // deno-lint-ignore no-explicit-any
      const code = (e as any)?.statusCode;
      if (code === 404 || code === 410) await supabase.from("push_subscriptions").delete().eq("id", r.id);
      else errors.push(`${code ?? "?"} ${String((e as Error)?.message ?? e).slice(0, 120)}`);
    }
  }));
  return { sent, errors };
}

/** Día de la semana (0=domingo) y minutos desde medianoche en la zona horaria dada. */
export function localParts(date: Date, timeZone: string) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const dow = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { dow, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}
const toMin = (t: string) => { const [h, m] = t.split(":"); return Number(h) * 60 + Number(m); };

/** ¿Está `now` dentro de la franja? Acepta franjas que cruzan medianoche (el día cuenta como el de inicio). */
export function inWindow(dow: number, minutes: number, days: number[], start: string, end: string) {
  const s = toMin(start), e = toMin(end);
  if (s <= e) return days.includes(dow) && minutes >= s && minutes <= e;
  if (minutes >= s) return days.includes(dow);
  if (minutes <= e) return days.includes((dow + 6) % 7);
  return false;
}

function html(opts: { label: string; color: string; segment: string; corridor: string; ago: string; url: string; type: string | null }) {
  return `<!doctype html><html><body style="margin:0;background:#F7F1E3;font-family:Arial,sans-serif;color:#1A1613">
<div style="max-width:480px;margin:0 auto;padding:20px">
<div style="background:${opts.color};border:3px solid #1A1613;border-radius:24px;padding:20px;box-shadow:0 5px 0 #1A1613">
<p style="margin:0;font-size:13px;font-weight:bold;letter-spacing:1px;text-transform:uppercase">${opts.corridor}</p>
<h1 style="margin:6px 0 4px;font-size:32px">${opts.label}</h1>
<p style="margin:0;font-size:18px;font-weight:bold">${opts.segment}</p>
<p style="margin:8px 0 0;font-size:14px">${opts.type ? opts.type + " · " : ""}${opts.ago}</p>
</div>
<p style="text-align:center;margin:24px 0"><a href="${opts.url}" style="display:inline-block;background:#1A1613;color:#C8F23C;text-decoration:none;font-weight:bold;font-size:18px;padding:16px 32px;border-radius:999px">Ver el tramo en vivo</a></p>
<p style="text-align:center;font-size:12px;color:#5A5249">Trabazón · Recibes esto porque activaste alertas. Pausa o borra tus alertas en ${APP_URL}/alertas</p>
</div></body></html>`;
}

// CORS: el botón "Enviar aviso de prueba" llama a la función desde el navegador.
const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  const res = await handle(req);
  for (const [k, v] of Object.entries(CORS)) res.headers.set(k, v);
  return res;
});

async function handle(req: Request): Promise<Response> {
  try {
    const body = await req.json();
    const supabase = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

    // Aviso de prueba: solo a los dispositivos del usuario dueño del JWT.
    if (body?.test === true) {
      const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
      const { data: auth } = token ? await supabase.auth.getUser(token) : { data: { user: null } };
      if (!auth?.user) return Response.json({ error: "unauthorized" }, { status: 401 });
      if (!vapidReady()) return Response.json({ error: "push not configured" }, { status: 503 });
      const { data: rows } = await supabase.from("push_subscriptions").select("id, user_id, endpoint, p256dh, auth").eq("user_id", auth.user.id);
      const r = await sendPush(supabase, rows ?? [], {
        title: "Trabazón · prueba", body: "Así te avisaremos cuando algo se confirme en tus tramos.", url: "/alertas", tag: "trabazon-test",
      });
      console.log(JSON.stringify({ test: true, user: auth.user.id, devices: rows?.length ?? 0, ...r }));
      return Response.json({ devices: rows?.length ?? 0, ...r });
    }

    const { segment_id, status, confidence, top_type } = body ?? {};
    if (!segment_id || !status) return Response.json({ error: "bad request" }, { status: 400 });
    const { data: seg } = await supabase
      .from("segments")
      .select("id, name, position, corridor_id, corridors(name, slug, regions(timezone))")
      .eq("id", segment_id).single();
    if (!seg) return Response.json({ error: "segment not found" }, { status: 404 });
    // deno-lint-ignore no-explicit-any
    const corridor = seg.corridors as any;
    const tz: string = corridor?.regions?.timezone ?? "America/El_Salvador";

    const { data: subs } = await supabase.from("alert_subscriptions").select("*").eq("corridor_id", seg.corridor_id).eq("active", true);
    const now = new Date();
    const { dow, minutes } = localParts(now, tz);

    const candidates = (subs ?? []).filter((s) =>
      (!s.segment_ids || s.segment_ids.length === 0 || s.segment_ids.includes(segment_id)) &&
      (!top_type || s.types.includes(top_type)) &&
      inWindow(dow, minutes, s.days_of_week, s.start_time, s.end_time));

    const since = new Date(now.getTime() - DEDUPE_MIN * 60_000).toISOString();
    const apiKey = Deno.env.get("RESEND_API_KEY");
    const from = Deno.env.get("ALERT_FROM_EMAIL");
    const results: Record<string, string> = {};
    const label = LABELS[status] ?? status;

    // Dispositivos push de todos los usuarios con alertas push/both que coinciden (una sola consulta).
    const pushUsers = [...new Set(candidates.filter((s) => s.channel === "push" || s.channel === "both").map((s) => s.user_id))];
    const pushOn = pushUsers.length > 0 && vapidReady();
    const { data: pushRows } = pushOn
      ? await supabase.from("push_subscriptions").select("id, user_id, endpoint, p256dh, auth").in("user_id", pushUsers)
      : { data: [] as PushRow[] };
    const pushPayload = {
      title: `${label} · ${seg.name}`,
      body: `${corridor?.name ?? ""}${top_type ? " · " + top_type : ""}`,
      url: `/c/${corridor?.slug ?? ""}`,
      icon: "/icons/icon-192.png",
      tag: `seg-${segment_id}`,
    };

    for (const s of candidates) {
      const { count } = await supabase.from("alert_deliveries").select("id", { count: "exact", head: true })
        .eq("subscription_id", s.id).eq("segment_id", segment_id).eq("status", status).gte("sent_at", since);
      if (count) { results[s.id] = "skipped:recent"; continue; }
      const channel: string = s.channel ?? "email";
      const out: string[] = [];

      if (channel !== "email") {
        const rows = (pushRows ?? []).filter((r: PushRow) => r.user_id === s.user_id);
        if (!pushOn) out.push("push:skipped:no-vapid-config");
        else if (!rows.length) out.push("push:skipped:no-devices");
        else {
          const r = await sendPush(supabase, rows, pushPayload);
          out.push(r.sent ? `push:sent:${r.sent}` : `push:error:${r.errors.join("|") || "gone"}`);
        }
      }

      if (channel !== "push") out.push(await sendEmail(s));

      results[s.id] = out.join(" ");
      if (out.some((x) => x.includes(":sent"))) {
        await supabase.from("alert_deliveries").insert({ subscription_id: s.id, segment_id, status });
      }
    }

    // deno-lint-ignore no-explicit-any
    async function sendEmail(s: any) {
      if (!s.email) return "email:skipped:no-email";
      if (!apiKey || !from) return "email:skipped:no-resend-config";
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from, to: [s.email], subject: `[${label}] en ${seg.name} · ${corridor?.name ?? ""}`,
          html: html({ label, color: COLORS[status] ?? "#CFC8BA", segment: seg.name, corridor: corridor?.name ?? "", ago: "ahora mismo", url: `${APP_URL}/c/${corridor?.slug}`, type: top_type ? (top_type as string) : null }),
        }),
      });
      if (!res.ok) { const err = `email:error:${res.status} ${await res.text()}`; console.error(err); return err; }
      return "email:sent";
    }
    console.log(JSON.stringify({ segment_id, status, confidence, tz, dow, minutes, subs: subs?.length ?? 0, matched: candidates.length, results }));
    return Response.json({ matched: candidates.length, results });
  } catch (e) {
    console.error(e);
    return Response.json({ error: String(e) }, { status: 500 });
  }
}
