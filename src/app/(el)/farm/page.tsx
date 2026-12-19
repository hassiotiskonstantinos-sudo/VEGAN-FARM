import type { Metadata } from "next";
import FarmView from "@/components/FarmView";

export const metadata: Metadata = {
  title: "Vegan Farm",
  description: "Φάρμα των Ζώων – Vegan Farm Αττικής: καταφύγιο για διασωθέντα ζώα της φάρμας.",
};

export default function FarmPage() {
  return <FarmView locale="el" />;
}
