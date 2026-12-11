import type { Metadata } from "next";
import { getT } from "@/lib/i18n/server";
import { MyRouteView } from "@/components/my-route/MyRouteView";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("myroute.metaTitle") };
}

export default function MiRutaPage() {
  return <MyRouteView />;
}
