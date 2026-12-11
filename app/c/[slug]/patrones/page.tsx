import Link from "next/link";
import { notFound } from "next/navigation";
import { getCorridor } from "@/lib/corridor-data";
import { createClient } from "@/lib/supabase/server";
import { getT } from "@/lib/i18n/server";
import { formatRange, normalize } from "@/lib/patterns";
import { SegmentPattern } from "@/components/patterns/SegmentPattern";

export default async function PatternsPage({ params }: PageProps<"/c/[slug]/patrones">) {
  const { slug } = await params;
  const data = await getCorridor(slug);
  if (!data) notFound();
  const { t } = await getT();
  const { corridor, segments } = data;

  const supabase = await createClient();
  const rpc = supabase.rpc.bind(supabase) as unknown as (fn: string, args: object) => PromiseLike<{ data: unknown }>;
  const { data: busiestRaw } = await rpc("corridor_busiest_hours", { p_slug: slug });
  const busiest = normalize(busiestRaw);
  const am = t("patterns.am"), pm = t("patterns.pm");

  return (
    <main className="mx-auto flex min-h-dvh max-w-[430px] flex-col gap-4 px-4 pb-10 pt-4">
      <header className="flex items-center gap-3">
        <Link href={`/c/${slug}`} className="sticker-sm press inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-white px-4" aria-label={t("patterns.back")}>
          ←
        </Link>
        <div>
          <p className="label text-ink-soft">{corridor.name}</p>
          <h1 className="display text-2xl">{t("patterns.title")}</h1>
        </div>
      </header>
      <p className="text-sm text-ink-soft">{t("patterns.intro")}</p>

      <section className="sticker rounded-3xl bg-lime p-4" aria-labelledby="busiest">
        <h2 id="busiest" className="display text-lg">{t("patterns.busiestTitle")}</h2>
        {busiest.length === 0 ? (
          <p className="mt-2 text-sm">{t("patterns.busiestEmpty")}</p>
        ) : (
          <ol className="mt-2 flex flex-col gap-2">
            {busiest.map((b, i) => (
              <li key={i} className="flex items-center justify-between rounded-2xl bg-white px-3 py-2">
                <span className="font-bold">
                  {i + 1}. {t("patterns.busiestItem", { day: t(`patterns.daysLong.${b.dow}`), range: formatRange(b.hour, b.hour + 1, am, pm) })}
                </span>
                <span className="text-xs text-ink-soft">{t("patterns.busiestMeta", { n: b.reports })}</span>
              </li>
            ))}
          </ol>
        )}
      </section>

      <h2 className="display text-xl">{t("patterns.segmentsTitle")}</h2>
      {segments.map((s) => (
        <div key={s.id} className="flex flex-col gap-2">
          <p className="label text-ink-soft">{s.name}</p>
          <SegmentPattern segmentId={s.id} />
        </div>
      ))}
    </main>
  );
}
