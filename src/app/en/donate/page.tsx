"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { Heart, Landmark } from "lucide-react";

const CAMPAIGNS: Record<string, string> = {
  "1": "Veterinary Fund for Strays",
  "2": "Community Vegan Farm",
  "3": "Stray Cat Shelter",
  "4": "Children & Animals Education",
  "5": "Winter Food for Strays",
  "6": "Wheelchairs for Paralysed Animals",
  "7": "Dog Shelter Infrastructure",
  "8": "Farm Animal Rescue",
  "9": "Space for Rescued Rabbits",
  "10": "Sanctuary for Geese & Pigs",
};

function DonateContent() {
  const searchParams = useSearchParams();
  const campaignId = searchParams.get("campaign") || "";

  const campaignName = campaignId ? (CAMPAIGNS[campaignId] ?? "General Fund") : "General Fund";
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative text-white py-20 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/lamb-feeding.jpeg" alt="" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-green-950/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-10 w-10 mx-auto mb-4 text-green-300" />
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Donate</h1>
          {campaignName !== "General Fund" && (
            <p className="text-green-200 mt-1">
              For: <span className="font-semibold text-white">{campaignName}</span>
            </p>
          )}
        </div>
      </section>

      <section className="py-12">
        <div className="max-w-xl mx-auto px-4">

          <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-4">
              <Landmark className="h-5 w-5 text-blue-600 shrink-0" />
              <h3 className="font-bold text-blue-900">Direct Bank Transfer</h3>
            </div>
            <p className="text-sm text-blue-700 mb-4">
              You can support our work by transferring directly to our bank account:
            </p>
            <div className="space-y-3">
              {[
                { label: "Beneficiary", value: "Φιλοζωϊκός Σύλλογος Ζωγράφου Αττικής – Αδεσποτάκια Ζωγράφου" },
                { label: "Bank", value: "Piraeus Bank" },
                { label: "IBAN", value: "GR19 0171 0130 0060 1316 9879 105" },
              ].map((item) => (
                <div key={item.label} className="bg-white rounded-xl px-4 py-3 border border-blue-100">
                  <p className="text-xs text-blue-400 font-medium uppercase tracking-wide mb-0.5">{item.label}</p>
                  <p className="text-gray-800 font-medium text-sm break-all">{item.value}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-blue-500 mt-3">
              In the reference field, please write your name and the campaign you wish to support.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}

export default function DonateEnPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-400">Loading...</div>}>
      <DonateContent />
    </Suspense>
  );
}
