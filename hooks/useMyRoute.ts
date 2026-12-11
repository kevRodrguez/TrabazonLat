"use client";
import { useCallback, useSyncExternalStore } from "react";
import { createClient } from "@/lib/supabase/client";

/**
 * "Mi ruta": tramos favoritos del usuario, en orden.
 * - Sin cuenta (o sesión anónima): localStorage.
 * - Con cuenta (no anónima): tabla favorite_segments (RLS dueño). Al entrar, lo de
 *   localStorage se copia a la tabla y se borra del navegador.
 * Un solo store por pestaña: todas las instancias del hook ven lo mismo.
 */

const KEY = "trabazon.myRoute";

type State = { ids: string[]; ready: boolean; remoteUserId: string | null };
let state: State = { ids: [], ready: false, remoteUserId: null };
const SERVER_STATE: State = { ids: [], ready: false, remoteUserId: null };
const listeners = new Set<() => void>();
let started = false;

function set(next: Partial<State>) {
  state = { ...state, ...next };
  listeners.forEach((l) => l());
}

function readLocal(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeLocal(ids: string[]) {
  try {
    if (ids.length) localStorage.setItem(KEY, JSON.stringify(ids));
    else localStorage.removeItem(KEY);
  } catch {
    // modo privado / cuota: se queda solo en memoria
  }
}

async function loadFor(userId: string | null) {
  if (!userId) {
    set({ ids: readLocal(), ready: true, remoteUserId: null });
    return;
  }
  const supabase = createClient();
  const { data, error } = await supabase.from("favorite_segments").select("segment_id, position").order("position");
  if (error) {
    // Si la tabla no responde, no perdemos lo local.
    set({ ids: readLocal(), ready: true, remoteUserId: null });
    return;
  }
  let ids = (data ?? []).map((r) => r.segment_id);
  const local = readLocal().filter((id) => !ids.includes(id));
  if (local.length) {
    const base = ids.length;
    const { error: upErr } = await supabase
      .from("favorite_segments")
      .upsert(local.map((segment_id, i) => ({ segment_id, position: base + i })), { onConflict: "user_id,segment_id", ignoreDuplicates: true });
    if (!upErr) {
      ids = [...ids, ...local];
      writeLocal([]);
    }
  } else {
    writeLocal([]);
  }
  set({ ids, ready: true, remoteUserId: userId });
}

function start() {
  if (started) return;
  started = true;
  const supabase = createClient();
  let current: string | null | undefined;
  const handle = (user: { id: string; is_anonymous?: boolean } | null | undefined) => {
    const uid = user && !user.is_anonymous ? user.id : null;
    if (uid === current) return;
    current = uid;
    loadFor(uid);
  };
  supabase.auth.getSession().then(({ data }) => handle(data.session?.user));
  supabase.auth.onAuthStateChange((_e, session) => {
    // No llamar a Supabase dentro del callback (bloqueo de auth): diferimos.
    setTimeout(() => handle(session?.user), 0);
  });
  // Otra pestaña cambió localStorage.
  window.addEventListener("storage", (e) => {
    if (e.key === KEY && !state.remoteUserId) set({ ids: readLocal() });
  });
}

async function persist(next: string[], added: string[], removed: string[]) {
  const prev = state.ids;
  set({ ids: next });
  const uid = state.remoteUserId;
  if (!uid) {
    writeLocal(next);
    return;
  }
  const supabase = createClient();
  const ops = [];
  if (removed.length) ops.push(supabase.from("favorite_segments").delete().in("segment_id", removed));
  if (added.length) {
    ops.push(
      supabase
        .from("favorite_segments")
        .upsert(added.map((segment_id) => ({ segment_id, position: next.indexOf(segment_id) })), { onConflict: "user_id,segment_id" }),
    );
  }
  const results = await Promise.all(ops);
  if (results.some((r) => r.error)) set({ ids: prev }); // revertir
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  start();
  return () => {
    listeners.delete(cb);
  };
}

export function useMyRoute() {
  const s = useSyncExternalStore(subscribe, () => state, () => SERVER_STATE);

  const has = useCallback((id: string) => s.ids.includes(id), [s.ids]);

  /** Agrega o quita un tramo. */
  const toggle = useCallback((id: string) => {
    const cur = state.ids;
    if (cur.includes(id)) persist(cur.filter((x) => x !== id), [], [id]);
    else persist([...cur, id], [id], []);
  }, []);

  /** Todos los tramos de un corredor: si ya están todos, los quita; si no, agrega los que falten. */
  const toggleAll = useCallback((ids: string[]) => {
    const cur = state.ids;
    if (ids.length && ids.every((id) => cur.includes(id))) {
      persist(cur.filter((x) => !ids.includes(x)), [], ids);
    } else {
      const added = ids.filter((id) => !cur.includes(id));
      persist([...cur, ...added], added, []);
    }
  }, []);

  return { ids: s.ids, ready: s.ready, synced: !!s.remoteUserId, has, toggle, toggleAll };
}
