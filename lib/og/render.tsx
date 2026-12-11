// Helpers para tarjetas OG (Satori): fuentes, mascota SVG inline y bloques comunes.
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { SegmentStatus } from "@/lib/status";
import { STATUS_COLOR } from "@/lib/status";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";
export const INK = "#1A1613";
export const CREAM = "#F7F1E3";

export async function ogFonts() {
  const dir = join(process.cwd(), "lib/og/fonts");
  const [display, sans] = await Promise.all([readFile(join(dir, "Bricolage-800.ttf")), readFile(join(dir, "Inter-700.ttf"))]);
  return [
    { name: "Bricolage", data: display, weight: 800 as const, style: "normal" as const },
    { name: "Inter", data: sans, weight: 700 as const, style: "normal" as const },
  ];
}

const s = { stroke: INK, strokeWidth: 4.5, fill: "none", strokeLinecap: "round" as const };

/** Mascot.tsx en SVG inline compatible con Satori (sin className, sin role). */
export function OgMascot({ status, size }: { status: SegmentStatus; size: number }) {
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} xmlns="http://www.w3.org/2000/svg">
      {status === "fluido" && (
        <>
          <circle cx="50" cy="52" r="44" fill="#2BC46B" stroke={INK} strokeWidth="3.5" />
          <circle cx="27" cy="60" r="5" fill="#FF8FB1" opacity="0.7" />
          <circle cx="73" cy="60" r="5" fill="#FF8FB1" opacity="0.7" />
          <path d="M29 47q7 -8 14 0" {...s} />
          <path d="M57 47q7 -8 14 0" {...s} />
          <path d="M36 62q14 15 28 0" {...s} />
        </>
      )}
      {status === "lento" && (
        <>
          <path d="M12 42 Q12 18 31 22 Q50 6 69 22 Q88 18 88 42 L88 76 Q88 93 71 93 L29 93 Q12 93 12 76 Z" fill="#FFC53D" stroke={INK} strokeWidth="3.5" />
          <path d="M28 52q8 6 16 0" {...s} />
          <path d="M56 52q8 6 16 0" {...s} />
          <path d="M40 72h20" {...s} />
          <path d="M82 30q4 8 0 12q-4 -4 0 -12z" fill="#3D8BFF" />
        </>
      )}
      {status === "detenido" && (
        <>
          <rect x="9" y="11" width="82" height="82" rx="20" fill="#FF6B2C" stroke={INK} strokeWidth="3.5" />
          <path d="M26 38l17 7" {...s} />
          <path d="M74 38l-17 7" {...s} />
          <circle cx="36" cy="54" r="5" fill={INK} />
          <circle cx="64" cy="54" r="5" fill={INK} />
          <path d="M38 76q12 -8 24 0" {...s} />
        </>
      )}
      {status === "cerrado" && (
        <>
          <polygon points="34,6 66,6 94,34 94,66 66,94 34,94 6,66 6,34" fill="#FF3B4E" stroke={INK} strokeWidth="3.5" strokeLinejoin="round" />
          <circle cx="35" cy="44" r="11" fill="#FFFFFF" />
          <circle cx="65" cy="44" r="11" fill="#FFFFFF" />
          <circle cx="37" cy="46" r="5" fill={INK} />
          <circle cx="63" cy="46" r="5" fill={INK} />
          <ellipse cx="50" cy="72" rx="8" ry="10" fill={INK} />
        </>
      )}
      {status === "sin_datos" && (
        <>
          <path d="M22 82 Q6 82 8 64 Q10 48 28 50 Q30 28 51 28 Q70 28 74 46 Q93 44 93 64 Q93 82 75 82 Z" fill="#CFC8BA" stroke={INK} strokeWidth="3.5" />
          <path d="M32 62h12" {...s} />
          <path d="M57 62h12" {...s} />
          <path d="M44 72q6 3 12 0" {...s} strokeWidth={4} />
          <path d="M78 14h10l-10 12h10" {...s} strokeWidth={3.5} strokeLinejoin="round" />
        </>
      )}
    </svg>
  );
}

/** Marco común: crema, borde tinta, sombra dura. */
export function OgFrame({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: "#6B3DF5", padding: 36, fontFamily: "Inter" }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", background: CREAM, border: `6px solid ${INK}`, borderRadius: 40, boxShadow: `0 10px 0 ${INK}`, padding: "36px 48px", color: INK }}>{children}</div>
    </div>
  );
}

export function OgBrand({ domain, right }: { domain: string; right?: React.ReactNode }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "center", fontFamily: "Bricolage", fontSize: 34, letterSpacing: -0.5 }}>
        <div style={{ display: "flex", width: 18, height: 18, borderRadius: 9, background: "#C8F23C", border: `3px solid ${INK}`, marginRight: 12 }} />
        {domain}
      </div>
      {right}
    </div>
  );
}

export function StatusPill({ status, label, size = 26 }: { status: SegmentStatus; label: string; size?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", background: STATUS_COLOR[status], color: status === "cerrado" ? "#fff" : INK, border: `4px solid ${INK}`, borderRadius: 999, padding: "6px 22px", fontSize: size, fontWeight: 700, boxShadow: `0 4px 0 ${INK}` }}>
      {label}
    </div>
  );
}

export function timeAgo(iso: string, t: (k: string, v?: Record<string, string | number>) => string): string {
  const min = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 60000));
  if (min < 1) return t("common.justNow");
  if (min < 120) return t("common.minutesAgo", { n: min });
  const h = Math.floor(min / 60);
  return h < 48 ? t("share.hoursAgo", { n: h }) : t("share.daysAgo", { n: Math.floor(h / 24) });
}
