import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";
import NewsletterForm from "@/components/NewsletterForm";
import FacebookIcon from "@/components/FacebookIcon";
import InstagramIcon from "@/components/InstagramIcon";
import { FACEBOOK_GROUP, INSTAGRAM } from "@/data/site";
import ActionsCarousel from "@/components/ActionsCarousel";
import SupportBanner from "@/components/SupportBanner";
import OurWorkVideo from "@/components/OurWorkVideo";

const campaigns = [
  {
    id: 1,
    title: "Κτηνιατρικό Ταμείο Αδέσποτων",
    description: "Στειρώσεις, εμβολιασμοί και επείγουσες χειρουργικές επεμβάσεις για αδέσποτα ζώα του Ζωγράφου.",
    image: "/images/cat-orange-cone.jpg",
    category: "Κτηνιατρική",
    urgent: true,
  },
  {
    id: 2,
    title: "Vegan Αγρόκτημα Κοινότητας",
    description: "Δημιουργία βιώσιμου αγροκτήματος για εκπαίδευση παιδιών και παραγωγή τροφίμων για τη γειτονιά.",
    image: "/images/sheep-rescued.jpg",
    category: "Αγρόκτημα",
    urgent: false,
  },
  {
    id: 7,
    title: "Υποδομή Φιλοξενίας Σκύλων — ΕΠΕΙΓΟΝ",
    description: "Χρειαζόμαστε €5.000 ακόμα για να ολοκληρώσουμε την κατασκευή χώρου φιλοξενίας σκύλων προς υιοθεσία. Έχουμε ήδη δώσει €10.000!",
    image: "/images/dog-happy.jpg",
    category: "Υποδομή",
    urgent: true,
  },
];

