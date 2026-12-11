"use client";
import { useState } from "react";
import { Mascot } from "@/components/Mascot";
import { useT } from "@/lib/i18n/client";
import type { usePushDevice } from "./usePushDevice";

/** Tarjeta "Avisos en este celular": activar / desactivar / probar, con ayuda para iPhone. */
export function PushCard({ push }: { push: ReturnType<typeof usePushDevice> }) {
  const { t } = useT();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const { state } = push;

  async function run(fn: () => Promise<unknown>, okText?: string) {
    setBusy(true);
    setMsg(null);
    try {
      await fn();
      if (okText) setMsg({ ok: true, text: okText });
    } catch (e) {
      console.warn("[trabazon] push", e);
      setMsg({ ok: false, text: t("alerts.push.error") });
    } finally {
      setBusy(false);
    }
  }

  const on = state === "on";
  return (
    <section className="sticker rounded-3xl bg-white p-4" aria-live="polite">
      <div className="flex items-center gap-3">
        <Mascot status={on ? "fluido" : "sin_datos"} size={52} title={on ? t("alerts.push.on") : t("alerts.push.title")} />
        <div className="min-w-0">
          <h2 className="text-lg font-bold">{t("alerts.push.title")}</h2>
          <p className="text-sm text-ink-soft">{on ? t("alerts.push.on") : t("alerts.push.intro")}</p>
        </div>
      </div>

      {state === "ios-install" && <p className="mt-3 rounded-2xl bg-cream p-3 text-sm">{t("alerts.push.iosHelp")}</p>}
      {state === "unsupported" && <p className="mt-3 text-sm text-ink-soft">{t("alerts.push.unsupported")}</p>}
      {state === "denied" && <p className="mt-3 text-sm text-cerrado">{t("alerts.push.denied")}</p>}

      {state === "off" && (
        <button type="button" disabled={busy} onClick={() => run(push.enable, t("alerts.push.enabled"))}
          className="sticker press mt-3 h-14 w-full rounded-full bg-lime text-base font-bold disabled:opacity-60">
          {busy ? t("alerts.push.enabling") : t("alerts.push.enable")}
        </button>
      )}
      {on && (
        <div className="mt-3 flex gap-2">
          <button type="button" disabled={busy} onClick={() => run(push.test, t("alerts.push.testSent"))}
            className="sticker-sm min-h-11 flex-1 rounded-full bg-lime text-sm font-semibold disabled:opacity-60">{t("alerts.push.test")}</button>
          <button type="button" disabled={busy} onClick={() => run(push.disable)}
            className="sticker-sm min-h-11 flex-1 rounded-full bg-white text-sm font-semibold disabled:opacity-60">{t("alerts.push.disable")}</button>
        </div>
      )}
      {msg && <p role="status" className={`mt-2 text-center text-sm font-semibold ${msg.ok ? "text-ink" : "text-cerrado"}`}>{msg.text}</p>}
    </section>
  );
}
