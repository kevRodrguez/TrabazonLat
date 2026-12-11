"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SegmentPattern } from "@/components/patterns/SegmentPattern";
import { useT } from "@/lib/i18n/client";

/** Pie del detalle de un tramo: patrones por hora (módulo patterns) y enlace a la vista del corredor. */
export function SegmentExtra({ segmentId }: { segmentId: string }) {
  const { t } = useT();
  const base = usePathname().replace(/\/$/, "");
  return (
    <div className="mt-3 flex flex-col gap-2">
      <SegmentPattern segmentId={segmentId} />
      <Link href={`${base}/patrones`} className="label self-start rounded-full px-2 py-2 underline underline-offset-4">
        {t("patterns.link")}
      </Link>
    </div>
  );
}
