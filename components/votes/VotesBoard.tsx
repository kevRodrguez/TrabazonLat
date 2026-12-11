"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { LanguageToggle } from "@/components/LanguageToggle";
import { Mascot } from "@/components/Mascot";
import { useAnonSession } from "@/hooks/useAnonSession";
import type { Database, RoadRequestKind, RoadRequestStatus } from "@/lib/database.types";
import { useT } from "@/lib/i18n/client";
import { createClient } from "@/lib/supabase/client";

export type VoteCorridor = { id: string; name: string; city: string; country: string };
type Request = Database["public"]["Views"]["road_requests_ranked"]["Row"];

const STATUSES: RoadRequestStatus[] = ["abierta", "en_evaluacion", "planificada", "implementada", "descartada"];
const KINDS: RoadRequestKind[] = ["ciudad", "carretera", "tramo"];
const STATUS_CHIP: Record<RoadRequestStatus, { bg: string; fg: string }> = {
  abierta: { bg: "#FFFFFF", fg: "#1A1613" },
  en_evaluacion: { bg: "#FFC53D", fg: "#1A1613" },
  planificada: { bg: "#3D8BFF", fg: "#1A1613" },
  implementada: { bg: "#2BC46B", fg: "#1A1613" },
  descartada: { bg: "#CFC8BA", fg: "#1A1613" },
};
const MAX_DESC = 280;
const label = "text-[13px] font-semibold uppercase tracking-wide text-ink-soft";
const input = "h-14 w-full rounded-[18px] border-[2.5px] border-ink bg-white px-4 text-base";

const sortRequests = (list: Request[]) =>
  [...list].sort((a, b) => b.vote_count - a.vote_count || a.created_at.localeCompare(b.created_at));

