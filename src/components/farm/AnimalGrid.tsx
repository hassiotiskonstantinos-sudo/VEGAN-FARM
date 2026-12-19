"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/farm/Lightbox";
import { farmAnimals, SPECIES_LABEL, type Species } from "@/data/farm-animals";
import { farmCopy, type FarmLocale } from "@/data/farm-copy";

export default function AnimalGrid({ locale }: { locale: FarmLocale }) {
  const t = farmCopy[locale];
  const [filter, setFilter] = useState<Species | "all">("all");
  const [open, setOpen] = useState<number | null>(null);
  const species = Array.from(new Set(farmAnimals.map((a) => a.species)));
  const shown = farmAnimals.filter((a) => filter === "all" || a.species === filter);
  const openAnimal = open !== null ? shown[open] : null;

  const items = openAnimal
    ? openAnimal.photos.map((p) => ({
        src: p.src,
        alt: p.alt[locale],
        caption: [openAnimal.name?.[locale], SPECIES_LABEL[openAnimal.species][locale], openAnimal.arrived?.[locale], openAnimal.story?.[locale]].filter(Boolean).join(" · "),
      }))
    : [];

  return (
    <div>
      <div role="group" aria-label={t.residentsH} className="flex flex-wrap gap-2 mb-8">
        {(["all", ...species] as const).map((s) => {
          const active = filter === s;
          return (
            <button
              key={s}
              onClick={() => setFilter(s)}
              aria-pressed={active}
              className={`px-5 py-2 rounded-full border text-[0.95rem] font-semibold transition-colors ${active ? "bg-[var(--f-forest)] text-[var(--f-cream)] border-[var(--f-forest)]" : "border-[var(--f-line)] text-[var(--f-ink)] hover:border-[var(--f-forest)]"}`}
            >
              {s === "all" ? t.all : SPECIES_LABEL[s][locale]}
            </button>
          );
        })}
      </div>

      <ul className="grid grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-10 sm:gap-x-8">
        {shown.map((a, i) => (
          <li key={a.slug} className="f-card">
            <button onClick={() => setOpen(i)} className={`f-polaroid f-tilt-${i % 3} block w-full text-left rounded-[3px]`}>
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--f-line)]">
                <Image
                  src={a.photos[0].src}
                  alt={a.photos[0].alt[locale]}
                  fill
                  sizes="(min-width:1024px) 380px, 50vw"
                  className="f-photo object-cover"
                  style={{ objectPosition: a.photos[0].position ?? "center" }}
                />
              </div>
              <div className="px-1 py-3">
                {a.name && <h3 className="text-xl font-semibold">{a.name[locale]}</h3>}
                <p className="text-[0.8rem] font-bold uppercase tracking-[0.12em] text-[var(--f-burnt)]">{SPECIES_LABEL[a.species][locale]}</p>
                {a.shortStory && <p className="text-[var(--f-muted)] mt-1">{a.shortStory[locale]}</p>}
              </div>
            </button>
          </li>
        ))}
      </ul>

      <Lightbox items={items} index={open !== null && items.length ? 0 : null} onIndex={() => {}} onClose={() => setOpen(null)} labels={t.lightbox} />
    </div>
  );
}
