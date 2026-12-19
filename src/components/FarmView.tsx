import Link from "next/link";
import Image from "next/image";
import { Heart, PlayCircle, ExternalLink } from "lucide-react";
import FarmGallery from "@/components/FarmGallery";
import FacebookIcon from "@/components/FacebookIcon";
import InstagramIcon from "@/components/InstagramIcon";
import { FACEBOOK_GROUP, INSTAGRAM, FARM_ARTICLE, FARM_PHOTOS } from "@/data/site";

const COPY = {
  el: {
    badge: "Φάρμα των Ζώων",
    title: "Vegan Farm",
    sub: "Ένα καταφύγιο για διασωθέντα ζώα της φάρμας, όπου ζουν ελεύθερα, με φροντίδα και χωρίς εκμετάλλευση.",
    cta: "Στήριξε τη Φάρμα",
    follow: "Ακολούθησέ μας",
    introH: "Ένα σπίτι για τα ζώα της φάρμας",
    introP: "Στη Vegan Farm Αττικής φιλοξενούνται πρόβατα, κατσίκια, γουρούνια και άλλα ζώα που διασώθηκαν και πλέον ζουν χωρίς να χρειάζεται να φοβούνται. Κάθε ζώο έχει όνομα, ιστορία και δικαίωμα στη ζωή.",
    animalsH: "Γνώρισε τα Ζώα μας",
    animals: [
      { img: "sheep-farm.jpeg", t: "Πρόβατα", d: "Ήρεμα και κοινωνικά, απολαμβάνουν τον ήλιο και το χορτάρι." },
      { img: "goats-shelter.jpeg", t: "Κατσίκια", d: "Παιχνιδιάρικα και περίεργα, με πολλή αγάπη για χάδια." },
      { img: "pigs-farm.jpeg", t: "Γουρουνάκια", d: "Έξυπνα και τρυφερά πλάσματα που ζουν πια ελεύθερα." },
      { img: "lamb-hay.jpeg", t: "Αρνάκια", d: "Σώθηκαν από τη σφαγή και μεγαλώνουν με φροντίδα." },
    ],
    galleryH: "Φωτογραφίες από τη Φάρμα",
    galleryAlt: "Φωτογραφία από τη Vegan Farm",
    videoH: "Στα μέσα ενημέρωσης",
    videoT: "Τα 150 ζώα της Vegan Farm και οι διασώσεις από φωτιές και πλημμύρες",
    videoP: "Διάβασε και δες το ρεπορτάζ του Popaganda για τη Vegan Farm και τις διασώσεις ζώων.",
    videoBtn: "Δες το ρεπορτάζ",
    socialH: "Δες περισσότερα",
    socialP: "Καθημερινές στιγμές από τη φάρμα στο Instagram και στο Facebook.",
    ctaH: "Βοήθησε τα ζώα της Φάρμας",
    ctaP: "Κάθε ενίσχυση πάει σε τροφή, κτηνιατρική φροντίδα και καταφύγιο.",
    donate: "Κάνε Δωρεά",
    donateHref: "/donate",
  },
  en: {
    badge: "Animal Farm",
    title: "Vegan Farm",
    sub: "A sanctuary for rescued farm animals, where they live freely, cared for and free from exploitation.",
    cta: "Support the Farm",
    follow: "Follow us",
    introH: "A home for farm animals",
    introP: "Vegan Farm Attica is home to sheep, goats, pigs and other animals that were rescued and can now live without fear. Every animal has a name, a story and a right to life.",
    animalsH: "Meet our Animals",
    animals: [
      { img: "sheep-farm.jpeg", t: "Sheep", d: "Calm and social, enjoying the sun and the grass." },
      { img: "goats-shelter.jpeg", t: "Goats", d: "Playful and curious, always happy for a cuddle." },
      { img: "pigs-farm.jpeg", t: "Pigs", d: "Clever, tender creatures who now live free." },
      { img: "lamb-hay.jpeg", t: "Lambs", d: "Saved from slaughter and growing up with care." },
    ],
    galleryH: "Photos from the Farm",
    galleryAlt: "Photo from Vegan Farm",
    videoH: "In the media",
    videoT: "The 150 animals of Vegan Farm and their rescues from fires and floods",
    videoP: "Read and watch Popaganda's report on Vegan Farm and its animal rescues.",
    videoBtn: "See the report",
    socialH: "See more",
    socialP: "Daily moments from the farm on Instagram and Facebook.",
    ctaH: "Help the animals of the Farm",
    ctaP: "Every contribution goes to food, veterinary care and shelter.",
    donate: "Donate",
    donateHref: "/en/donate",
  },
};

const GLASS = "bg-white/60 backdrop-blur-xl border border-white/80 rounded-3xl shadow-[0_8px_32px_rgba(56,189,160,0.15)]";

function AnimalTile({ a }: { a: { img: string; t: string; d: string } }) {
  return (
    <div className="relative rounded-3xl overflow-hidden border-4 border-white shadow-lg shadow-sky-200/60 aspect-square lg:aspect-auto min-h-[180px] group">
      <Image src={`/images/${a.img}`} alt={a.t} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-transparent to-transparent" />
      <div className="absolute bottom-0 p-4">
        <h3 className="font-bold text-lg text-white">{a.t}</h3>
        <p className="text-xs text-emerald-50">{a.d}</p>
      </div>
    </div>
  );
}

