import Link from "next/link";
import Image from "next/image";
import { Heart, PlayCircle, ExternalLink, Wheat, Stethoscope, Home } from "lucide-react";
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

const HELP = {
  el: {
    h: "Πώς βοηθά η στήριξή σου",
    items: [
      { icon: Wheat, t: "Τροφή & νερό", d: "Καθημερινό φαγητό και σανός για όλα τα ζώα της φάρμας." },
      { icon: Stethoscope, t: "Κτηνιατρική φροντίδα", d: "Εξετάσεις, θεραπείες και φάρμακα για κάθε ζώο που τα χρειάζεται." },
      { icon: Home, t: "Καταφύγιο & στέγη", d: "Ασφαλείς, καθαροί χώροι για να ζουν ελεύθερα και ήσυχα." },
    ],
  },
  en: {
    h: "How your support helps",
    items: [
      { icon: Wheat, t: "Food & water", d: "Daily meals and hay for every animal on the farm." },
      { icon: Stethoscope, t: "Veterinary care", d: "Check-ups, treatments and medicine for every animal in need." },
      { icon: Home, t: "Shelter & housing", d: "Safe, clean spaces where they can live freely and in peace." },
    ],
  },
};

const SERIF = { fontFamily: "Georgia, 'Times New Roman', serif" } as const;

export default function FarmView({ locale }: { locale: "el" | "en" }) {
  const t = COPY[locale];
  const help = HELP[locale];
  const tints = ["bg-orange-100", "bg-sky-100", "bg-pink-100", "bg-emerald-100"];
  return (
    <div className="bg-[#fbf6ee] text-stone-800">
      {/* Full-bleed hero */}
      <section className="relative min-h-[520px] lg:min-h-[640px] flex items-end">
        <Image src="/images/lamb-feeding.jpeg" alt="" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/85 via-emerald-950/30 to-transparent" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
          <span className="inline-block bg-orange-300 text-orange-950 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">{t.badge}</span>
          <h1 style={SERIF} className="mt-4 text-5xl sm:text-7xl lg:text-8xl font-bold text-white leading-[0.95] max-w-3xl">{t.title}</h1>
          <p className="mt-4 text-lg sm:text-xl text-emerald-50 max-w-xl">{t.sub}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={t.donateHref} className="bg-pink-500 hover:bg-pink-600 text-white font-bold px-8 py-4 rounded-full inline-flex items-center gap-2 text-lg shadow-lg shadow-pink-900/30">
              <Heart className="h-5 w-5" /> {t.cta}
            </Link>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="bg-white/90 hover:bg-white text-pink-600 px-6 py-4 rounded-full inline-flex items-center gap-2 font-semibold">
              <InstagramIcon className="h-5 w-5" /> Instagram
            </a>
            <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="bg-white/90 hover:bg-white text-[#1877F2] px-5 py-4 rounded-full inline-flex items-center">
              <FacebookIcon className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-10 sm:py-14">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 style={SERIF} className="text-3xl sm:text-5xl font-bold text-emerald-900">{t.introH}</h2>
          <p className="mt-4 text-lg text-stone-700 leading-relaxed">{t.introP}</p>
        </div>
      </section>

      {/* Meet the residents — arched portraits */}
      <section className="pb-10 sm:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 style={SERIF} className="text-2xl sm:text-4xl font-bold text-emerald-900 text-center mb-8">{t.animalsH}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-8">
            {t.animals.map((a, i) => (
              <div key={a.t} className="text-center">
                <div className={`relative aspect-[3/4] rounded-t-[999px] rounded-b-3xl overflow-hidden ${tints[i % 4]} ring-4 ring-white shadow-lg`}>
                  <Image src={`/images/${a.img}`} alt={a.t} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" />
                </div>
                <h3 style={SERIF} className="mt-4 text-xl sm:text-2xl font-bold text-emerald-900">{a.t}</h3>
                <p className="text-sm text-stone-600 mt-1 px-2">{a.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How support helps */}
      <section className="bg-emerald-800 text-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 style={SERIF} className="text-2xl sm:text-4xl font-bold text-center mb-8">{help.h}</h2>
          <div className="grid md:grid-cols-3 gap-5">
            {help.items.map((it, i) => (
              <div key={it.t} className="bg-white/10 rounded-3xl p-6 border border-white/15">
                <span className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${["bg-orange-300 text-orange-900", "bg-sky-300 text-sky-900", "bg-pink-300 text-pink-900"][i]}`}>
                  <it.icon className="h-6 w-6" />
                </span>
                <h3 style={SERIF} className="mt-4 text-xl font-bold">{it.t}</h3>
                <p className="mt-1 text-emerald-50/90 text-sm">{it.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href={t.donateHref} className="bg-pink-500 hover:bg-pink-600 text-white font-bold px-8 py-3.5 rounded-full inline-flex items-center gap-2">
              <Heart className="h-5 w-5" /> {t.donate}
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-10 sm:py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 style={SERIF} className="text-2xl sm:text-4xl font-bold text-emerald-900 text-center mb-6">{t.galleryH}</h2>
          <FarmGallery photos={FARM_PHOTOS} alt={t.galleryAlt} />
        </div>
      </section>

      {/* Story + social */}
      <section className="pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-3 gap-5">
          <a href={FARM_ARTICLE} target="_blank" rel="noopener noreferrer" className="lg:col-span-2 group grid sm:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
            <div className="relative aspect-video sm:aspect-auto sm:min-h-[240px]">
              <Image src="/video/our-work-poster.jpg" alt="" fill sizes="(min-width:640px) 400px, 100vw" className="object-cover" />
              <span className="absolute inset-0 flex items-center justify-center bg-emerald-900/20">
                <PlayCircle className="h-16 w-16 text-white drop-shadow" />
              </span>
            </div>
            <div className="p-6 flex flex-col justify-center">
              <span className="text-sky-600 text-xs font-bold uppercase tracking-widest">Popaganda · {t.videoH}</span>
              <h3 style={SERIF} className="text-xl sm:text-2xl font-bold mt-2 text-emerald-900">{t.videoT}</h3>
              <p className="text-stone-600 text-sm mt-2">{t.videoP}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-pink-600 font-semibold">{t.videoBtn} <ExternalLink className="h-4 w-4" /></span>
            </div>
          </a>
          <div className="bg-orange-200 rounded-3xl p-6 flex flex-col justify-center">
            <h3 style={SERIF} className="text-2xl font-bold text-orange-950">{t.socialH}</h3>
            <p className="text-orange-900/80 text-sm mt-1">{t.socialP}</p>
            <div className="mt-4 flex flex-col gap-3">
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-full font-semibold inline-flex items-center justify-center gap-2">
                <InstagramIcon className="h-5 w-5" /> @veganfarm.gr
              </a>
              <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-orange-50 text-[#1877F2] px-5 py-3 rounded-full font-semibold inline-flex items-center justify-center gap-2">
                <FacebookIcon className="h-5 w-5" /> Facebook
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
