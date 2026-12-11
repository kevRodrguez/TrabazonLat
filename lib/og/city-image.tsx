import { ImageResponse } from "next/og";
import { getCorridor } from "@/lib/corridor-data";
import { getT } from "@/lib/i18n/server";
import { STATUS_COLOR, worstStatus } from "@/lib/status";
import { INK, OG_SIZE, OgBrand, OgFrame, OgMascot, StatusPill, ogFonts, timeAgo } from "./render";

/** Tarjeta 1200×630 de un corredor con datos frescos. Compartida por opengraph-image y twitter-image. */
export async function cityImage(slug: string) {
  const [{ t }, data, fonts] = await Promise.all([getT(), getCorridor(slug), ogFonts()]);
  const domain = t("share.domain");
  const segments = data?.segments ?? [];
  const worst = worstStatus(segments.map((s) => s.status));
  const empty = worst === "sin_datos";
  const name = data?.corridor.name ?? "Trabazón";
  const place = data ? [data.corridor.region?.name, data.corridor.region?.country].filter(Boolean).join(" · ") : "";
  const latest = segments.filter((s) => s.status !== "sin_datos").map((s) => s.updated_at).sort().at(-1);

  return new ImageResponse(
    (
      <OgFrame>
        <OgBrand
          domain={domain}
          right={
            <div style={{ display: "flex", alignItems: "center", background: "#C8F23C", border: `4px solid ${INK}`, borderRadius: 999, padding: "4px 20px", fontSize: 24, fontWeight: 700 }}>
              ● {t("share.live")}
            </div>
          }
        />
        <div style={{ display: "flex", flex: 1, alignItems: "center", marginTop: 8 }}>
          <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
            <div style={{ display: "flex", fontSize: 26, color: "#5A5249", textTransform: "uppercase", letterSpacing: 2 }}>{place}</div>
            <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: name.length > 18 ? 80 : 104, lineHeight: 1, marginTop: 8, letterSpacing: -2 }}>{name}</div>
            <div style={{ display: "flex", marginTop: 28 }}>
              {empty ? (
                <div style={{ display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", fontFamily: "Bricolage", fontSize: 50 }}>{t("share.emptyTitle")}</div>
                  <div style={{ display: "flex", fontSize: 26, color: "#5A5249", marginTop: 8 }}>{t("share.emptySub")}</div>
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center" }}>
                  <div style={{ display: "flex", fontSize: 26, color: "#5A5249", marginRight: 16 }}>{t("share.worst")}</div>
                  <StatusPill status={worst} label={t(`common.status.${worst}`)} size={40} />
                </div>
              )}
            </div>
          </div>
          <div style={{ display: "flex", background: "#fff", border: `6px solid ${INK}`, borderRadius: 999, padding: 18, marginBottom: 12, boxShadow: `0 10px 0 ${INK}` }}>
            <OgMascot status={worst} size={210} />
          </div>
        </div>
        <div style={{ display: "flex", marginTop: 8 }}>
          {segments.map((s, i) => (
            <div key={s.id} style={{ display: "flex", flexDirection: "column", flex: 1, marginLeft: i ? 12 : 0 }}>
              <div style={{ display: "flex", height: 28, background: STATUS_COLOR[s.status], border: `4px solid ${INK}`, borderRadius: 14 }} />
              <div style={{ display: "flex", justifyContent: "center", fontSize: 21, marginTop: 8 }}>{t(`common.status.${s.status}`)}</div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, color: "#5A5249", marginTop: 14 }}>
          <div style={{ display: "flex" }}>{latest ? t("share.updated", { when: timeAgo(latest, t) }) : ""}</div>
          <div style={{ display: "flex" }}>{domain}</div>
        </div>
      </OgFrame>
    ),
    { ...OG_SIZE, fonts },
  );
}
