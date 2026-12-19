const COPY = {
  el: { label: "Η Καθημερινότητά μας", title: "Στιγμές από το Έργο μας" },
  en: { label: "Our Daily Life", title: "Moments from Our Work" },
};

export default function OurWorkVideo({ locale }: { locale: "el" | "en" }) {
  const t = COPY[locale];
  return (
    <section className="py-10 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-6">
          <span className="text-green-600 font-semibold text-sm uppercase tracking-wide">{t.label}</span>
          <h2 className="text-3xl font-bold text-gray-900 mt-2">{t.title}</h2>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-lg bg-green-950 aspect-video">
          <video
            className="w-full h-full object-cover"
            src="/video/our-work.mp4"
            poster="/video/our-work-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={t.title}
          />
        </div>
      </div>
    </section>
  );
}
