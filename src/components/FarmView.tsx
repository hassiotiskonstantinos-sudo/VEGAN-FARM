import Link from "next/link";
import Image from "next/image";
import { Heart, PlayCircle, ExternalLink } from "lucide-react";
import FarmGallery from "@/components/FarmGallery";
import FarmLogoMark from "@/components/FarmLogoMark";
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

export default function FarmView({ locale }: { locale: "el" | "en" }) {
  const t = COPY[locale];
  return (
    <div className="bg-gray-100">
      {/* Hero */}
      <section className="bg-gradient-to-br from-green-800 via-green-700 to-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <FarmLogoMark className="h-16 w-auto bg-white rounded-2xl p-2 mb-5" />
            <span className="inline-block bg-white/20 px-4 py-1 rounded-full text-sm font-semibold tracking-wide">{t.badge}</span>
            <h1 className="text-5xl sm:text-6xl font-extrabold mt-4">{t.title}</h1>
            <p className="mt-4 text-lg sm:text-xl text-green-50 max-w-xl">{t.sub}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={t.donateHref} className="bg-pink-500 text-white hover:bg-pink-600 font-bold px-6 py-3 rounded-full inline-flex items-center gap-2">
                <Heart className="h-5 w-5" /> {t.cta}
              </Link>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="border-2 border-white/80 hover:bg-white/10 px-5 py-3 rounded-full font-semibold inline-flex items-center gap-2">
                <InstagramIcon className="h-5 w-5" /> Instagram
              </a>
              <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer" className="border-2 border-white/80 hover:bg-white/10 px-5 py-3 rounded-full font-semibold inline-flex items-center gap-2">
                <FacebookIcon className="h-5 w-5" /> Facebook
              </a>
            </div>
          </div>
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl ring-8 ring-white/30">
            <Image src="/images/vegan-farm-collage.jpeg" alt="Vegan Farm" fill priority sizes="(min-width:1024px) 600px, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      {/* Intro */}
      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-green-800">{t.introH}</h2>
          <p className="mt-4 text-lg text-gray-700 leading-relaxed">{t.introP}</p>
        </div>
      </section>

      {/* Animals */}
      <section className="pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-orange-300 pl-3">{t.animalsH}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.animals.map((a) => (
              <div key={a.t} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-200">
                <div className="relative aspect-[4/3]">
                  <Image src={`/images/${a.img}`} alt={a.t} fill sizes="(min-width:1024px) 300px, 100vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-lg text-green-700">{a.t}</h3>
                  <p className="text-gray-600 text-sm mt-1">{a.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-orange-300 pl-3">{t.galleryH}</h2>
          <FarmGallery photos={FARM_PHOTOS} alt={t.galleryAlt} />
        </div>
      </section>

      {/* Video / media */}
      <section className="pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-orange-300 pl-3">{t.videoH}</h2>
          <a href={FARM_ARTICLE} target="_blank" rel="noopener noreferrer" className="group grid md:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
            <div className="relative aspect-video md:aspect-auto md:min-h-[260px]">
              <Image src="/video/our-work-poster.jpg" alt="" fill sizes="(min-width:768px) 560px, 100vw" className="object-cover" />
              <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/35 transition-colors">
                <PlayCircle className="h-20 w-20 text-white drop-shadow" />
              </span>
            </div>
            <div className="p-6 sm:p-8 flex flex-col justify-center">
              <span className="text-orange-400 font-semibold text-sm uppercase tracking-wide">Popaganda</span>
              <h3 className="text-2xl font-bold text-gray-900 mt-2">{t.videoT}</h3>
              <p className="text-gray-600 mt-3">{t.videoP}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-pink-600 font-semibold">{t.videoBtn} <ExternalLink className="h-4 w-4" /></span>
            </div>
          </a>
        </div>
      </section>

      {/* Social */}
      <section className="pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 bg-green-800 text-white rounded-3xl py-8 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">{t.socialH}</h2>
            <p className="text-green-100 mt-2">{t.socialP}</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="bg-pink-500 hover:bg-pink-600 px-5 py-3 rounded-full font-semibold inline-flex items-center gap-2">
              <InstagramIcon className="h-5 w-5" /> @veganfarm.gr
            </a>
            <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer" className="bg-white text-[#1877F2] hover:bg-green-50 px-5 py-3 rounded-full font-semibold inline-flex items-center gap-2">
              <FacebookIcon className="h-5 w-5" /> Facebook
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-orange-100 text-green-900 rounded-3xl p-8 text-center border border-orange-200">
            <h2 className="text-2xl sm:text-3xl font-bold">{t.ctaH}</h2>
            <p className="mt-2 text-green-800">{t.ctaP}</p>
            <Link href={t.donateHref} className="mt-5 inline-block bg-pink-500 text-white font-bold px-8 py-3 rounded-full hover:bg-pink-600">{t.donate}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