export function VotesBoard({ corridors }: { corridors: VoteCorridor[] }) {
  const { t } = useT();
  const { user, ready } = useAnonSession();
  const [requests, setRequests] = useState<Request[] | null>(null);
  const [filter, setFilter] = useState<RoadRequestStatus | "all">("all");
  const [pending, setPending] = useState<Set<string>>(new Set());
  const [voteError, setVoteError] = useState<string | null>(null);

  const fetchList = useCallback(
    () =>
      createClient().from("road_requests_ranked").select("*").then(({ data, error }) => {
        setRequests((prev) => (error ? prev ?? [] : sortRequests(data ?? [])));
      }),
    [],
  );
  const load = useCallback(async () => { await fetchList(); }, [fetchList]);

  // Carga cuando la sesión (anónima o no) está lista, para saber qué votaste.
  const userId = user?.id;
  useEffect(() => {
    if (ready) fetchList();
  }, [ready, userId, fetchList]);

  const visible = useMemo(
    () => (requests ?? []).filter((r) => filter === "all" || r.status === filter),
    [requests, filter],
  );
  const counts = useMemo(() => {
    const m = new Map<string, number>();
    for (const r of requests ?? []) m.set(r.status, (m.get(r.status) ?? 0) + 1);
    return m;
  }, [requests]);

  async function toggleVote(r: Request) {
    if (!user || pending.has(r.id)) return;
    setVoteError(null);
    const voting = !r.voted_by_me;
    const patch = (voted: boolean, delta: number) =>
      setRequests((list) => (list ?? []).map((x) => (x.id === r.id ? { ...x, voted_by_me: voted, vote_count: Math.max(0, x.vote_count + delta) } : x)));
    patch(voting, voting ? 1 : -1); // optimista
    setPending((s) => new Set(s).add(r.id));
    const supabase = createClient();
    const { error } = voting
      ? await supabase.from("road_request_votes").insert({ request_id: r.id, user_id: user.id })
      : await supabase.from("road_request_votes").delete().eq("request_id", r.id).eq("user_id", user.id);
    // 23505: ya habías votado (otra pestaña) → el estado optimista es correcto.
    if (error && error.code !== "23505") {
      patch(!voting, voting ? -1 : 1);
      setVoteError(t("votes.voteError"));
    }
    setPending((s) => {
      const n = new Set(s);
      n.delete(r.id);
      return n;
    });
  }

  const formRef = useRef<HTMLDivElement>(null);
  const titleOf = (r: Request) => r.road_name ?? r.city;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <Link href="/ciudades" className="flex min-h-11 items-center gap-2 text-sm font-semibold">
          <span className="sticker-sm flex size-11 items-center justify-center rounded-2xl bg-white" aria-hidden>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1A1613" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
          </span>
          {t("votes.back")}
        </Link>
        <LanguageToggle />
      </div>

      <header className="sticker-lg flex items-center gap-3 rounded-[28px] bg-lime px-[18px] py-4">
        <Mascot status="fluido" size={72} title={t("common.status.fluido")} />
        <div>
          <h1 className="display text-[32px]">{t("votes.title")}</h1>
          <p className="mt-1 text-sm">{t("votes.intro")}</p>
        </div>
      </header>

      <section className="flex flex-col gap-3" aria-labelledby="votes-list">
        <div className="flex items-end justify-between gap-2">
          <h2 id="votes-list" className="display text-2xl">{t("votes.listTitle")}</h2>
          <button type="button" onClick={() => formRef.current?.scrollIntoView({ behavior: "smooth" })}
            className="sticker-sm press min-h-11 rounded-full bg-purple px-4 text-sm font-bold text-white">
            + {t("votes.propose")}
          </button>
        </div>

        <div role="group" aria-label={t("votes.filterLabel")} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none]">
          {(["all", ...STATUSES] as const).map((s) => {
            const on = filter === s;
            const n = s === "all" ? requests?.length ?? 0 : counts.get(s) ?? 0;
            return (
              <button key={s} type="button" aria-pressed={on} onClick={() => setFilter(s)}
                className={`sticker-sm min-h-11 flex-none rounded-full px-4 text-sm font-semibold ${on ? "bg-ink text-lime" : "bg-white text-ink"}`}>
                {s === "all" ? t("votes.all") : t(`votes.status.${s}`)} · {n}
              </button>
            );
          })}
        </div>

        {voteError && <p role="alert" className="text-sm font-semibold text-cerrado">{voteError}</p>}

        {requests === null && <p className="text-sm text-ink-soft">{t("common.loading")}</p>}

        {requests !== null && visible.length === 0 && (
          <div className="sticker flex items-center gap-3 rounded-3xl bg-white p-4">
            <Mascot status="sin_datos" size={64} title={t("common.status.sin_datos")} />
            <div>
              <p className="display text-xl">{requests.length === 0 ? t("votes.emptyTitle") : t("votes.emptyFiltered")}</p>
              {requests.length === 0 && <p className="mt-1 text-sm">{t("votes.emptyBody")}</p>}
            </div>
          </div>
        )}

        <ol className="flex flex-col gap-3">
          {visible.map((r) => {
            const chip = STATUS_CHIP[r.status];
            const name = titleOf(r);
            const busy = pending.has(r.id);
            return (
              <li key={r.id} className="sticker flex items-stretch gap-3 rounded-3xl bg-white p-3.5">
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="sticker-sm rounded-full px-2.5 py-0.5 text-xs font-bold" style={{ background: chip.bg, color: chip.fg }}>
                      {t(`votes.status.${r.status}`)}
                    </span>
                    <span className="label text-ink-soft">{t(`votes.kind.${r.kind}`)}</span>
                    {r.mine && <span className="rounded-full bg-lime px-2 py-0.5 text-[11px] font-extrabold">{t("votes.yours")}</span>}
                  </div>
                  <p className="display break-words text-xl">{name}</p>
                  <p className="text-sm font-semibold text-ink-soft">
                    {r.road_name ? `${r.city}, ${r.country}` : r.country}
                    {r.corridor_name ? ` · ${t("votes.inCorridor", { name: r.corridor_name })}` : ""}
                  </p>
                  {r.description && <p className="text-sm">{r.description}</p>}
                </div>
                <button type="button" onClick={() => toggleVote(r)} disabled={!user || busy}
                  aria-pressed={r.voted_by_me}
                  aria-label={r.voted_by_me ? t("votes.unvoteAria", { name }) : t("votes.voteAria", { name })}
                  title={r.voted_by_me ? t("votes.unvoteHint") : undefined}
                  className={`sticker-sm press flex w-[76px] flex-none flex-col items-center justify-center gap-0.5 rounded-2xl py-2 disabled:opacity-60 ${r.voted_by_me ? "bg-purple text-white" : "bg-cream text-ink"}`}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M6 14l6-6 6 6" /></svg>
                  <span className="display text-2xl">{r.vote_count}</span>
                  <span className="text-[11px] font-bold">{r.voted_by_me ? t("votes.voted") : t("votes.vote")}</span>
                </button>
              </li>
            );
          })}
        </ol>
        <p className="text-xs text-ink-soft">{t("votes.note")}</p>
      </section>

      <div ref={formRef} className="scroll-mt-4">
        <RequestForm corridors={corridors} userReady={!!user} onCreated={load} />
      </div>

      <p className="text-center text-xs font-semibold text-ink-soft">{t("common.neverWhileDriving")}</p>
    </div>
  );
}

