"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useT } from "@/lib/i18n/client";
import { STATUS_BG } from "@/lib/status";
import {
  BIN_HOURS, BINS, MIN_REPORTS, WEEK_ORDER, binned, findPeak, formatRange, normalize, severityStatus, totalReports, type PatternRow,
} from "@/lib/patterns";

type Props = { segmentId: string; weeks?: number };

/** Mapa de calor 7 días × franjas de 3 h + frase del patrón. Se carga solo con el id del tramo. */
export function SegmentPattern({ segmentId, weeks = 8 }: Props) {
  const { t } = useT();
  const [rows, setRows] = useState<PatternRow[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    // Las funciones nuevas aún no están en database.types.ts: se tipa a mano.
    const sb = createClient();
    const rpc = sb.rpc.bind(sb) as unknown as (fn: string, args: object) => PromiseLike<{ data: unknown; error: unknown }>;
    rpc("segment_hourly_pattern", { p_segment_id: segmentId, p_weeks: weeks }).then(({ data, error }) => {
      if (!alive) return;
      if (error) setFailed(true);
      else setRows(normalize(data));
    });
    return () => { alive = false; };
  }, [segmentId, weeks]);

  const am = t("patterns.am"), pm = t("patterns.pm");
  const total = rows ? totalReports(rows) : 0;
  const peak = rows ? findPeak(rows) : null;
  const cells = rows ? binned(rows) : null;
  const maxCell = cells ? Math.max(1, ...cells.flat().map((c) => c.reports)) : 1;

  return (
    <section className="sticker rounded-3xl bg-white p-4" aria-label={t("patterns.sectionTitle")}>
      <h3 className="display text-lg">{t("patterns.sectionTitle")}</h3>

      {failed && <p className="mt-2 text-sm text-ink-soft">{t("patterns.error")}</p>}
      {!rows && !failed && <p className="mt-2 text-sm text-ink-soft">{t("patterns.loading")}</p>}

      {rows && total < MIN_REPORTS && (
        <div className="mt-2 rounded-2xl border-2 border-dashed border-line p-3">
          <p className="font-bold">{t("patterns.emptyTitle")}</p>
          <p className="mt-1 text-sm text-ink-soft">
            {total > 0 ? t("patterns.empty", { n: total, min: MIN_REPORTS }) : t("patterns.emptyNone", { min: MIN_REPORTS })}
          </p>
        </div>
      )}

      {rows && total >= MIN_REPORTS && cells && (
        <>
          <p className="mt-2 text-base font-bold" aria-live="polite">
            {peak
              ? t("patterns.sentence", { day: t(`patterns.daysOn.${peak.dow}`), range: formatRange(peak.from, peak.to, am, pm) })
              : t("patterns.lowData")}
          </p>
          <p className="text-xs text-ink-soft">{t("patterns.sentenceNote", { n: total })}</p>

          <table className="mt-3 w-full table-fixed border-separate text-center" style={{ borderSpacing: 3 }} aria-label={t("patterns.tableLabel")}>
            <thead>
              <tr>
                <td />
                {Array.from({ length: BINS }, (_, b) => (
                  <th key={b} scope="col" className="text-[10px] font-semibold text-ink-soft">
                    {(b * BIN_HOURS) % 12 === 0 ? 12 : (b * BIN_HOURS) % 12}
                    <span className="sr-only">{b * BIN_HOURS < 12 ? am : pm}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {WEEK_ORDER.map((d) => (
                <tr key={d}>
                  <th scope="row" className="w-6 text-[11px] font-bold">
                    <span aria-hidden>{t(`patterns.daysShort.${d}`)}</span>
                    <span className="sr-only">{t(`patterns.daysLong.${d}`)}</span>
                  </th>
                  {cells[d].map((c, b) => {
                    const range = formatRange(b * BIN_HOURS, (b + 1) * BIN_HOURS, am, pm);
                    const st = severityStatus(c.severity);
                    const label = c.reports
                      ? t("patterns.cellLabel", { day: t(`patterns.daysLong.${d}`), range, n: c.reports, status: t(`common.status.${st}`) })
                      : t("patterns.cellEmpty", { day: t(`patterns.daysLong.${d}`), range });
                    return (
                      <td
                        key={b}
                        title={label}
                        aria-label={label}
                        className={`h-7 rounded-md text-[10px] font-bold ${c.reports ? STATUS_BG[st] : "bg-line"}`}
                        style={c.reports ? { opacity: 0.45 + 0.55 * (c.reports / maxCell) } : undefined}
                      >
                        {c.reports || ""}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-2 flex items-center gap-2 text-[10px] text-ink-soft">
            <span>{t("patterns.legendLow")}</span>
            {(["lento", "detenido", "cerrado"] as const).map((s) => (
              <span key={s} className={`inline-flex h-3 w-6 rounded ${STATUS_BG[s]}`} title={t(`common.status.${s}`)} />
            ))}
            <span>{t("patterns.legendHigh")}</span>
          </div>
        </>
      )}
    </section>
  );
}
