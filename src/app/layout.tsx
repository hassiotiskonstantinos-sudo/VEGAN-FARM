import type { Metadata } from "next";
import { Commissioner } from "next/font/google";
import "./globals.css";

const logoFont = Commissioner({
  subsets: ["latin", "greek"],
  weight: ["600", "800"],
  variable: "--font-logo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Αδεσποτάκια Ζωγράφου – Vegan Farm Αττικής",
  description: "Animal rescue NGO based in Zografou, Athens.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="el" className={logoFont.variable}>
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
