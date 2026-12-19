import Link from "next/link";
import Image from "next/image";
import { Heart, Leaf, Users, Globe, ArrowRight, Award, Sprout, HandHeart, Mail } from "lucide-react";
import { FACEBOOK_GROUP } from "@/data/site";
import FacebookIcon from "@/components/FacebookIcon";

const COPY = {
  el: {
    eyebrow: "Σχετικά με εμάς",
    h1a: "Φροντίδα για κάθε ζώο,",
    h1b: "χωρίς εξαιρέσεις.",
    lead: "Είμαστε εθελοντές, γείτονες και αγωνιστές. Περισυλλέγουμε, φροντίζουμε και βρίσκουμε σπίτι σε αδέσποτα και διασωσμένα ζώα.",
    chips: ["Δράση από το 2019", "ΜΚΟ από το 2023"],
    donate: "Κάνε Δωρεά", donateHref: "/donate",
    storyLabel: "Η ιστορία μας",
    storyTitle: "Από μια γειτονιά, σε μια κοινότητα",
    storyText: "Από το 2019 δρούμε στον Ζωγράφου ως αυτοοργανωμένη συλλογικότητα. Το 2023 αποκτήσαμε επίσημη νομική υπόσταση ως ΜΚΟ, για να φτάσουμε πιο μακριά: στη διάσωση ζώων από φωτιές, πλημμύρες και παράνομα εκτροφεία, και σε ένα καταφύγιο όπου ζουν με αξιοπρέπεια.",
    milestones: [
      { year: "2019", text: "Ξεκινάμε ως αυτοοργανωμένη συλλογικότητα εθελοντών στον Ζωγράφου — τροφοδοσία και πρώτες στειρώσεις." },
      { year: "2023", text: "Επίσημη ίδρυση της ΜΚΟ Αδεσποτάκια Ζωγράφου – Vegan Farm Αττικής. Έναρξη κατασκευής υποδομής για σκύλους υιοθεσίας." },
    ],
    missionTitle: "Η Αποστολή μας",
    mission: "Να περισυλλέγουμε, να φροντίζουμε και να βρίσκουμε σπίτι στα αδέσποτα ζώα του Ζωγράφου. Παράλληλα, να χτίζουμε μια βιώσιμη, vegan κοινότητα μέσα από εκπαίδευση, αγρόκτημα και συλλογική δράση.",
    visionTitle: "Το Όραμά μας",
    vision: "Μια γειτονιά όπου κανένα ζώο δεν πεινάει ή υποφέρει, και κάθε κάτοικος έχει πρόσβαση σε φρέσκα, βιολογικά λαχανικά. Ένας κόσμος χωρίς εκμετάλλευση ζώων και με σεβασμό στη φύση.",
    doLabel: "Τι κάνουμε", doTitle: "Τέσσερις τρόποι να προστατεύουμε ζωές", doMore: "Δες όλα τα προγράμματα", doHref: "/projects",
    pillars: [
      { title: "Διασώσεις", desc: "Ζώα από φωτιές, πλημμύρες, κακοποίηση και παράνομα εκτροφεία.", image: "/images/pigs-farm.jpeg" },
      { title: "Κτηνιατρική φροντίδα", desc: "Στειρώσεις, εμβολιασμοί και επείγουσες επεμβάσεις.", image: "/images/cat-orange-cone.jpg" },
      { title: "Υιοθεσίες", desc: "Ασφαλής φιλοξενία μέχρι να βρεθεί μια οικογένεια.", image: "/images/dog-happy.jpg" },
      { title: "Vegan αγρόκτημα", desc: "Μόνιμο σπίτι για ζώα πρώην παραγωγής.", image: "/images/sheep-rescued.jpg" },
    ],
    valuesLabel: "Τι πιστεύουμε",
    values: [
      { icon: Leaf, title: "Βιωσιμότητα", desc: "Ζούμε και δρούμε σε αρμονία με τη φύση, προστατεύοντας τα οικοσυστήματα." },
      { icon: Heart, title: "Συμπόνια", desc: "Αγάπη για τα ζώα, τους ανθρώπους και τον πλανήτη καθοδηγεί κάθε μας απόφαση." },
      { icon: Users, title: "Κοινότητα", desc: "Δουλεύουμε μαζί με τους κατοίκους του Ζωγράφου για κοινό καλό." },
      { icon: Globe, title: "Δικαιοσύνη", desc: "Παλεύουμε για ίση πρόσβαση σε υγιεινή τροφή και σεβασμό στα ζώα." },
    ],
    awardLabel: "Αναγνώριση",
    awardTitle: "Βράβευση «Ηρωικές Καρδιές» 2025",
    awardAlt: "Βράβευση από Υπουργείο Εσωτερικών",
    award1: "Ο φορέας μας Vegan Farm Animal Liberation βραβεύτηκε από την Ειδική Γραμματεία για την Προστασία Ζώων Συντροφιάς του Υπουργείου Εσωτερικών, στην 1η Επίσημη Εκδήλωση «Ηρωικές Καρδιές».",
    award2: "Η εκδήλωση πραγματοποιήθηκε στις 5 Δεκεμβρίου 2025 στο Συνεδριακό Κέντρο Εθνικής Ασφαλιστικής, Λεωφόρος Συγγρού 103, Αθήνα — Παγκόσμια Ημέρα Εθελοντή.",
    joinLabel: "Γίνε μέρος της αποστολής",
    joinTitle: "Πώς μπορείς να βοηθήσεις",
    join: [
      { icon: "donate", title: "Στήριξε οικονομικά", desc: "Κάθε δωρεά πάει στη φροντίδα και τη στέγαση των ζώων μας.", cta: "Κάνε Δωρεά", href: "/donate" },
      { icon: "mail", title: "Έλα στην ομάδα", desc: "Θες να εθελοντεύσεις ή να συνεργαστείς; Στείλε μας μήνυμα.", cta: "Επικοινωνία", href: "/contact" },
      { icon: "fb", title: "Ακολούθησέ μας", desc: "Νέα, εκδηλώσεις και φωτογραφίες από τα ζώα μας στην ομάδα μας.", cta: "Facebook", href: FACEBOOK_GROUP },
    ],
  },
  en: {
    eyebrow: "About us",
    h1a: "Care for every animal,",
    h1b: "without exceptions.",
    lead: "We are volunteers, neighbours and advocates. We rescue, care for and find homes for stray and rescued animals.",
    chips: ["Active since 2019", "NGO since 2023"],
    donate: "Donate", donateHref: "/en/donate",
    storyLabel: "Our story",
    storyTitle: "From a neighbourhood to a community",
    storyText: "Since 2019 we have been active in Zografou as a self-organised collective. In 2023 we gained official legal status as an NGO, so we could go further: rescuing animals from fires, floods and illegal farms, and giving them a sanctuary where they live with dignity.",
    milestones: [
      { year: "2019", text: "We begin as a self-organised volunteer collective in Zografou — feeding strays and first sterilizations." },
      { year: "2023", text: "Official NGO registration: Zografou Strays – Vegan Farm Attica. Dog adoption shelter construction begins." },
    ],
    missionTitle: "Our Mission",
    mission: "To rescue, care for, and find homes for stray animals in Zografou. At the same time, to build a sustainable, vegan community through education, farming, and collective action.",
    visionTitle: "Our Vision",
    vision: "A neighbourhood where no animal goes hungry or suffers, and every resident has access to fresh, organic vegetables. A world free of animal exploitation and respectful of nature.",
    doLabel: "What we do", doTitle: "Four ways we protect lives", doMore: "See all programs", doHref: "/en/projects",
    pillars: [
      { title: "Rescues", desc: "Animals from fires, floods, abuse and illegal farms.", image: "/images/pigs-farm.jpeg" },
      { title: "Veterinary care", desc: "Sterilizations, vaccinations and emergency surgeries.", image: "/images/cat-orange-cone.jpg" },
      { title: "Adoptions", desc: "Safe shelter until a family is found.", image: "/images/dog-happy.jpg" },
      { title: "Vegan farm", desc: "A permanent home for former farm animals.", image: "/images/sheep-rescued.jpg" },
    ],
    valuesLabel: "What we believe",
    values: [
      { icon: Leaf, title: "Sustainability", desc: "We live and act in harmony with nature, protecting ecosystems for future generations." },
      { icon: Heart, title: "Compassion", desc: "Love for animals, people, and the planet guides every decision we make." },
      { icon: Users, title: "Community", desc: "We work together with Zografou residents for the common good." },
      { icon: Globe, title: "Justice", desc: "We fight for equal access to healthy food and respect for all living beings." },
    ],
    awardLabel: "Recognition",
    awardTitle: "\"Heroic Hearts\" Award 2025",
    awardAlt: "Award from the Ministry of Interior",
    award1: "Our organisation Vegan Farm Animal Liberation was honoured by the Special Secretariat for the Protection of Companion Animals of the Greek Ministry of Interior at the 1st Official \"Heroic Hearts\" Ceremony.",
    award2: "The ceremony took place on 5 December 2025 at the National Insurance Conference Centre, 103 Syngrou Avenue, Athens — World Volunteer Day.",
    joinLabel: "Be part of the mission",
    joinTitle: "How you can help",
    join: [
      { icon: "donate", title: "Support financially", desc: "Every donation goes to the care and shelter of our animals.", cta: "Donate", href: "/en/donate" },
      { icon: "mail", title: "Join the team", desc: "Want to volunteer or collaborate? Send us a message.", cta: "Contact us", href: "/en/contact" },
      { icon: "fb", title: "Follow us", desc: "News, events and photos of our animals in our group.", cta: "Facebook", href: FACEBOOK_GROUP },
    ],
  },
};

