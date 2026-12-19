import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, ArrowRight } from "lucide-react";
import { actions, type ActionStatus } from "@/data/actions";
import { FACEBOOK_GROUP } from "@/data/site";
import FacebookIcon from "@/components/FacebookIcon";

const COPY = {
  el: {
    badge: "Δράσεις",
    h1: "Οι Δράσεις μας",
    sub: "Εκδηλώσεις, μπαζάρ και διασώσεις: δείτε τι κάνουμε και πώς μπορείτε να συμμετέχετε.",
    groups: { current: "Επερχόμενες & Συνεχιζόμενες", past: "Προηγούμενες" },
    fbTitle: "Όλα τα νέα στο Facebook",
    fbText: "Ακολουθήστε την ομάδα μας για φωτογραφίες, ανακοινώσεις και νέες δράσεις.",
    fbBtn: "Η ομάδα μας στο Facebook",
    programs: "Δες τα Προγράμματά μας",
    programsHref: "/projects",
  },
  en: {
    badge: "Actions",
    h1: "Our Actions",
    sub: "Events, bazaars and rescues: see what we do and how you can take part.",
    groups: { current: "Upcoming & Ongoing", past: "Past" },
    fbTitle: "All the news on Facebook",
    fbText: "Follow our group for photos, announcements and new actions.",
    fbBtn: "Our Facebook group",
    programs: "See our Programs",
    programsHref: "/en/projects",
  },
};

const GROUPS: { key: "current" | "past"; statuses: ActionStatus[]; cols: string; imgH: string }[] = [
  { key: "current", statuses: ["upcoming", "ongoing"], cols: "grid-cols-1 md:grid-cols-2", imgH: "h-80 sm:h-96" },
  { key: "past", statuses: ["past"], cols: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3", imgH: "h-72" },
];

export default function ActionsView({ locale }: { locale: "el" | "en" }) {
  const t = COPY[locale];
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative text-white py-10 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/images/goat-handfed.jpeg" alt="" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-green-950/70" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-green-500/30 border border-green-400/40 text-green-100 text-xs font-semibold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
            {t.badge}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold mb-4">{t.h1}</h1>
          <p className="text-green-100 max-w-xl mx-auto">{t.sub}</p>
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {GROUPS.map(({ key, statuses, cols, imgH }) => {
            const items = actions.filter((a) => statuses.includes(a.status));
            if (items.length === 0) return null;
            return (
              <div key={key}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{t.groups[key]}</h2>
                <div className={`grid ${cols} gap-8`}>
                  {items.map((a) => {
                    const text = a[locale];
                    return (
                      <article key={a.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
                        <div className={`relative ${imgH} bg-green-950`}>
                          <Image src={a.image} alt="" fill className="object-cover blur-xl scale-110 opacity-50" />
                          <Image src={a.image} alt={text.title} fill className="object-contain" />
                        </div>
                        <div className="p-6 flex flex-col flex-1">
                          <h3 className="font-bold text-gray-900 text-lg mb-2">{text.title}</h3>
                          <p className="text-gray-500 text-sm mb-4 flex-1">{text.desc}</p>
                          {text.when && (
                            <p className="flex items-center gap-2 text-sm text-gray-600"><Calendar className="h-4 w-4 text-green-600 shrink-0" />{text.when}</p>
                          )}
                          {text.where && (
                            <p className="flex items-center gap-2 text-sm text-gray-600 mt-1"><MapPin className="h-4 w-4 text-green-600 shrink-0" />{text.where}</p>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-10">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <span className="text-orange-500 font-semibold text-sm uppercase tracking-wide">{locale === "el" ? "Επερχόμενο" : "Upcoming"}</span>
          <h2 className="text-2xl font-bold text-gray-900 mt-1 mb-2">Vegan Life Christmas Bazaar</h2>
          <p className="text-gray-600 mb-6">
            {locale === "el"
              ? "Κυριακή 20/12 από τις 14:00 θα είμαστε κι εμείς στο Vegan Life Christmas Bazaar, Έλλης 8, Καλλιθέα."
              : "Sunday 20/12 from 14:00 we will be at the Vegan Life Christmas Bazaar, Ellis 8, Kallithea."}
          </p>
          <div className="flex justify-center">
            <iframe
              src="https://www.facebook.com/plugins/post.php?href=https%3A%2F%2Fwww.facebook.com%2Fpermalink.php%3Fstory_fbid%3Dpfbid02dk2qtvnhYA2jhvpEMWYLCMc9iCh3EE8A53SDM6BRdjfoKgqfMmKUQCwqREWUXqzwl%26id%3D100078319188313&show_text=true&width=500"
              title="Facebook post"
              width="500"
              height="700"
              style={{ border: "none", overflow: "hidden", maxWidth: "100%" }}
              scrolling="no"
              loading="lazy"
              allowFullScreen
              allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            />
          </div>
        </div>
      </section>

      <section className="py-10 bg-green-50 border-t border-green-100">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">{t.fbTitle}</h2>
          <p className="text-gray-500 mb-6">{t.fbText}</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={FACEBOOK_GROUP} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#1877F2] hover:bg-[#1465cf] text-white font-semibold px-6 py-3 rounded-full transition-colors">
              <FacebookIcon className="h-5 w-5" /> {t.fbBtn}
            </a>
            <Link href={t.programsHref} className="inline-flex items-center justify-center gap-2 border-2 border-green-600 text-green-700 hover:bg-green-600 hover:text-white font-semibold px-6 py-3 rounded-full transition-colors">
              {t.programs} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
