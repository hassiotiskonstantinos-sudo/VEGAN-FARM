"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MapPin, Calendar, CheckCircle, Target } from "lucide-react";
import { programs } from "@/data/programs";

const COPY = {
  el: {
    all: "Όλα", badge: "Προγράμματα & Εκστρατείες", h1: "Τα Προγράμματά μας",
    sub: "Πραγματικά προγράμματα, πραγματικά αποτελέσματα. Δείτε τι κάνουμε κάθε μέρα και στηρίξτε όποιο πρόγραμμα έχει ανάγκη.",
    empty: "Δεν υπάρχουν προγράμματα σε αυτή την κατηγορία.", since: "Από", results: "Αποτελέσματα",
    raised: "συγκεντρώθηκαν", of: "από", goal: "του στόχου", donors: "δωρητές", urgent: "ΕΠΕΙΓΟΝ", active: "Ενεργό",
    support: "Στήριξε το Πρόγραμμα", donate: "/donate", contact: "/contact", locale: "el-GR",
    ctaH: "Θες να συνεργαστούμε;", ctaP: "Είσαι οργανισμός, σχολείο ή επιχείρηση που θέλει να στηρίξει τη δράση μας; Επικοινώνησε μαζί μας!", ctaBtn: "Επικοινωνία",
  },
  en: {
    all: "All", badge: "Programs & Campaigns", h1: "Our Programs",
    sub: "Real programs, real results. See what we do every day and support any program that needs help.",
    empty: "No programs in this category.", since: "Since", results: "Results",
    raised: "raised", of: "of", goal: "of goal", donors: "donors", urgent: "URGENT", active: "Active",
    support: "Support this Program", donate: "/en/donate", contact: "/en/contact", locale: "en-GB",
    ctaH: "Want to work with us?", ctaP: "Are you an organisation, school or business that wants to support our work? Get in touch!", ctaBtn: "Contact us",
  },
};

export default function ProgramsView({ locale }: { locale: "el" | "en" }) {
  const t = COPY[locale];
  const [active, setActive] = useState(t.all);
  const categories = [t.all, ...Array.from(new Set(programs.map((p) => p[locale].category)))];
  const filtered = active === t.all ? programs : programs.filter((p) => p[locale].category === active);

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/sheep-farm.jpeg" alt="" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-green-950/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-green-500/30 border border-green-400/40 text-green-100 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
            {t.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">{t.h1}</h1>
          <p className="text-green-100 max-w-xl mx-auto">{t.sub}</p>
        </div>
      </section>

      <section className="bg-white border-b border-gray-100 sticky top-20 lg:top-24 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button key={cat} type="button" onClick={() => setActive(cat)}
                className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active === cat ? "bg-green-600 text-white" : "bg-gray-100 text-gray-600 hover:bg-green-50 hover:text-green-700"
                }`}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <p className="text-center text-gray-400 py-20">{t.empty}</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filtered.map((p) => {
                const text = p[locale];
                const pct = p.goal ? Math.min(Math.round(((p.raised ?? 0) / p.goal) * 100), 100) : 0;
                return (
                  <div key={p.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                    <div className="h-52 relative">
                      <Image src={p.image} alt={text.title} fill className="object-cover" />
                      <span className={`absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full ${p.urgent ? "bg-red-500 text-white" : "bg-green-500 text-white"}`}>
                        {p.urgent ? t.urgent : text.status}
                      </span>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 mb-3 flex-wrap">
                        <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full">{text.category}</span>
                        <span className="flex items-center gap-1 text-xs text-gray-400"><MapPin className="h-3 w-3" /> {text.location}</span>
                        <span className="flex items-center gap-1 text-xs text-gray-400"><Calendar className="h-3 w-3" /> {t.since} {p.year}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 text-xl mb-2">{text.title}</h3>
                      <p className="text-gray-500 text-sm mb-4">{text.description}</p>
                      <div className="bg-green-50 rounded-xl p-4 mb-4">
                        <p className="text-xs font-bold text-green-700 uppercase tracking-wide mb-2">{t.results}</p>
                        <ul className="space-y-1.5">
                          {text.impact.map((item) => (
                            <li key={item} className="flex items-center gap-2 text-sm text-gray-700">
                              <CheckCircle className="h-3.5 w-3.5 text-green-500 shrink-0" />{item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {p.goal ? (
                        <div className="mb-4 mt-auto">
                          <div className="flex justify-between text-sm font-medium mb-1">
                            <span className="text-green-700">€{(p.raised ?? 0).toLocaleString(t.locale)} {t.raised}</span>
                            <span className="text-gray-400">{t.of} €{p.goal.toLocaleString(t.locale)}</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2.5">
                            <div className="bg-gradient-to-r from-green-500 to-emerald-500 h-2.5 rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <div className="flex justify-between items-center mt-1">
                            <span className="text-xs text-green-600 font-medium">{pct}% {t.goal}</span>
                            <span className="flex items-center gap-1 text-xs text-gray-400"><Target className="h-3 w-3" />{p.donors ?? 0} {t.donors}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="mt-auto" />
                      )}
                      <Link href={p.campaignId ? `${t.donate}?campaign=${p.campaignId}` : t.donate}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-full text-sm text-center flex items-center justify-center gap-2 transition-colors">
                        {t.support} <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-green-50 border-t border-green-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{t.ctaH}</h2>
          <p className="text-gray-500 mb-6">{t.ctaP}</p>
          <Link href={t.contact} className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full transition-colors">
            {t.ctaBtn} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
