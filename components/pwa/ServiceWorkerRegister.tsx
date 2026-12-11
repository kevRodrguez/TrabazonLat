"use client";
import { useEffect } from "react";

/** Registra /sw.js una vez (instalable + push). No renderiza nada. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).catch((e) => console.warn("[trabazon] sw", e));
  }, []);
  return null;
}
