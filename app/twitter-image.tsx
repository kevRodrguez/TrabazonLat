import { getT } from "@/lib/i18n/server";
import { staticImage } from "@/lib/og/static-image";

export const alt = "Trabazón";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-dynamic";

export default async function Image() {
  const { t } = await getT();
  return staticImage(t("share.landingTitle"), t("share.landingSub"), true);
}
