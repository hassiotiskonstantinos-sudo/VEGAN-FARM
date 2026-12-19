import type { Metadata } from "next";
import FarmView from "@/components/FarmView";

export const metadata: Metadata = {
  title: "Vegan Farm",
  description: "Φάρμα των Ζώων – Vegan Farm Αττικής: καταφύγιο για διασωθέντα ζώα της φάρμας.",
  icons: { icon: "/farm-icon.svg" },
};

export default function FarmPage() {
  return <FarmView locale="el" />;
}
