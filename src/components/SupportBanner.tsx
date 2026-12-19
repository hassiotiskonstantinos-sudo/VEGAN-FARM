"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Copy, Landmark, ShieldCheck, Calendar } from "lucide-react";

const IBAN = "GR19 0171 0130 0060 1316 9879 105";

const COPY = {
  el: {
    eyebrow: "Στήριξε το έργο μας",
    title: "Κάθε ζώο που διασώζουμε χρειάζεται κάποιον δίπλα του",
    text: "Η φροντίδα, η στέγαση και η κτηνιατρική περίθαλψη των ζώων μας στηρίζονται στις δωρεές φίλων και συνεργατών. Κάθε ποσό κάνει διαφορά.",
    points: [
      { icon: ShieldCheck, text: "Καταχωρημένη ΜΚΟ στην Ελλάδα" },
      { icon: Calendar, text: "Δράση από το 2019, ΜΚΟ από το 2023" },
    ],
    donate: "Κάνε Δωρεά", donateHref: "/donate",
    programs: "Δες τα Προγράμματα", programsHref: "/projects",
    cardTitle: "Δωρεά με τραπεζική κατάθεση",
    rows: [
      { label: "Δικαιούχος", value: "Φιλοζωϊκός Σύλλογος Ζωγράφου Αττικής – Αδεσποτάκια Ζωγράφου" },
      { label: "Τράπεζα", value: "Τράπεζα Πειραιώς" },
    ],
    iban: "IBAN", copy: "Αντιγραφή", copied: "Αντιγράφηκε",
    note: "Στην αιτιολογία γράψε το όνομά σου και το πρόγραμμα που θέλεις να στηρίξεις.",
  },
  en: {
    eyebrow: "Support our work",
    title: "Every animal we rescue needs someone by their side",
    text: "The care, shelter and veterinary treatment of our animals rely on the donations of friends and supporters. Every amount makes a difference.",
    points: [
      { icon: ShieldCheck, text: "Registered NGO in Greece" },
      { icon: Calendar, text: "Active since 2019, NGO since 2023" },
    ],
    donate: "Donate", donateHref: "/en/donate",
    programs: "See Our Programs", programsHref: "/en/projects",
    cardTitle: "Donate by bank transfer",
    rows: [
      { label: "Beneficiary", value: "Φιλοζωϊκός Σύλλογος Ζωγράφου Αττικής – Αδεσποτάκια Ζωγράφου" },
      { label: "Bank", value: "Piraeus Bank" },
    ],
    iban: "IBAN", copy: "Copy", copied: "Copied",
    note: "In the reference field, please write your name and the program you wish to support.",
  },
};

export default function SupportBanner({ locale }: { locale: "el" | "en" }) {
  const t = COPY[locale];
  const [copied, setCopied] = useState(false);

  const copyIban = async () => {
    try {
      await navigator.clipboard.writeText(IBAN.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section className="relative overflow-hidden text-white py-14">
      <div className="absolute inset-0">
        <Image src="/images/lamb-feeding.jpeg" alt="" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/95 via-green-950/85 to-green-900/70" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="text-green-300 font-semibold text-sm uppercase tracking-wide">{t.eyebrow}</span>
          <h2 className="text-3xl sm:text-4xl font-bold leading-tight mt-2 mb-4">{t.title}</h2>
          <p className="text-green-100 text-lg mb-6 max-w-xl">{t.text}</p>
          <ul className="space-y-2 mb-8">
            {t.points.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-3 text-green-100">
                <Icon className="h-5 w-5 text-green-300 shrink-0" /> {text}
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link href={t.donateHref} className="bg-white text-green-800 hover:bg-green-50 font-bold px-8 py-3.5 rounded-full text-center transition-colors">
              {t.donate}
            </Link>
            <Link href={t.programsHref} className="inline-flex items-center justify-center gap-2 border border-white/60 hover:bg-white/10 font-semibold px-8 py-3.5 rounded-full transition-colors">
              {t.programs} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="bg-white text-gray-800 rounded-2xl shadow-xl p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-5">
            <div className="bg-green-100 rounded-full p-2.5"><Landmark className="h-5 w-5 text-green-700" /></div>
            <h3 className="font-bold text-gray-900 text-lg">{t.cardTitle}</h3>
          </div>
          <dl className="divide-y divide-gray-100">
            {t.rows.map((r) => (
              <div key={r.label} className="py-3">
                <dt className="text-xs font-semibold uppercase tracking-wide text-gray-400">{r.label}</dt>
                <dd className="font-medium text-gray-800 mt-0.5">{r.value}</dd>
              </div>
            ))}
            <div className="py-3">
              <dt className="text-xs font-semibold uppercase tracking-wide text-gray-400">{t.iban}</dt>
              <dd className="flex items-center justify-between gap-3 mt-0.5">
                <span className="font-mono font-semibold text-gray-900 break-all">{IBAN}</span>
                <button type="button" onClick={copyIban}
                  className="shrink-0 inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-full transition-colors">
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? t.copied : t.copy}
                </button>
              </dd>
            </div>
          </dl>
          <p className="text-xs text-gray-500 mt-2">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
