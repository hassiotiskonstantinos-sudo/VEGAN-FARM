"use client";

import { useState } from "react";
import { Send, CheckCircle } from "lucide-react";
import { submitForm } from "@/lib/forms";
import { farmCopy, type FarmLocale } from "@/data/farm-copy";

export default function ShopInterest({ locale }: { locale: FarmLocale }) {
  const t = farmCopy[locale];
  const [picked, setPicked] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [f, setF] = useState({ name: "", email: "", note: "" });

  const toggle = (k: string) => setPicked((p) => (p.includes(k) ? p.filter((x) => x !== k) : [...p, k]));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      await submitForm({
        form_type: "shop-interest",
        _subject: "Ενδιαφέρον για προϊόντα Vegan Farm",
        name: f.name,
        email: f.email,
        products: picked.map((k) => t.products.find((p) => p.key === k)?.label ?? k).join(", ") || "-",
        note: f.note,
      });
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <div role="status" className="rounded-md bg-[var(--f-paper)] border border-[var(--f-line)] p-8 text-center">
        <CheckCircle className="mx-auto h-10 w-10 text-[var(--f-forest)]" aria-hidden="true" />
        <p className="mt-3 f-serif text-2xl text-[var(--f-forest)]">{t.shopThanks}</p>
      </div>
    );
  }

  const field = "mt-1 w-full rounded-md border border-[var(--f-line)] bg-white px-4 py-3 text-[var(--f-ink)]";
  return (
    <form onSubmit={onSubmit} className="rounded-md bg-[var(--f-paper)] border border-[var(--f-line)] p-6 sm:p-8">
      <fieldset>
        <legend className="font-bold text-[var(--f-forest)]">{t.shopPick}</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {t.products.map((p) => (
            <label key={p.key} className={`cursor-pointer rounded-full border px-5 py-2 text-[0.95rem] font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-[var(--f-orange)] ${picked.includes(p.key) ? "bg-[var(--f-forest)] text-[var(--f-cream)] border-[var(--f-forest)]" : "border-[var(--f-line)] hover:border-[var(--f-forest)]"}`}>
              <input type="checkbox" className="sr-only" checked={picked.includes(p.key)} onChange={() => toggle(p.key)} />
              {p.label}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="block font-semibold">{t.shopName}
          <input required autoComplete="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} className={field} />
        </label>
        <label className="block font-semibold">Email
          <input required type="email" autoComplete="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} className={field} />
        </label>
      </div>
      <label className="mt-4 block font-semibold">{t.shopNote}
        <textarea rows={3} value={f.note} onChange={(e) => setF({ ...f, note: e.target.value })} className={field} />
      </label>
      {state === "error" && <p role="alert" className="mt-4 font-semibold text-[#9b1c1c]">{t.shopError}</p>}
      <button type="submit" disabled={state === "sending"} className="f-btn mt-6 disabled:opacity-60">
        <Send className="h-4 w-4" aria-hidden="true" /> {state === "sending" ? t.shopSending : t.shopSend}
      </button>
    </form>
  );
}
