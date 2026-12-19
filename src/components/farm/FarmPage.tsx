import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import "./farm.css";
import AnimalGrid from "@/components/farm/AnimalGrid";
import GalleryGrid from "@/components/farm/GalleryGrid";
import CopyIban from "@/components/farm/CopyIban";
import { Sheep, Goat, Pig, Lamb } from "@/components/farm/Illustrations";
import FacebookIcon from "@/components/FacebookIcon";
import InstagramIcon from "@/components/InstagramIcon";
import { FACEBOOK_GROUP, INSTAGRAM, FARM_ARTICLE } from "@/data/site";
import { FARM_FLAGS } from "@/data/farm-animals";
import { farmCopy, type FarmLocale } from "@/data/farm-copy";

const IBAN = "GR19 0171 0130 0060 1316 9879 105";

export default function FarmPage({ locale }: { locale: FarmLocale }) {
  const t = farmCopy[locale];
  const extraCards = (FARM_FLAGS.sponsorship ? 1 : 0) + (FARM_FLAGS.visits ? 1 : 0);

  return (
    <div className="farm-page">
      {/* 1. Hero */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pt-10 pb-14 lg:pt-16 lg:pb-20 grid lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-center">
        <div>
          <p className="f-eyebrow">{t.eyebrow}</p>
          <h1 className="mt-4 text-[2.9rem] sm:text-6xl lg:text-7xl font-semibold text-[var(--f-forest)]">{t.h1}</h1>
          <p className="mt-6 text-xl max-w-xl text-[var(--f-muted)]">{t.heroText}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link href={t.donateHref} className="f-btn">{t.support}</Link>
            {FARM_FLAGS.visits && (
              <Link href={t.contactHref} className="inline-flex items-center justify-center rounded-full border-2 border-[var(--f-forest)] px-7 py-3 font-bold text-[var(--f-forest)] hover:bg-[var(--f-forest)] hover:text-[var(--f-cream)] transition-colors">{t.visitCta}</Link>
            )}
            <a href="#residents" className="f-link">{t.meet}</a>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -right-3 -bottom-3 h-full w-full rounded-md border-2 border-[var(--f-orange)]" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-[var(--f-line)]">
            <Image
              src="/images/goat-handfed.jpeg"
              alt={locale === "el" ? "Μικρή γκρίζα κατσίκα κοιτάζει την κάμερα και τρώει σπόρους από ανοιχτή παλάμη" : "A young grey goat looking at the camera while eating seeds from an open hand"}
              fill
              priority
              sizes="(min-width:1024px) 46vw, 92vw"
              className="object-cover"
              style={{ objectPosition: "50% 35%" }}
            />
          </div>
        </div>
      </section>

      {/* 2. Mission */}
      <section className="bg-[var(--f-paper)] border-y border-[var(--f-line)]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 lg:py-24 text-center">
          <div className="flex justify-center gap-5 text-[var(--f-forest)] mb-6">
            <Sheep className="h-14 w-auto" /><Goat className="h-14 w-auto" /><Pig className="h-14 w-auto" /><Lamb className="h-14 w-auto" />
          </div>
          <p className="f-serif text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.2] text-[var(--f-forest)] font-medium">{t.missionLead}</p>
          <p className="mt-7 mx-auto max-w-[62ch] text-lg text-[var(--f-muted)]">{t.missionText}</p>
        </div>
      </section>

      {/* 3. Residents */}
      <section id="residents" className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24 scroll-mt-24">
        <div className="flex items-end justify-between gap-6 mb-8">
          <div>
            <h2 className="text-4xl sm:text-5xl font-semibold text-[var(--f-forest)]">{t.residentsH}</h2>
            <p className="mt-3 text-[var(--f-muted)] max-w-[60ch]">{t.residentsText}</p>
          </div>
          <Lamb className="hidden sm:block h-14 w-auto text-[var(--f-burnt)] shrink-0" />
        </div>
        <AnimalGrid locale={locale} />
      </section>

      {/* 4. Ways to help */}
      <section className="bg-[var(--f-forest)] text-[var(--f-cream)]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
          <h2 className="text-4xl sm:text-5xl font-semibold">{t.helpH}</h2>
          <div className={`mt-10 grid gap-6 ${extraCards === 2 ? "lg:grid-cols-3" : extraCards === 1 ? "lg:grid-cols-2" : ""}`}>
            <div className={`rounded-md bg-[var(--f-forest-soft)] p-7 sm:p-9 ${extraCards ? "" : "grid gap-8 lg:grid-cols-2 items-center"}`}>
              <div>
                <h3 className="text-2xl sm:text-3xl font-semibold">{t.donateH}</h3>
                <p className="mt-3 text-[var(--f-dim)] max-w-[52ch]">{t.donateText}</p>
                <Link href={t.donateHref} className="mt-5 inline-block f-link !text-[var(--f-cream)]">{t.donatePage}</Link>
              </div>
              <dl className={`${extraCards ? "mt-6" : ""} rounded-md bg-[var(--f-forest)] p-5 text-[0.98rem]`}>
                <dt className="text-[var(--f-dim)]">{t.bank}</dt>
                <dd className="mt-1 text-[var(--f-dim)] text-sm">{t.beneficiary}</dd>
                <dt className="sr-only">IBAN</dt>
                <dd className="mt-3 f-serif text-xl sm:text-2xl tracking-wide select-all break-words">{IBAN}</dd>
                <dd className="mt-4"><CopyIban iban={IBAN} label={t.copy} done={t.copied} /></dd>
              </dl>
            </div>
            {FARM_FLAGS.sponsorship && (
              <div className="rounded-md bg-[var(--f-forest-soft)] p-7 sm:p-9">
                <h3 className="text-2xl sm:text-3xl font-semibold">{t.sponsorH}</h3>
                <p className="mt-3 text-[var(--f-dim)]">{t.sponsorText}</p>
                <Link href={t.contactHref} className="mt-5 inline-block f-link !text-[var(--f-cream)]">{t.contactCta}</Link>
              </div>
            )}
            {FARM_FLAGS.visits && (
              <div className="rounded-md bg-[var(--f-forest-soft)] p-7 sm:p-9">
                <h3 className="text-2xl sm:text-3xl font-semibold">{t.visitsH}</h3>
                <p className="mt-3 text-[var(--f-dim)]">{t.visitsText}</p>
                <Link href={t.contactHref} className="mt-6 f-btn">{t.visitCta}</Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Gallery */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16 lg:py-24">
        <div className="flex items-end justify-between gap-6 mb-8">
          <h2 className="text-4xl sm:text-5xl font-semibold text-[var(--f-forest)]">{t.galleryH}</h2>
          <Sheep className="hidden sm:block h-14 w-auto text-[var(--f-burnt)] shrink-0" />
        </div>
        <GalleryGrid locale={locale} />
      </section>

      {/* 6. Press */}
      <section className="border-y border-[var(--f-line)] bg-[var(--f-paper)]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10">
          <h2 className="f-eyebrow">{t.pressH}</h2>
          <a href={FARM_ARTICLE} target="_blank" rel="noopener noreferrer" className="group mt-4 flex items-start justify-between gap-6">
            <span>
              <span className="block text-sm font-bold text-[var(--f-muted)]">{t.pressOutlet}</span>
              <span className="mt-1 block f-serif text-2xl sm:text-3xl text-[var(--f-forest)] group-hover:underline underline-offset-4 max-w-[34ch]">{t.pressTitle}</span>
              <span className="mt-2 block f-link w-fit">{t.pressCta}</span>
            </span>
            <ArrowUpRight className="h-8 w-8 shrink-0 text-[var(--f-burnt)]" aria-hidden="true" />
          </a>
        </div>
      </section>

      {/* 7. Closing band */}
      <section className="bg-[var(--f-forest)] text-[var(--f-cream)]">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 text-center">
          <p className="f-serif text-3xl sm:text-4xl font-medium leading-snug">{t.closing}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <Link href={t.donateHref} className="f-btn">{t.support}</Link>
            {FARM_FLAGS.visits && (
              <Link href={t.contactHref} className="inline-flex items-center justify-center rounded-full border-2 border-[var(--f-cream)] px-7 py-3 font-bold hover:bg-[var(--f-cream)] hover:text-[var(--f-forest)] transition-colors">{t.visitCta}</Link>
            )}
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold hover:text-[var(--f-orange)]"><InstagramIcon className="h-5 w-5" /> Instagram</a>
            <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold hover:text-[var(--f-orange)]"><FacebookIcon className="h-5 w-5" /> Facebook</a>
          </div>
        </div>
      </section>
    </div>
  );
}
