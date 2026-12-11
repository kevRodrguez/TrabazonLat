"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useT } from "@/lib/i18n/client";
import { Mascot } from "@/components/Mascot";
import { LanguageToggle } from "@/components/LanguageToggle";
import { useMyRoute } from "@/hooks/useMyRoute";
import type { SegmentView } from "@/lib/corridor";
import { MyRouteCard, type RouteItem } from "./MyRouteCard";

type StateRow = Pick<SegmentView, "status" | "confidence" | "top_type" | "report_count" | "updated_at"> & { segment_id: string };

/** /mi-ruta: favoritos de todos los corredores, agrupados por corredor, en vivo. */
export function MyRouteView() {
  const { t } = useT();
  const route = useMyRoute();
  const [items, setItems] = useState<RouteItem[] | null>(null);
  const [live, setLive] = useState(false);
  const [editing, setEditing] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const idsKey = route.ids.join(",");

  useEffect(() => {
    const i = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(i);
  }, []);

  // Carga de nombres + estado actual de los favoritos.
  useEffect(() => {
    if (!route.ready) return;
    if (!idsKey) {
      setItems([]);
      return;
    }
    let active = true;
    createClient()
      .from("segments")
      .select("id, position, name, landmark, corridors!inner(slug, name, is_active), segment_state(status, confidence, top_type, report_count, updated_at)")
      .in("id", idsKey.split(","))
      .eq("corridors.is_active", true)
      .then(({ data }) => {
        if (!active) return;
        setItems(
          (data ?? []).map((s) => {
            const st = (Array.isArray(s.segment_state) ? s.segment_state[0] : s.segment_state) as Partial<SegmentView> | null;
            const c = (Array.isArray(s.corridors) ? s.corridors[0] : s.corridors) as { slug: string; name: string };
            return {
              id: s.id,
              position: s.position,
              name: s.name,
              landmark: s.landmark,
              status: st?.status ?? "sin_datos",
              confidence: st?.confidence ?? "reportado",
              top_type: st?.top_type ?? null,
              report_count: st?.report_count ?? 0,
              updated_at: st?.updated_at ?? new Date(0).toISOString(),
              corridorName: c?.name,
              corridorSlug: c?.slug,
            };
          }),
        );
      });
    return () => {
      active = false;
    };
  }, [route.ready, idsKey]);

  const applyRow = useCallback((row: StateRow) => {
    setItems((prev) =>
      prev?.map((s) =>
        s.id === row.segment_id
          ? { ...s, status: row.status, confidence: row.confidence, top_type: row.top_type, report_count: row.report_count, updated_at: row.updated_at }
          : s,
      ) ?? prev,
    );
  }, []);

  // Realtime sobre segment_state de mis tramos (+ polling de respaldo si no conecta).
  useEffect(() => {
    if (!idsKey) return;
    const supabase = createClient();
    const channel = supabase
      .channel(`myroute-${idsKey.length}-${idsKey.slice(0, 36)}`)
      .on("postgres_changes", { event: "*", schema: "public", table: "segment_state", filter: `segment_id=in.(${idsKey})` }, (payload) => {
        if (payload.new && "segment_id" in payload.new) applyRow(payload.new as StateRow);
      })
      .subscribe((status) => setLive(status === "SUBSCRIBED"));
    return () => {
      supabase.removeChannel(channel);
    };
  }, [idsKey, applyRow]);

  useEffect(() => {
    if (live || !idsKey) return;
    const i = setInterval(async () => {
      const { data } = await createClient()
        .from("segment_state")
        .select("segment_id, status, confidence, top_type, report_count, updated_at")
        .in("segment_id", idsKey.split(","));
      (data ?? []).forEach((r) => applyRow(r as StateRow));
    }, 5000);
    return () => clearInterval(i);
  }, [live, idsKey, applyRow]);

  // Solo lo que sigue en favoritos (al quitar en modo edición desaparece al instante).
  const visible = useMemo(() => (items ?? []).filter((s) => route.ids.includes(s.id)), [items, route.ids]);
  const groups = useMemo(() => {
    const m = new Map<string, RouteItem[]>();
    visible.forEach((s) => m.set(s.corridorSlug ?? "", [...(m.get(s.corridorSlug ?? "") ?? []), s]));
    return [...m.values()];
  }, [visible]);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-[480px] flex-col gap-4 px-4 pt-4 pb-12">
      <header className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-col gap-1">
          <div className="label flex items-center gap-1.5" aria-live="polite">
            <span className={`inline-block size-[9px] rounded-full ${live ? "bg-fluido" : "bg-sin-datos"}`} />
            {live ? t("dashboard.live") : t("dashboard.reconnecting")}
          </div>
          <h1 className="display flex items-center gap-2 text-[28px] leading-none">
            <span aria-hidden>⭐</span>
            {t("myroute.title")}
          </h1>
        </div>
        <LanguageToggle />
      </header>

      {!route.ready || (items === null && idsKey) ? (
        <div className="flex flex-col items-center gap-3 py-16" role="status">
          <Mascot status="sin_datos" size={64} className="animate-bob" />
          <p className="text-ink-soft">{t("myroute.loading")}</p>
        </div>
      ) : visible.length === 0 ? (
        <section className="sticker flex flex-col items-center gap-3 rounded-[24px] bg-white p-6 text-center">
          <Mascot status="sin_datos" size={72} />
          <h2 className="display text-2xl">{t("myroute.emptyTitle")}</h2>
          <p className="text-ink-soft">{t("myroute.emptyText")}</p>
          <Link href="/ciudades" className="sticker press flex min-h-12 items-center rounded-full bg-purple px-5 font-bold text-white">
            {t("myroute.emptyCta")}
          </Link>
        </section>
      ) : (
        <>
          <MyRouteCard
            items={visible}
            now={now}
            showCorridor={groups.length > 1}
            onRemove={editing ? route.toggle : undefined}
            action={
              <button
                type="button"
                onClick={() => setEditing((e) => !e)}
                className="press min-h-11 flex-none rounded-full border-[2.5px] border-ink bg-white px-3.5 text-[13px] font-extrabold"
              >
                {editing ? t("myroute.done") : t("myroute.edit")}
              </button>
            }
          />
          {!editing && groups.length > 0 && (
            <nav className="flex flex-wrap gap-2">
              {groups.map((g) => (
                <Link
                  key={g[0].corridorSlug}
                  href={`/c/${g[0].corridorSlug}`}
                  className="sticker-sm press flex min-h-11 items-center gap-1.5 rounded-full bg-white px-4 text-[14px] font-bold"
                >
                  {g[0].corridorName} <span aria-hidden>→</span>
                </Link>
              ))}
            </nav>
          )}
        </>
      )}

      {route.ready && !route.synced && visible.length > 0 && (
        <p className="text-center text-[13px] text-ink-soft">
          {t("myroute.localNote")}{" "}
          <Link href="/entrar?next=/mi-ruta" className="font-bold text-ink underline">
            {t("myroute.login")}
          </Link>
        </p>
      )}
    </main>
  );
}
