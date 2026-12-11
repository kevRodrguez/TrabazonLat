// Lógica pura del patrón horario (sin UI). dow: 0 = domingo … 6 = sábado, hora local de la región.
export type PatternRow = { dow: number; hour: number; reports: number; users: number; avg_severity: number };

/** Mínimo de reportes (últimas 8 semanas) antes de afirmar un patrón. */
export const MIN_REPORTS = 6;
/** Mínimo de reportes en la franja pico para nombrarla. */
export const MIN_PEAK = 3;
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0] as const;
export const BIN_HOURS = 3;
export const BINS = 24 / BIN_HOURS;

export function normalize(rows: unknown): PatternRow[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((r) => ({
    dow: Number(r.dow), hour: Number(r.hour), reports: Number(r.reports), users: Number(r.users), avg_severity: Number(r.avg_severity),
  }));
}

export function totalReports(rows: PatternRow[]) {
  return rows.reduce((a, r) => a + r.reports, 0);
}

export type Cell = { reports: number; severity: number };

/** Matriz 7×8 (franjas de 3 h) indexada por dow. */
export function binned(rows: PatternRow[]): Cell[][] {
  const acc = Array.from({ length: 7 }, () => Array.from({ length: BINS }, () => ({ reports: 0, sev: 0 })));
  for (const r of rows) {
    const c = acc[r.dow][Math.floor(r.hour / BIN_HOURS)];
    c.reports += r.reports;
    c.sev += r.avg_severity * r.reports;
  }
  return acc.map((row) => row.map((c) => ({ reports: c.reports, severity: c.reports ? c.sev / c.reports : 0 })));
}

/** Severidad media → clave de estado (lento 2, detenido 3, cerrado 4). */
export function severityStatus(sev: number): "lento" | "detenido" | "cerrado" {
  return sev >= 3.5 ? "cerrado" : sev >= 2.5 ? "detenido" : "lento";
}

export type Peak = { dow: number; from: number; to: number; reports: number };

/** Día con más reportes y ventana horaria contigua alrededor de su hora pico. Null si no hay datos suficientes. */
export function findPeak(rows: PatternRow[]): Peak | null {
  if (totalReports(rows) < MIN_REPORTS) return null;
  const perDow = new Map<number, number>();
  for (const r of rows) perDow.set(r.dow, (perDow.get(r.dow) ?? 0) + r.reports);
  const [dow] = [...perDow.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0];
  const hours = new Array<number>(24).fill(0);
  for (const r of rows) if (r.dow === dow) hours[r.hour] += r.reports;
  const max = Math.max(...hours);
  if (max < MIN_PEAK) return null;
  const peak = hours.indexOf(max);
  const thr = Math.max(2, max / 2);
  let from = peak, to = peak;
  while (from > 0 && hours[from - 1] >= thr) from--;
  while (to < 23 && hours[to + 1] >= thr) to++;
  let reports = 0;
  for (let h = from; h <= to; h++) reports += hours[h];
  return { dow, from, to: to + 1, reports };
}

/** "6–8 a. m." · "11 a. m.–1 p. m." (to es exclusivo, 0–24). */
export function formatRange(from: number, to: number, am: string, pm: string): string {
  const suf = (h: number) => (h % 24 < 12 ? am : pm);
  const n = (h: number) => (h % 12 === 0 ? 12 : h % 12);
  return suf(from) === suf(to)
    ? `${n(from)}–${n(to)} ${suf(from)}`
    : `${n(from)} ${suf(from)}–${n(to)} ${suf(to)}`;
}
