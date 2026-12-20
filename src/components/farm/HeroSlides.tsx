"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play } from "lucide-react";
import { heroSlides } from "@/data/farm-animals";
import type { FarmLocale } from "@/data/farm-copy";

const INTERVAL = 6000;

export default function HeroSlides({ locale, labels }: { locale: FarmLocale; labels: { pause: string; play: string; slide: string } }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setI((n) => (n + 1) % heroSlides.length), INTERVAL);
    return () => clearInterval(id);
  }, [playing]);

  return (
    <>
      <div className="absolute inset-0 bg-[var(--f-forest)]" aria-hidden={false}>
        {heroSlides.map((s, n) => (
          <div key={s.src} className={`f-slide ${n === i ? "is-on" : ""}`} aria-hidden={n !== i}>
            <Image
              src={s.src}
              alt={n === i ? s.alt[locale] : ""}
              fill
              priority={n === 0}
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: s.position }}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-[#10241a]/90 via-[#10241a]/55 to-[#10241a]/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10241a]/75 via-[#10241a]/35 to-transparent" />
      </div>
      <div className="absolute right-5 sm:right-8 bottom-16 sm:bottom-20 z-20 flex items-center gap-3">
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? labels.pause : labels.play}
          className="h-10 w-10 rounded-full bg-[var(--f-cream)]/90 text-[var(--f-ink)] flex items-center justify-center hover:bg-[var(--f-cream)]"
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <div className="hidden sm:flex gap-1.5">
          {heroSlides.map((_, n) => (
            <button
              key={n}
              onClick={() => setI(n)}
              aria-label={`${labels.slide} ${n + 1}`}
              aria-current={n === i}
              className={`h-2.5 rounded-full transition-all ${n === i ? "w-7 bg-[var(--f-orange)]" : "w-2.5 bg-[var(--f-cream)]/70 hover:bg-[var(--f-cream)]"}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
