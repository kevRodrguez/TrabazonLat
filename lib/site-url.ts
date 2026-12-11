/**
 * NEXT_PUBLIC_SITE_URL admite varias URLs separadas por coma. La PRIMERA es la
 * canónica (metadata, enlaces compartidos); las demás son alias válidos del mismo sitio.
 * Ej.: "https://trabazon.lat,https://trabazon-lat.vercel.app"
 */
export const SITE_URLS: string[] = (process.env.NEXT_PUBLIC_SITE_URL ?? "")
  .split(",")
  .map((u) => u.trim().replace(/\/+$/, ""))
  .filter((u) => /^https?:\/\//.test(u));

export const CANONICAL_SITE_URL: string = SITE_URLS[0] ?? "https://trabazon.lat";
