import type { Metadata } from "next";
import FarmView from "@/components/FarmView";

export const metadata: Metadata = {
  title: "Vegan Farm",
  description: "Animal Farm – Vegan Farm Attica: a sanctuary for rescued farm animals.",
};

export default function FarmPage() {
  return <FarmView locale="en" />;
}