const whyUs = [
  "Καταχωρημένη ΜΚΟ στην Ελλάδα",
  "Δράση από το 2019, ΜΚΟ από το 2023",
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative text-white overflow-hidden min-h-[370px] sm:min-h-[458px] flex items-center">
        {/* Background collage — 4 real rescued animals */}
        <div className="absolute inset-0 grid grid-cols-2 sm:grid-cols-4">
          {[
            { src: "/images/pigs-farm.jpeg", alt: "Διασωσμένα χοιρινά από παράνομο εκτροφείο" },
            { src: "/images/goats-shelter.jpeg", alt: "Διασωσμένες κατσίκες από φωτιά" },
            { src: "/images/dog-happy.jpg", alt: "Διασωσμένος σκύλος" },
            { src: "/images/kittens-carrier.jpg", alt: "Διασωσμένα γατάκια" },
          ].map((img, i) => (
            <div key={i} className="relative overflow-hidden">
              <Image src={img.src} alt={img.alt} fill className="object-cover" priority={i < 2} />
            </div>
          ))}
        </div>

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-green-950/70" />

        {/* Text overlay */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-11 text-center">
          <span className="inline-block bg-green-500/30 border border-green-400/40 text-green-100 text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-wide">
            ΜΚΟ · Ζωγράφου, Αθήνα
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Κάθε Ζώο{" "}
            <span className="text-orange-400">Αξίζει Αγάπη</span>{" "}
            και Φροντίδα
          </h1>
          <p className="text-lg sm:text-xl text-green-100 mb-8 leading-relaxed max-w-2xl mx-auto">
            Η ΜΚΟ Αδεσποτάκια Ζωγράφου – Vegan Farm Αττικής περισυλλέγει και φροντίζει αδέσποτα ζώα
            στον Ζωγράφου Αθήνας. Υιοθεσίες, κτηνιατρική φροντίδα, και βιώσιμο αγρόκτημα
            για μια καλύτερη κοινότητα.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/donate" className="bg-pink-500 text-white hover:bg-pink-600 font-bold px-8 py-4 rounded-full text-lg text-center transition-colors">
              Κάνε Δωρεά
            </Link>
            <Link href="/actions" className="border-2 border-white text-white hover:bg-white/10 font-semibold px-8 py-4 rounded-full text-lg text-center transition-colors">
              Δες τις Δράσεις
            </Link>
            <div className="flex gap-3 justify-center">
              <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="bg-white text-[#1877F2] hover:bg-green-50 rounded-full w-14 h-14 flex items-center justify-center transition-colors">
                <FacebookIcon className="h-7 w-7" />
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="bg-white text-pink-600 hover:bg-green-50 rounded-full w-14 h-14 flex items-center justify-center transition-colors">
                <InstagramIcon className="h-7 w-7" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <ActionsCarousel locale="el" />

      {/* Mission */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-green-600 font-semibold text-sm uppercase tracking-wide">Η Αποστολή μας</span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Αδέσποτα με Αξιοπρέπεια,<br />Κοινότητα με Συνείδηση
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Στον Ζωγράφου, αδέσποτα ζώα ζουν στους δρόμους χωρίς φροντίδα.
                Εμείς τα περισυλλέγουμε, τα θεραπεύουμε και βρίσκουμε ζεστά σπίτια για αυτά.
                Παράλληλα, το Vegan Farm μας εκπαιδεύει την κοινότητα στη βιώσιμη αγροτική ζωή
                χωρίς εκμετάλλευση ζώων.
              </p>
              <ul className="space-y-3 mb-8">
                {whyUs.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-full transition-colors">
                Μάθε Περισσότερα <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden h-48 relative">
                <Image src="/images/founder-with-lamb.jpeg" alt="Ιδρύτρια με αρνάκι" fill className="object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden h-48 relative mt-8">
                <Image src="/images/cat-garden.jpeg" alt="Γάτα στον κήπο" fill className="object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden h-48 relative">
                <Image src="/images/goat-handfed.jpeg" alt="Κατσίκα στο αγρόκτημα" fill className="object-cover" />
              </div>
              <div className="rounded-3xl overflow-hidden h-48 relative mt-8">
                <Image src="/images/baby-goat.jpeg" alt="Μικρό κατσικάκι" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Campaigns */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-wide">Προγράμματα &amp; Εκστρατείες</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">Στήριξε τις Δράσεις μας</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Κάθε εκστρατεία έχει συγκεκριμένο στόχο και άμεσο αντίκτυπο στη ζωή αδέσποτων ζώων.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {campaigns.map((campaign) => {
              return (
                <div key={campaign.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                  <div className="h-48 relative">
                    <Image src={campaign.image} alt={campaign.title} fill className="object-cover" />
                    {campaign.urgent && (
                      <span className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                        ΕΠΕΙΓΟΝ
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full self-start mb-3">
                      {campaign.category}
                    </span>
                    <h3 className="font-bold text-gray-900 text-lg mb-2">{campaign.title}</h3>
                    <p className="text-gray-500 text-sm mb-4 flex-1">{campaign.description}</p>
                    <Link href={`/donate?campaign=${campaign.id}`} className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2.5 rounded-full text-sm text-center block transition-colors">
                      Στήριξε αυτό το Πρόγραμμα
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center mt-10">
            <Link href="/projects" className="inline-flex items-center gap-2 border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white font-semibold px-6 py-3 rounded-full transition-colors">
              Όλα τα Προγράμματα <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <OurWorkVideo locale="el" />

      <SupportBanner locale="el" />

      {/* Newsletter */}
      <section className="py-10 bg-green-50 border-t border-green-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Μείνε Ενημερωμένος</h2>
          <p className="text-gray-500 mb-6">
            Λάβε μηνιαίες ενημερώσεις για τα ζώα μας, τις εκστρατείες και τους τρόπους που μπορείς να βοηθήσεις.
          </p>
          <NewsletterForm />
          <p className="text-xs text-gray-400 mt-3">Χωρίς spam. Διαγραφή οποτεδήποτε.</p>
        </div>
      </section>
    </div>
  );
}
