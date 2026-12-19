"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Heart, Landmark, CreditCard } from "lucide-react";

// Paste your Stripe Payment Link here (https://buy.stripe.com/...). While empty, the card button is hidden.
const STRIPE_PAYMENT_LINK = "";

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
  const stripeUrl = STRIPE_PAYMENT_LINK
    ? `${STRIPE_PAYMENT_LINK}${STRIPE_PAYMENT_LINK.includes("?") ? "&" : "?"}client_reference_id=${campaignId ? "campaign-" + campaignId.replace(/[^a-zA-Z0-9_-]/g, "") : "general"}`
    : "";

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
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-5">
            <div className="flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-green-600 shrink-0" />
              <h3 className="font-bold text-gray-900">Πλήρωσε με Κάρτα</h3>
            </div>
            <p className="text-sm text-gray-600">Ασφαλής πληρωμή με πιστωτική/χρεωστική κάρτα, Apple Pay ή Google Pay μέσω Stripe. Επιλέγεις το ποσό στην επόμενη οθόνη.</p>
            {stripeUrl ? (
              <>
                <a
                  href={stripeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 rounded-full font-bold text-lg bg-green-600 hover:bg-green-700 text-white transition-colors"
                >
                  <Heart className="h-5 w-5" />
                  Δώρισε με Κάρτα
                </a>
                <p className="text-xs text-gray-400 text-center">Θα μεταφερθείς στο ασφαλές περιβάλλον του Stripe για να ολοκληρώσεις τη δωρεά σου.</p>
              </>
            ) : (
              <p className="text-sm bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-500">Η πληρωμή με κάρτα θα είναι διαθέσιμη σύντομα. Στο μεταξύ, μπορείς να κάνεις τραπεζική κατάθεση.</p>
            )}
          </div>

          {/* Bank Transfer */}
          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Landmark className="h-5 w-5 text-blue-600 shrink-0" />
              <h3 className="font-bold text-blue-900">Απευθείας Τραπεζική Κατάθεση</h3>
            </div>
            <p className="text-sm text-blue-700 mb-4">
              Εναλλακτικά, μπορείς να κάνεις κατάθεση απευθείας στον τραπεζικό λογαριασμό μας:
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
