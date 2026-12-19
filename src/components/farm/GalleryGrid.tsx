"use client";

import { useState } from "react";
import Image from "next/image";
import Lightbox from "@/components/farm/Lightbox";
import { galleryPhotos } from "@/data/farm-animals";
import { farmCopy, type FarmLocale } from "@/data/farm-copy";

export default function GalleryGrid({ locale }: { locale: FarmLocale }) {
  const t = farmCopy[locale];
  const [open, setOpen] = useState<number | null>(null);
  const items = galleryPhotos.map((p) => ({ src: p.src, alt: p.alt[locale] }));
  return (
    <>
      <ul className="grid grid-cols-2 md:grid-cols-6 auto-rows-[150px] md:auto-rows-[160px] gap-3">
        {galleryPhotos.map((p, i) => (
          <li key={p.src} className={`f-card ${p.className}`}>
            <button onClick={() => setOpen(i)} aria-label={`${t.openPhoto}: ${p.alt[locale]}`} className="relative block h-full w-full overflow-hidden rounded-md bg-[var(--f-line)]">
              <Image src={p.src} alt={p.alt[locale]} fill sizes="(min-width:768px) 40vw, 50vw" className="f-photo object-cover" style={{ objectPosition: p.position ?? "center" }} />
            </button>
          </li>
        ))}
      </ul>
      <Lightbox items={items} index={open} onIndex={setOpen} onClose={() => setOpen(null)} labels={t.lightbox} />
    </>
  );
}
