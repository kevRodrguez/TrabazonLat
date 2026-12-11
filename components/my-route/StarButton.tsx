"use client";

/** Estrella de "Mi ruta" (44px). `on` = guardado. */
export function StarButton({ on, label, onClick, size = 44 }: { on: boolean; label: string; onClick: () => void; size?: number }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      aria-label={label}
      title={label}
      style={{ width: size, height: size }}
      className={`press flex flex-none items-center justify-center rounded-2xl border-[2.5px] border-ink shadow-[0_3px_0_#1A1613] ${on ? "bg-lento" : "bg-white"}`}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden fill={on ? "#1A1613" : "none"} stroke="#1A1613" strokeWidth="2.5" strokeLinejoin="round">
        <path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z" />
      </svg>
    </button>
  );
}
