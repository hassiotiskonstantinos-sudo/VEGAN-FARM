"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import FarmLogoMark from "@/components/FarmLogoMark";
import { Menu, X } from "lucide-react";
import LogoMark from "@/components/LogoMark";
import FacebookIcon from "@/components/FacebookIcon";
import { FACEBOOK_GROUP } from "@/data/site";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const isFarm = (usePathname() ?? "").startsWith("/farm");

  const links = [
    { href: "/", label: "Αρχική" },
    { href: "/about", label: "Σχετικά" },
    { href: "/actions", label: "Δράσεις" },
    { href: "/projects", label: "Προγράμματα" },
    { href: "/farm", label: "Φάρμα" },
    { href: "/contact", label: "Επικοινωνία" },
  ];

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20 lg:h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 sm:gap-4">
            {isFarm ? <FarmLogoMark className="h-12 sm:h-14 w-auto shrink-0" /> : <LogoMark className="h-14 sm:h-16 w-auto shrink-0" />}
            <div className={`leading-none whitespace-nowrap ${isFarm ? "[&>span:nth-child(-n+2)]:!text-orange-600 [&>span:nth-child(3)]:!text-green-700" : ""}`}>
              <span className="font-extrabold text-xl sm:text-2xl text-green-900 block">{isFarm ? "Φάρμα των Ζώων" : "Αδεσποτάκια"}</span>
              <span className="font-extrabold text-xl sm:text-2xl text-green-900 block">{isFarm ? "" : "Ζωγράφου"}</span>
              <span className="text-xs sm:text-sm text-green-600 font-semibold block mt-1">{isFarm ? "Vegan Farm" : "Vegan Farm Αττικής"}</span>
            </div>
            {!isFarm && <span className="text-sm font-semibold text-green-600 hidden xl:block bg-green-50 px-3 py-1 rounded-full">ΜΚΟ</span>}
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap font-medium text-[15px] xl:text-lg transition-colors ${link.href === "/actions" ? "text-orange-500 hover:text-orange-600 font-semibold" : "text-gray-700 hover:text-green-700"}`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/donate"
              className="bg-pink-500 hover:bg-pink-600 text-white whitespace-nowrap px-5 xl:px-6 py-3 rounded-full text-base font-semibold transition-colors"
            >
              Βοήθησε Τώρα
            </Link>
            <a
              href={FACEBOOK_GROUP}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="text-[#1877F2] hover:opacity-80 transition-opacity"
            >
              <FacebookIcon className="h-7 w-7" />
            </a>
            <Link
              href="/en"
              className="text-sm font-semibold text-gray-500 hover:text-green-700 border border-gray-300 px-3 py-1.5 rounded-full transition-colors"
            >
              🇬🇧 EN
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Εναλλαγή μενού"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden py-5 border-t border-gray-100">
            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-medium text-lg px-2 py-1.5 ${link.href === "/actions" ? "text-orange-500 font-semibold" : "text-gray-700 hover:text-green-700"}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/donate"
                className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-full text-sm font-semibold text-center mt-2 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Βοήθησε Τώρα
              </Link>
              <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 text-[#1877F2] font-medium text-lg py-1">
                <FacebookIcon className="h-6 w-6" /> Facebook
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
