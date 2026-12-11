"use client";
import { useCallback, useEffect, useState } from "react";
import type { User } from "@supabase/supabase-js";
import { createClient } from "@/lib/supabase/client";

/**
 * Estado de los avisos push de ESTE dispositivo.
 * - unsupported: el navegador no tiene Push API (o falta la clave VAPID pública).
 * - ios-install: iPhone/iPad fuera de la app instalada (Safari solo permite push desde la pantalla de inicio).
 * - denied: el usuario bloqueó las notificaciones.
 * - off / on: se puede activar / ya está activo y guardado en push_subscriptions.
 */
export type PushState = "loading" | "unsupported" | "ios-install" | "denied" | "off" | "on";

const VAPID = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY ?? "";

function b64ToBytes(b64: string) {
  const pad = "=".repeat((4 - (b64.length % 4)) % 4);
  const raw = atob((b64 + pad).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

function isIOS() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}
function isStandalone() {
  return window.matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;
}

async function save(sub: PushSubscription) {
  const j = sub.toJSON();
  if (!j.endpoint || !j.keys?.p256dh || !j.keys?.auth) throw new Error("push subscription without keys");
  const { error } = await createClient()
    .from("push_subscriptions")
    .upsert({ endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, user_agent: navigator.userAgent.slice(0, 200) }, { onConflict: "endpoint" });
  if (error) throw error;
}

export function usePushDevice(user: User | null) {
  const [state, setState] = useState<PushState>("loading");

  useEffect(() => {
    if (!user) return;
    let alive = true;
    (async () => {
      const supported = VAPID && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
      if (!supported) return alive && setState(isIOS() && !isStandalone() ? "ios-install" : "unsupported");
      if (Notification.permission === "denied") return alive && setState("denied");
      const reg = await navigator.serviceWorker.getRegistration("/");
      const sub = await reg?.pushManager.getSubscription();
      if (sub) {
        // Reafirma la fila (p. ej. si la sesión anónima cambió o se borró en otro lado).
        try { await save(sub); } catch { /* se reintenta al activar */ }
      }
      if (alive) setState(sub ? "on" : "off");
    })();
    return () => { alive = false; };
  }, [user]);

  /** Pide permiso, suscribe y guarda. Debe llamarse desde un gesto del usuario. */
  const enable = useCallback(async () => {
    const reg = await navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" });
    await navigator.serviceWorker.ready;
    const perm = await Notification.requestPermission();
    if (perm !== "granted") {
      setState(perm === "denied" ? "denied" : "off");
      return false;
    }
    const sub = (await reg.pushManager.getSubscription())
      ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64ToBytes(VAPID) }));
    await save(sub);
    setState("on");
    return true;
  }, []);

  const disable = useCallback(async () => {
    const reg = await navigator.serviceWorker.getRegistration("/");
    const sub = await reg?.pushManager.getSubscription();
    if (sub) {
      await createClient().from("push_subscriptions").delete().eq("endpoint", sub.endpoint);
      await sub.unsubscribe();
    }
    setState("off");
  }, []);

  /** Pide a send-alerts un aviso de prueba SOLO a los dispositivos del usuario actual. */
  const test = useCallback(async () => {
    const { data, error } = await createClient().functions.invoke("send-alerts", { body: { test: true } });
    if (error) throw error;
    return data as { sent?: number };
  }, []);

  return { state, enable, disable, test };
}