export default function FarmView({ locale }: { locale: "el" | "en" }) {
  const t = COPY[locale];
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-emerald-100 via-sky-50 to-teal-100 text-slate-800">
      {/* iridescent glints */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-emerald-300/50 blur-3xl" />
      <div className="pointer-events-none absolute top-24 right-0 h-96 w-96 rounded-full bg-sky-300/50 blur-3xl" />
      <div className="pointer-events-none absolute top-[45%] -left-20 h-80 w-80 rounded-full bg-pink-200/50 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-1/4 h-80 w-80 rounded-full bg-orange-200/50 blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-4">
        {/* Hero */}
        <section className={`${GLASS} p-5 sm:p-8 grid lg:grid-cols-2 gap-6 items-center`}>
          <div>
            <span className="inline-flex items-center gap-2 bg-white/80 text-emerald-800 border border-emerald-200 px-4 py-1.5 rounded-full text-sm font-semibold">
              {t.badge}
            </span>
            <h1 className="mt-4 text-5xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-emerald-600 via-teal-500 to-sky-500 bg-clip-text text-transparent">
              {t.title}
            </h1>
            <p className="mt-3 text-lg text-slate-700 max-w-xl">{t.sub}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {t.animals.map((a, i) => (
                <span key={a.t} className={`px-3 py-1 rounded-full text-sm font-medium ${["bg-orange-100 text-orange-700", "bg-sky-100 text-sky-700", "bg-pink-100 text-pink-700", "bg-emerald-100 text-emerald-700"][i % 4]}`}>{a.t}</span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={t.donateHref} className="bg-pink-500 hover:bg-pink-600 shadow-lg shadow-pink-300/60 text-white font-bold px-7 py-3.5 rounded-full inline-flex items-center gap-2">
                <Heart className="h-5 w-5" /> {t.cta}
              </Link>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="bg-white/80 hover:bg-white text-pink-600 border border-white px-5 py-3.5 rounded-full inline-flex items-center gap-2 font-semibold shadow-sm">
                <InstagramIcon className="h-5 w-5" /> Instagram
              </a>
              <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="bg-white/80 hover:bg-white text-[#1877F2] border border-white px-4 py-3.5 rounded-full inline-flex items-center shadow-sm">
                <FacebookIcon className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-emerald-300 via-sky-300 to-pink-200 opacity-70 blur-xl" />
            <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden border-4 border-white shadow-xl">
              <Image src="/images/sheep-farm.jpeg" alt="Vegan Farm" fill priority sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-tr from-white/30 via-transparent to-sky-200/20" />
            </div>
          </div>
        </section>

        {/* Bento: intro + animals */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`${GLASS} col-span-2 p-6 sm:p-8 flex flex-col justify-center`}>
            <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">{t.animalsH}</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold text-emerald-800">{t.introH}</h2>
            <p className="mt-3 text-slate-700 leading-relaxed">{t.introP}</p>
          </div>
          <AnimalTile a={t.animals[0]} />
          <AnimalTile a={t.animals[1]} />
          <AnimalTile a={t.animals[2]} />
          <AnimalTile a={t.animals[3]} />
          <div className="col-span-2 rounded-3xl p-6 bg-gradient-to-br from-pink-400 via-pink-500 to-orange-300 text-white flex flex-col justify-center shadow-lg shadow-pink-200">
            <h3 className="text-xl font-bold">{t.ctaH}</h3>
            <p className="text-pink-50 text-sm mt-1">{t.ctaP}</p>
            <Link href={t.donateHref} className="mt-4 self-start bg-white text-pink-600 font-bold px-6 py-2.5 rounded-full hover:bg-pink-50">{t.donate}</Link>
          </div>
        </section>

        {/* Gallery */}
        <section className={`${GLASS} p-4 sm:p-5`}>
          <h2 className="text-lg font-bold mb-3 flex items-center gap-2 text-emerald-800"><span className="h-5 w-1.5 rounded bg-orange-300" /> {t.galleryH}</h2>
          <FarmGallery photos={FARM_PHOTOS} alt={t.galleryAlt} />
        </section>

        {/* Media + social */}
        <section className="grid lg:grid-cols-3 gap-4">
          <a href={FARM_ARTICLE} target="_blank" rel="noopener noreferrer" className={`${GLASS} lg:col-span-2 group grid sm:grid-cols-2 overflow-hidden hover:bg-white/80 transition-colors`}>
            <div className="relative aspect-video sm:aspect-auto sm:min-h-[220px]">
              <Image src="/video/our-work-poster.jpg" alt="" fill sizes="(min-width:640px) 400px, 100vw" className="object-cover" />
              <span className="absolute inset-0 flex items-center justify-center bg-emerald-900/20">
                <PlayCircle className="h-16 w-16 text-white drop-shadow" />
              </span>
            </div>
            <div className="p-5 sm:p-6 flex flex-col justify-center">
              <span className="text-sky-600 text-xs font-bold uppercase tracking-widest">Popaganda · {t.videoH}</span>
              <h3 className="text-xl font-bold mt-2 text-emerald-900">{t.videoT}</h3>
              <p className="text-slate-600 text-sm mt-2">{t.videoP}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-pink-600 font-semibold">{t.videoBtn} <ExternalLink className="h-4 w-4" /></span>
            </div>
          </a>
          <div className={`${GLASS} p-6 flex flex-col justify-center`}>
            <h3 className="text-xl font-bold text-emerald-900">{t.socialH}</h3>
            <p className="text-slate-600 text-sm mt-1">{t.socialP}</p>
            <div className="mt-4 flex flex-col gap-3">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-full font-semibold inline-flex items-center justify-center gap-2">
                <InstagramIcon className="h-5 w-5" /> @veganfarm.gr
              </a>
              <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-sky-50 text-[#1877F2] border border-sky-100 px-5 py-3 rounded-full font-semibold inline-flex items-center justify-center gap-2">
                <FacebookIcon className="h-5 w-5" /> Facebook
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
