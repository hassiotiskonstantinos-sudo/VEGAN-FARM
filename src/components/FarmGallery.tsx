"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function FarmGallery({ photos, alt }: { photos: string[]; alt: string }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((n) => (n + 1) % photos.length), 4000);
    return () => clearInterval(id);
  }, [paused, photos.length]);
  const go = (n: number) => setI((n + photos.length) % photos.length);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="relative aspect-[16/9] sm:aspect-[2/1] rounded-3xl overflow-hidden bg-orange-100 shadow-lg">
        {photos.map((p, n) => (
          <div key={p} className={`absolute inset-0 transition-opacity duration-700 ${n === i ? "opacity-100" : "opacity-0"}`}>
            <Image src={p} alt="" fill sizes="100vw" className="object-cover blur-2xl scale-110 opacity-60" />
            <Image src={p} alt={`${alt} ${n + 1}`} fill sizes="(min-width:1280px) 1200px, 100vw" className="object-contain" />
          </div>
        ))}
        <button onClick={() => go(i - 1)} aria-label="‹" className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-orange-600 rounded-full p-2 shadow">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button onClick={() => go(i + 1)} aria-label="›" className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-orange-600 rounded-full p-2 shadow">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
        {photos.map((p, n) => (
          <button key={p} onClick={() => setI(n)} className={`relative h-16 w-24 shrink-0 rounded-xl overflow-hidden border-2 ${n === i ? "border-orange-500" : "border-transparent opacity-70 hover:opacity-100"}`}>
            <Image src={p} alt="" fill sizes="96px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
