import type { MetadataRoute } from "next";
import { getMessages, translate } from "@/lib/i18n/dictionaries";

// Manifest estático (sin cookies): nombre de marca en ambos idiomas, descripción en español (idioma por defecto).
export default function manifest(): MetadataRoute.Manifest {
  const es = getMessages("es");
  const en = getMessages("en");
  const name = `${translate(es, "common.appName")} · ${translate(en, "common.appName")}`;
  return {
    id: "/",
    name,
    short_name: translate(es, "common.appName"),
    description: translate(es, "common.tagline"),
    lang: "es",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F7F1E3",
    theme_color: "#F7F1E3",
    categories: ["navigation", "travel", "utilities"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-192.png", sizes: "192x192", type: "image/png", purpose: "maskable" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
