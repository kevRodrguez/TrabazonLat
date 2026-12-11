"use client";
import Link from "next/link";
import { useMemo, type ReactNode } from "react";
import { useT } from "@/lib/i18n/client";
import { Mascot } from "@/components/Mascot";
import { STATUS_SOFT, minutesSince } from "@/components/dashboard/ui";
import type { SegmentView } from "@/lib/corridor";
import { STATUS_COLOR, STATUS_RANK } from "@/lib/status";

export type RouteItem = SegmentView & { corridorName?: string; corridorSlug?: string };

/** Peor primero; empate: el cambio más reciente arriba. */
export function sortWorstFirst<T extends SegmentView>(items: T[]): T[] {
  return [...items].sort((a, b) => STATUS_RANK[b.status] - STATUS_RANK[a.status] || b.updated_at.localeCompare(a.updated_at));
}

const BAD = new Set(["lento", "detenido", "cerrado"]);

/** "Tu ruta: lenta en Subida a Los Chorros" */
export function useRouteSummary(items: SegmentView[]) {
  const { t } = useT();
  return useMemo(() => {
    const bad = sortWorstFirst(items.filter((s) => BAD.has(s.status)));
    if (bad.length) {
      const text = t("myroute.summaryBad", { status: t(`myroute.state.${bad[0].status}`), segment: bad[0].name });
      return bad.length > 1 ? t("myroute.summaryMore", { text, n: bad.length - 1 }) : text;
    }
    return items.some((s) => s.status === "fluido") ? t("myroute.summaryAllClear") : t("myroute.summaryNoData");
  }, [items, t]);
}

type Props = {
  items: RouteItem[];
  now: number;
  /** Muestra el nombre del corredor bajo cada tramo (vista /mi-ruta). */
  showCorridor?: boolean;
  /** Al tocar un tramo (tablero: acercar en el mapa). Si no, enlaza a /c/[slug]. */
  onSelect?: (segmentId: string) => void;
  /** Modo edición: botón para quitar cada tramo. */
  onRemove?: (segmentId: string) => void;
  /** Pie de la tarjeta (enlace "Ver mi ruta", nota de guardado local…). */
  footer?: ReactNode;
  /** Acción en la cabecera (p. ej. Editar). */
  action?: ReactNode;
  pulsing?: Set<string>;
};

/** Estado en vivo de los tramos favoritos: resumen en una frase + lista, el peor arriba. */
export function MyRouteCard({ items, now, showCorridor, onSelect, onRemove, footer, action, pulsing }: Props) {
  const { t } = useT();
  const sorted = useMemo(() => sortWorstFirst(items), [items]);
  const summary = useRouteSummary(items);
  const worst = sorted[0]?.status ?? "sin_datos";

  function ago(s: SegmentView) {
    if (s.status === "sin_datos" || new Date(s.updated_at).getTime() <= 0) return t("common.statusHint.sin_datos");
    const m = minutesSince(s.updated_at, now);
    return m < 1 ? t("common.justNow") : t("common.minutesAgo", { n: m });
  }

  return (
    <section aria-labelledby="myroute-title" className="sticker overflow-hidden rounded-[22px] bg-white">
      <header className="flex items-center gap-3 border-b-[2.5px] border-ink px-3 py-2.5" style={{ background: STATUS_COLOR[worst] }}>
        <Mascot status={worst} size={40} title={t(`common.status.${worst}`)} />
        <div className="flex min-w-0 flex-1 flex-col">
          <h2 id="myroute-title" className="label flex items-center gap-1">
            <span aria-hidden>⭐</span>
            {t("myroute.title")}
          </h2>
          <p className="display text-[18px] leading-[1.15]" aria-live="polite">{summary}</p>
        </div>
        {action}
      </header>

      <ul className="flex flex-col divide-y-2 divide-line">
        {sorted.map((s) => {
          const body = (
            <>
              <span className="flex size-11 flex-none items-center justify-center rounded-2xl" style={{ background: STATUS_SOFT[s.status] }}>
                <Mascot status={s.status} size={36} title={t(`common.status.${s.status}`)} />
              </span>
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-[15px] font-bold">{s.name}</span>
                <span className="truncate text-[12px] text-ink-soft">
                  {showCorridor && s.corridorName ? `${s.corridorName} · ${ago(s)}` : ago(s)}
                </span>
              </span>
              <span className="flex-none rounded-full border-2 border-ink px-2.5 py-1 text-[12px] font-extrabold" style={{ background: STATUS_COLOR[s.status] }}>
                {t(`common.status.${s.status}`)}
              </span>
            </>
          );
          const rowCls = `flex min-h-14 min-w-0 flex-1 items-center gap-3 px-3 py-2 text-left ${pulsing?.has(s.id) ? "animate-pulse bg-lime/40" : ""}`;
          return (
            <li key={s.id} className="flex items-center">
              {onRemove ? (
                <div className={rowCls}>{body}</div>
              ) : onSelect ? (
                <button type="button" onClick={() => onSelect(s.id)} className={rowCls}>{body}</button>
              ) : s.corridorSlug ? (
                <Link href={`/c/${s.corridorSlug}`} className={rowCls}>{body}</Link>
              ) : (
                <div className={rowCls}>{body}</div>
              )}
              {onRemove && (
                <button
                  type="button"
                  onClick={() => onRemove(s.id)}
                  aria-label={t("myroute.remove", { segment: s.name })}
                  className="press mr-3 flex size-11 flex-none items-center justify-center rounded-full border-[2.5px] border-ink bg-cream text-lg font-extrabold"
                >
                  ✕
                </button>
              )}
            </li>
          );
        })}
      </ul>

      {footer && <div className="border-t-2 border-line px-3 py-2.5">{footer}</div>}
    </section>
  );
}
