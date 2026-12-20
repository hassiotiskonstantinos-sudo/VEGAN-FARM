"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function CopyIban({ iban, label, done }: { iban: string; label: string; done: string }) {
  const [ok, setOk] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(iban.replace(/\s/g, ""));
          setOk(true);
          setTimeout(() => setOk(false), 2000);
        } catch {
          /* clipboard unavailable: the IBAN stays visible and selectable */
        }
      }}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--f-cream)] px-4 py-2 text-[0.95rem] font-semibold text-[var(--f-cream)] hover:bg-[var(--f-cream)] hover:text-[var(--f-forest)] transition-colors"
    >
      {ok ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
      <span aria-live="polite">{ok ? done : label}</span>
    </button>
  );
}
