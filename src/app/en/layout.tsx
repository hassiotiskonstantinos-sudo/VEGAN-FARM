import type { Metadata } from "next";
import NavbarEn from "@/components/NavbarEn";
import FooterEn from "@/components/FooterEn";

export const metadata: Metadata = {
  title: "Zografou Strays – Vegan Farm Attica | Animal Rescue NGO Athens",
  description:
    "Zografou Strays – Vegan Farm Attica rescues and cares for stray animals in Zografou, Athens. Adoptions, veterinary care, and sustainable vegan farming.",
  keywords: ["animal rescue", "Zografou", "NGO", "vegan farm", "pet adoption", "donate", "Athens", "Greece"],
  openGraph: {
    title: "Zografou Strays – Vegan Farm Attica",
    description: "Rescuing stray animals and building a sustainable community in Zografou, Athens.",
    type: "website",
  },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavbarEn />
      <main>{children}</main>
      <FooterEn />
    </>
  );
}
