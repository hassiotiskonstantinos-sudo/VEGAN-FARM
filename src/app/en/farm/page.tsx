import type { Metadata } from "next";
import FarmPage from "@/components/farm/FarmPage";
import { farmCopy } from "@/data/farm-copy";

const t = farmCopy.en;

export const metadata: Metadata = {
  title: t.metaTitle,
  description: t.metaDescription,
  openGraph: {
    title: t.metaTitle,
    description: t.metaDescription,
    locale: "en_GB",
    type: "website",
    images: [{ url: "/images/lamb-feeding.jpeg", width: 1280, height: 960, alt: t.ogAlt }],
  },
};

export default function Page() {
  return <FarmPage locale="en" />;
}
