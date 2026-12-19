"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Calendar, MapPin, ArrowRight } from "lucide-react";
import { actions } from "@/data/actions";

const COPY = {
  el: { label: "Οι Δράσεις μας", heading: "Τι κάνουμε αυτές τις μέρες", all: "Όλες οι Δράσεις", href: "/actions", upcoming: "ΕΠΕΡΧΟΜΕΝΟ", prev: "Προηγούμενη", next: "Επόμενη" },
  en: { label: "Our Actions", heading: "What we're up to", all: "All Actions", href: "/en/actions", upcoming: "UPCOMING", prev: "Previous", next: "Next" },
};

export default function ActionsCarousel({ locale }: { locale: "el" | "en" }) {
  const t = COPY[locale];
  const slides = actions.slice(0, 5);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(id);
  }, [paused, slides.length]);

  const go = (n: number) => setIndex((n + slides.length) % slides.length);

  return (
    <section className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wide">{t.label}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-1">{t.heading}</h2>
          </div>
          <Link href={t.href} className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-800">
            {t.all} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div
          className="relative rounded-3xl overflow-hidden bg-green-950 shadow-lg"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="relative h-[460px] sm:h-[520px]">
            {slides.map((slide, i) => {
              const text = slide[locale];
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                  aria-hidden={i !== index}
                >
                  <Image src={slide.image} alt="" fill className="object-cover blur-2xl scale-110 opacity-50" sizes="100vw" />
                  <div className="absolute inset-0 flex flex-col md:flex-row">
                    <div className="relative h-[55%] md:h-full md:w-3/5">
                      <Image src={slide.image} alt={text.title} fill className="object-contain" sizes="(min-width: 768px) 60vw, 100vw" priority={i === 0} />
                    </div>
                    <div className="relative flex-1 flex flex-col justify-center text-white px-6 sm:px-10 pb-12 md:pb-0">
                      {slide.status === "upcoming" && (
                        <span className="self-start bg-red-500 text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3">{t.upcoming}</span>
                      )}
                      <h3 className="text-xl sm:text-3xl font-bold leading-tight mb-3">{text.title}</h3>
                      <p className="text-green-100 text-sm sm:text-base mb-4">{text.desc}</p>
                      {text.when && (
                        <p className="flex items-center gap-2 text-sm text-green-200"><Calendar className="h-4 w-4 shrink-0" />{text.when}</p>
                      )}
                      {text.where && (
                        <p className="flex items-center gap-2 text-sm text-green-200 mt-1"><MapPin className="h-4 w-4 shrink-0" />{text.where}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <button type="button" onClick={() => go(index - 1)} aria-label={t.prev}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-green-800 rounded-full p-2 shadow">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label={t.next}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-green-800 rounded-full p-2 shadow">
            <ChevronRight className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((s, i) => (
              <button key={s.id} type="button" onClick={() => setIndex(i)} aria-label={`${i + 1}`}
                className={`h-2.5 rounded-full transition-all ${i === index ? "w-6 bg-white" : "w-2.5 bg-white/50 hover:bg-white/80"}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
