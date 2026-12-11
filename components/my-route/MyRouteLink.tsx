"use client";
import Link from "next/link";
import { useT } from "@/lib/i18n/client";
import { useMyRoute } from "@/hooks/useMyRoute";

/** Acceso "⭐ Ver mi ruta" para la portada: no pinta nada si no hay ruta guardada (no redirige). */
export function MyRouteLink({ className = "" }: { className?: string }) {
  const { t } = useT();
  const { ready, ids } = useMyRoute();
  if (!ready || ids.length === 0) return null;
  return (
    <Link
      href="/mi-ruta"
      className={`sticker press inline-flex min-h-12 items-center gap-2 self-start rounded-full bg-lime px-5 text-[16px] font-extrabold no-underline ${className}`}
    >
      <span aria-hidden>⭐</span>
      {t("myroute.seeAll")}
      <span aria-hidden>→</span>
    </Link>
  );
}
