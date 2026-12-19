"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Heart, Landmark } from "lucide-react";

const CAMPAIGNS: Record<string, string> = {
  "1": "Κτηνιατρικό Ταμείο Αδέσποτων",
  "2": "Vegan Αγρόκτημα Κοινότητας",
  "3": "Καταφύγιο Αδέσποτων Γάτων",
  "4": "Εκπαίδευση Παιδιών & Ζώα",
  "5": "Τρόφιμα για Αδέσποτα Χειμώνα",
  "6": "Αμαξίδιο για Παράλυτα Ζώα",
  "7": "Υποδομή Φιλοξενίας Σκύλων για Υιοθεσία",
  "8": "Διάσωση Παραγωγικών Ζώων",
  "9": "Χώρος για Διασωσμένα Κουνελάκια",
  "10": "Άσυλο για Χήνες & Χοιρινά",
};

function DonateContent() {
  const searchParams = useSearchParams();
  const campaignId = searchParams.get("campaign") || "";

  const campaignName = campaignId ? (CAMPAIGNS[campaignId] ?? "Γενικό Ταμείο") : "Γενικό Ταμείο";
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/lamb-feeding.jpeg" alt="" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-green-950/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-10 w-10 mx-auto mb-4 text-green-300" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Κάνε Δωρεά</h1>
          {campaignName !== "Γενικό Ταμείο" && (
            <p className="text-green-200 mt-1">
              Για: <span className="font-semibold text-white">{campaignName}</span>
            </p>
          )}
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-xl mx-auto px-4">

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-4">
              <Landmark className="h-5 w-5 text-blue-600 shrink-0" />
              <h3 className="font-bold text-blue-900">Απευθείας Τραπεζική Κατάθεση</h3>
            </div>
            <p className="text-sm text-blue-700 mb-4">
              Μπορείς να στηρίξεις το έργο μας με κατάθεση απευθείας στον τραπεζικό λογαριασμό μας:
            </p>
            <div className="space-y-3">
              {[
                { label: "Δικαιούχος", value: "Φιλοζωϊκός Σύλλογος Ζωγράφου Αττικής – Αδεσποτάκια Ζωγράφου" },
                { label: "Τράπεζα", value: "Τράπεζα Πειραιώς" },
                { label: "IBAN", value: "GR19 0171 0130 0060 1316 9879 105" },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl px-4 py-3 border border-blue-100">
                  <p className="text-xs text-blue-400 font-medium uppercase tracking-wide mb-0.5">{item.label}</p>
                  <p className="text-gray-800 font-medium text-sm break-all">{item.value}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-blue-500 mt-3">
              Στην αιτιολογία γράψε το όνομά σου και την εκστρατεία που θέλεις να στηρίξεις.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}

export default function DonatePage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-400">Φόρτωση...</div>}>
      <DonateContent />
    </Suspense>
  );
}
