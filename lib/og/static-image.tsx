import { ImageResponse } from "next/og";
import { getT } from "@/lib/i18n/server";
import { STATUSES } from "@/lib/status";
import { INK, OG_SIZE, OgBrand, OgFrame, OgMascot, ogFonts } from "./render";

/** Tarjeta genérica de marca: título + subtítulo + los 5 personajes. */
export async function staticImage(title: string, subtitle: string, withLabels = false) {
  const [{ t }, fonts] = await Promise.all([getT(), ogFonts()]);
  return new ImageResponse(
    (
      <OgFrame>
        <OgBrand domain={t("share.domain")} />
        <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
          <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: 84, lineHeight: 1.02, letterSpacing: -2 }}>{title}</div>
          <div style={{ display: "flex", fontSize: 30, color: "#5A5249", marginTop: 18 }}>{subtitle}</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          {STATUSES.map((s) => (
            <div key={s} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
              <div style={{ display: "flex", background: "#fff", border: `5px solid ${INK}`, borderRadius: 999, padding: 14, boxShadow: `0 6px 0 ${INK}` }}>
                <OgMascot status={s} size={100} />
              </div>
              {withLabels && <div style={{ display: "flex", fontSize: 22, marginTop: 14 }}>{t(`common.status.${s}`)}</div>}
            </div>
          ))}
        </div>
      </OgFrame>
    ),
    { ...OG_SIZE, fonts },
  );
}
