import type { Metadata } from "next";
import { VotesBoard, type VoteCorridor } from "@/components/votes/VotesBoard";
import { getT } from "@/lib/i18n/server";
import { createClient } from "@/lib/supabase/server";

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT();
  return { title: t("votes.metaTitle"), description: t("votes.metaDescription") };
}

export default async function VotarPage() {
  const supabase = await createClient();
  const { data } = await supabase
    .from("corridors")
    .select("id, name, regions(name, country)")
    .eq("is_active", true)
    .order("name");
  const corridors: VoteCorridor[] = (data ?? []).map((c) => {
    const region = c.regions as unknown as { name: string; country: string } | null;
    return { id: c.id, name: c.name, city: region?.name ?? "", country: region?.country ?? "" };
  });
  return (
    <main className="mx-auto min-h-dvh w-full max-w-[480px] px-4 pb-12 pt-4">
      <VotesBoard corridors={corridors} />
    </main>
  );
}
