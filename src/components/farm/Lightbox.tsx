"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export type LightboxItem = { src: string; alt: string; caption?: string };
type Labels = { close: string; prev: string; next: string };

export default function Lightbox({
  items, index, onIndex, onClose, labels,
}: { items: LightboxItem[]; index: number | null; onIndex: (i: number) => void; onClose: () => void; labels: Labels }) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const go = (n: number) => onIndex((n + items.length) % items.length);
  const item = index !== null ? items[index] : null;

  return (
    <dialog
      ref={ref}
      aria-label={item?.alt}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight" && items.length > 1) { e.preventDefault(); go((index ?? 0) + 1); }
        if (e.key === "ArrowLeft" && items.length > 1) { e.preventDefault(); go((index ?? 0) - 1); }
      }}
      className="m-auto w-[min(96vw,1100px)]"
    >
      {item && (
        <figure className="relative bg-[var(--f-forest)] text-[var(--f-cream)] rounded-xl overflow-hidden">
          <div className="relative h-[68vh] w-full">
            <Image src={item.src} alt={item.alt} fill sizes="(min-width:1100px) 1100px, 96vw" className="object-contain" />
          </div>
          {item.caption && <figcaption className="px-5 py-4 text-[var(--f-dim)] text-base">{item.caption}</figcaption>}
          <button onClick={onClose} aria-label={labels.close} className="absolute top-3 right-3 h-11 w-11 rounded-full bg-[var(--f-cream)] text-[var(--f-ink)] flex items-center justify-center">
            <X className="h-5 w-5" />
          </button>
          {items.length > 1 && (
            <>
              <button onClick={() => go((index ?? 0) - 1)} aria-label={labels.prev} className="absolute left-3 top-1/3 h-11 w-11 rounded-full bg-[var(--f-cream)] text-[var(--f-ink)] flex items-center justify-center">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button onClick={() => go((index ?? 0) + 1)} aria-label={labels.next} className="absolute right-3 top-1/3 h-11 w-11 rounded-full bg-[var(--f-cream)] text-[var(--f-ink)] flex items-center justify-center">
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </figure>
      )}
    </dialog>
  );
}