export default function AboutView({ locale }: { locale: "el" | "en" }) {
  const t = COPY[locale];
  return (
    <div>
      {/* Hero: split editorial */}
      <section className="bg-green-950 text-white">
        <div className="grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-6 sm:px-10 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12 py-12 lg:py-16 order-2 lg:order-1">
            <span className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-4">{t.eyebrow}</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-[1.1] mb-5">
              {t.h1a}<br /><span className="text-orange-400">{t.h1b}</span>
            </h1>
            <p className="text-green-100 text-lg max-w-xl mb-6">{t.lead}</p>
            <div className="flex flex-wrap gap-2 mb-8">
              {t.chips.map((c) => (
                <span key={c} className="border border-white/30 text-green-50 text-sm font-medium px-4 py-1.5 rounded-full">{c}</span>
              ))}
            </div>
            <div>
              <Link href={t.donateHref} className="inline-flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white font-bold px-8 py-3.5 rounded-full transition-colors">
                {t.donate} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="relative min-h-[320px] lg:min-h-[480px] order-1 lg:order-2">
            <Image src="/images/founder-with-lamb.jpeg" alt="" fill priority className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-5 gap-10 items-center">
          <div className="lg:col-span-3">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">{t.storyLabel}</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">{t.storyTitle}</h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">{t.storyText}</p>
            <div className="grid sm:grid-cols-2 gap-4">
              {t.milestones.map((m) => (
                <div key={m.year} className="border-l-4 border-orange-400 bg-orange-50 rounded-r-xl p-4">
                  <p className="text-3xl font-extrabold text-orange-500 leading-none mb-2">{m.year}</p>
                  <p className="text-gray-700 text-sm">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-2 gap-3">
            <div className="relative h-64 rounded-3xl overflow-hidden"><Image src="/images/lamb-feeding.jpeg" alt="" fill className="object-cover" sizes="25vw" /></div>
            <div className="relative h-64 rounded-3xl overflow-hidden mt-8"><Image src="/images/cat-garden.jpeg" alt="" fill className="object-cover" sizes="25vw" /></div>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-6">
          <div className="bg-green-800 text-white rounded-3xl p-8">
            <Sprout className="h-8 w-8 text-green-300 mb-4" />
            <h2 className="text-2xl font-bold mb-3">{t.missionTitle}</h2>
            <p className="text-green-100 leading-relaxed">{t.mission}</p>
          </div>
          <div className="bg-orange-100 text-gray-900 rounded-3xl p-8">
            <Globe className="h-8 w-8 text-orange-500 mb-4" />
            <h2 className="text-2xl font-bold mb-3">{t.visionTitle}</h2>
            <p className="text-gray-700 leading-relaxed">{t.vision}</p>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
            <div>
              <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">{t.doLabel}</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">{t.doTitle}</h2>
            </div>
            <Link href={t.doHref} className="inline-flex items-center gap-2 text-green-700 font-semibold hover:text-green-800">
              {t.doMore} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {t.pillars.map((p) => (
              <Link key={p.title} href={t.doHref} className="group relative h-72 sm:h-80 rounded-3xl overflow-hidden">
                <Image src={p.image} alt="" fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="(min-width: 1024px) 25vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-green-950/90 via-green-950/30 to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <h3 className="font-bold text-lg sm:text-xl mb-1">{p.title}</h3>
                  <p className="text-green-100 text-sm hidden sm:block">{p.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">{t.valuesLabel}</span>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 mt-6">
            {t.values.map((v) => {
              const Icon = v.icon;
              return (
                <div key={v.title} className="flex gap-4">
                  <div className="bg-green-100 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0">
                    <Icon className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{v.title}</h3>
                    <p className="text-gray-500 text-sm">{v.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Award */}
      <section className="py-12 bg-green-950 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-2 max-w-[260px] mx-auto w-full rounded-2xl overflow-hidden border border-white/20 shadow-xl bg-white">
            <Image src="/images/award-ministry.jpeg" alt={t.awardAlt} width={576} height={1024} className="w-full h-auto" />
          </div>
          <div className="md:col-span-3">
            <div className="flex items-center gap-2 text-orange-400 font-semibold text-sm uppercase tracking-widest mb-3">
              <Award className="h-5 w-5" /> {t.awardLabel}
            </div>
            <h2 className="text-3xl font-bold mb-4">{t.awardTitle}</h2>
            <p className="text-green-100 leading-relaxed mb-3">{t.award1}</p>
            <p className="text-green-200 text-sm">{t.award2}</p>
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <span className="text-green-600 font-semibold text-sm uppercase tracking-widest">{t.joinLabel}</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">{t.joinTitle}</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {t.join.map((j) => {
              const external = j.href.startsWith("http");
              const Icon = j.icon === "donate" ? HandHeart : j.icon === "mail" ? Mail : null;
              const body = (
                <>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${j.icon === "fb" ? "bg-[#1877F2] text-white" : j.icon === "donate" ? "bg-pink-100 text-pink-600" : "bg-orange-100 text-orange-500"}`}>
                    {Icon ? <Icon className="h-7 w-7" /> : <FacebookIcon className="h-7 w-7" />}
                  </div>
                  <h3 className="font-bold text-gray-900 text-xl mb-2">{j.title}</h3>
                  <p className="text-gray-500 mb-5 flex-1">{j.desc}</p>
                  <span className="inline-flex items-center gap-2 font-semibold text-green-700 group-hover:gap-3 transition-all">{j.cta} <ArrowRight className="h-4 w-4" /></span>
                </>
              );
              const cls = "group bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-8 flex flex-col";
              return external ? (
                <a key={j.title} href={j.href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a>
              ) : (
                <Link key={j.title} href={j.href} className={cls}>{body}</Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
