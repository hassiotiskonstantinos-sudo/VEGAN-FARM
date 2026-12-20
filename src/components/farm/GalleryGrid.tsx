"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/farm/Lightbox";
import { galleryPhotos } from "@/data/farm-animals";
import { farmCopy, type FarmLocale } from "@/data/farm-copy";

type Group = "life" | "rescue";

export default function GalleryGrid({ locale }: { locale: FarmLocale }) {
  const t = farmCopy[locale];
  const [group, setGroup] = useState<Group>("life");
  const [open, setOpen] = useState<number | null>(null);
  const shown = galleryPhotos.filter((p) => p.group === group);
  const items = shown.map((p) => ({ src: p.src, alt: p.alt[locale] }));
  const tabs: { key: Group; label: string }[] = [
    { key: "life", label: t.tabLife },
    { key: "rescue", label: t.tabRescue },
  ];
  return (
    <>
      <div role="group" aria-label={t.galleryH} className="flex flex-wrap gap-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => { setGroup(tab.key); setOpen(null); }}
            aria-pressed={group === tab.key}
            className={`px-5 py-2 rounded-full border text-[0.95rem] font-semibold transition-colors ${group === tab.key ? "bg-[var(--f-forest)] text-[var(--f-cream)] border-[var(--f-forest)]" : "border-[var(--f-line)] text-[var(--f-ink)] hover:border-[var(--f-forest)]"}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      {group === "rescue" && <p className="mb-6 max-w-[64ch] text-[var(--f-muted)]">{t.rescueNote}</p>}
      <ul className="f-masonry">
        {shown.map((p, i) => (
          <li key={p.src} className="f-card">
            <button onClick={() => setOpen(i)} aria-label={`${t.openPhoto}: ${p.alt[locale]}`} className="block w-full overflow-hidden rounded-md bg-[var(--f-line)]">
              <Image src={p.src} alt={p.alt[locale]} width={p.w} height={p.h} sizes="(min-width:1100px) 25vw, (min-width:768px) 33vw, 50vw" className="f-photo h-auto w-full" />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} labels={t.lightbox} />
    </>
  );
}