function RequestForm({ corridors, userReady, onCreated }: { corridors: VoteCorridor[]; userReady: boolean; onCreated: () => Promise<void> }) {
  const { t } = useT();
  const [kind, setKind] = useState<RoadRequestKind>("ciudad");
  const [corridorId, setCorridorId] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [road, setRoad] = useState("");
  const [desc, setDesc] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const corridor = corridors.find((c) => c.id === corridorId);
  const isTramo = kind === "tramo";

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg(null);
    if (!userReady) return setMsg({ ok: false, text: t("votes.errorSession") });
    const finalCity = (isTramo ? corridor?.city : city)?.trim() ?? "";
    const finalCountry = (isTramo ? corridor?.country : country)?.trim() ?? "";
    const finalRoad = road.trim();
    if (!finalCity || !finalCountry || (kind !== "ciudad" && !finalRoad) || (isTramo && !corridor)) {
      return setMsg({ ok: false, text: t("votes.errorRequired") });
    }
    if (finalCity.length < 2 || finalCountry.length < 2 || (finalRoad && finalRoad.length < 2)) {
      return setMsg({ ok: false, text: t("votes.errorShort") });
    }
    setSaving(true);
    const { error } = await createClient().from("road_requests").insert({
      kind,
      city: finalCity,
      country: finalCountry,
      road_name: finalRoad || null,
      corridor_id: isTramo ? corridorId : null,
      description: desc.trim() || null,
    });
    setSaving(false);
    if (error) {
      if (error.code === "23505") return setMsg({ ok: false, text: t("votes.errorDuplicate") });
      if (error.message?.includes("road_requests_daily_limit")) return setMsg({ ok: false, text: t("votes.errorLimit") });
      return setMsg({ ok: false, text: t("common.error") });
    }
    setMsg({ ok: true, text: t("votes.sent") });
    setCity("");
    setCountry("");
    setRoad("");
    setDesc("");
    setCorridorId("");
    await onCreated();
  }

  return (
    <section className="sticker-lg flex flex-col gap-4 rounded-[28px] bg-white p-[18px]" aria-labelledby="votes-form">
      <div>
        <h2 id="votes-form" className="display text-[28px]">{t("votes.formTitle")}</h2>
        <p className="mt-1 text-sm text-ink-soft">{t("votes.formIntro")}</p>
      </div>
      <form onSubmit={submit} className="flex flex-col gap-4">
        <fieldset className="flex flex-col gap-2">
          <legend className={`${label} mb-2`}>{t("votes.kindLabel")}</legend>
          <div className="grid grid-cols-3 gap-2">
            {KINDS.map((k) => (
              <button key={k} type="button" aria-pressed={kind === k} onClick={() => { setKind(k); setMsg(null); }}
                className={`sticker-sm min-h-11 rounded-full px-2 text-sm font-semibold ${kind === k ? "bg-ink text-lime" : "bg-white text-ink"}`}>
                {t(`votes.kind.${k}`)}
              </button>
            ))}
          </div>
          <p className="text-xs text-ink-soft">{t(`votes.kindHint.${kind}`)}</p>
        </fieldset>

        {isTramo ? (
          <label className="flex flex-col gap-1.5">
            <span className={label}>{t("votes.corridor")}</span>
            <select required value={corridorId} onChange={(e) => setCorridorId(e.target.value)} className={input}>
              <option value="" disabled>{t("votes.corridorPick")}</option>
              {corridors.map((c) => <option key={c.id} value={c.id}>{c.name} · {c.city}</option>)}
            </select>
          </label>
        ) : (
          <div className="grid grid-cols-2 gap-2.5">
            <label className="flex flex-col gap-1.5">
              <span className={label}>{t("votes.city")}</span>
              <input required maxLength={80} value={city} onChange={(e) => setCity(e.target.value)} placeholder={t("votes.cityPlaceholder")} className={input} />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className={label}>{t("votes.country")}</span>
              <input required maxLength={60} value={country} onChange={(e) => setCountry(e.target.value)} placeholder={t("votes.countryPlaceholder")} className={input} />
            </label>
          </div>
        )}

        <label className="flex flex-col gap-1.5">
          <span className={label}>{isTramo ? t("votes.segment") : kind === "ciudad" ? t("votes.roadOptional") : t("votes.road")}</span>
          <input required={kind !== "ciudad"} maxLength={100} value={road} onChange={(e) => setRoad(e.target.value)}
            placeholder={isTramo ? t("votes.segmentPlaceholder") : t("votes.roadPlaceholder")} className={input} />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="flex items-baseline justify-between">
            <span className={label}>{t("votes.description")}</span>
            <span className="text-xs text-ink-soft" aria-live="polite">{t("votes.chars", { n: desc.length })}</span>
          </span>
          <textarea maxLength={MAX_DESC} rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} placeholder={t("votes.descriptionPlaceholder")}
            className="w-full rounded-[18px] border-[2.5px] border-ink bg-white px-4 py-3 text-base" />
        </label>

        <button type="submit" disabled={saving} className="sticker press h-14 rounded-full bg-purple text-lg font-bold text-white disabled:opacity-60">
          {saving ? t("votes.sending") : t("votes.submit")}
        </button>
        {msg && <p role="status" className={`text-center text-sm font-semibold ${msg.ok ? "text-ink" : "text-cerrado"}`}>{msg.text}</p>}
      </form>
    </section>
  );
}
