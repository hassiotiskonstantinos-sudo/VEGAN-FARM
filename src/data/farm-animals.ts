export type Species = "sheep" | "goats" | "pigs";
type L = { el: string; en: string };

export type FarmAnimal = {
  slug: string;
  species: Species;
  /** TODO(owner): real name of the animal. Nothing is rendered while this is empty. */
  name?: L;
  /** TODO(owner): when/how the animal arrived. Nothing is rendered while this is empty. */
  arrived?: L;
  /** TODO(owner): one line shown on the card. */
  shortStory?: L;
  /** TODO(owner): longer story shown in the photo viewer. */
  story?: L;
  photos: { src: string; alt: L; position?: string }[];
};

export const SPECIES_LABEL: Record<Species, L> = {
  sheep: { el: "Πρόβατα", en: "Sheep" },
  goats: { el: "Κατσίκια", en: "Goats" },
  pigs: { el: "Γουρούνια", en: "Pigs" },
};

// Add a new animal by adding one entry here.
export const farmAnimals: FarmAnimal[] = [
  {
    slug: "sheep-pink-wall",
    species: "sheep",
    photos: [{ src: "/images/sheep-farm.jpeg", position: "60% 65%", alt: { el: "Δύο πρόβατα ακουμπούν σε έναν ροζ τοίχο, πάνω σε σανό", en: "Two sheep leaning against a pink wall on a bed of hay" } }],
  },
  {
    slug: "goats-shelter",
    species: "goats",
    photos: [{ src: "/images/goats-shelter.jpeg", position: "55% 45%", alt: { el: "Κατσίκες με κέρατα τρώνε σανό από ταΐστρα στο υπόστεγο", en: "Horned goats eating hay from a feeder in the shelter" } }],
  },
  {
    slug: "pigs-farm",
    species: "pigs",
    photos: [{ src: "/images/pigs-farm.jpeg", position: "40% 55%", alt: { el: "Ένα ροζ και ένα μαύρο γουρούνι ψάχνουν τροφή στο χώμα", en: "A pink and a black pig foraging in the soil" } }],
  },
  {
    slug: "goat-handfed",
    species: "goats",
    photos: [{ src: "/images/goat-handfed.jpeg", position: "50% 35%", alt: { el: "Μικρή γκρίζα κατσίκα τρώει σπόρους από ανοιχτή παλάμη", en: "A young grey goat eating seeds from an open hand" } }],
  },
  {
    slug: "sheep-blue-mark",
    species: "sheep",
    photos: [{ src: "/images/sheep-rescued.jpg", position: "50% 45%", alt: { el: "Πρόβατο με κόκκινο κολάρο και μπλε σημάδι στο μαλλί στέκεται πάνω στο άχυρο", en: "A sheep with a red collar and a blue mark on its wool standing on straw" } }],
  },
  {
    slug: "lamb-hay",
    species: "sheep",
    photos: [{ src: "/images/lamb-hay.jpeg", position: "40% 55%", alt: { el: "Λευκό αρνί στέκεται δίπλα σε δέματα σανού", en: "A white lamb standing beside bales of hay" } }],
  },
];

export const galleryPhotos: { src: string; position?: string; alt: L; className: string }[] = [
  { src: "/images/lamb-feeding.jpeg", position: "50% 55%", alt: { el: "Αρνί πίνει νερό δίπλα σε ένα μεγαλύτερο πρόβατο", en: "A lamb drinking water beside a larger sheep" }, className: "col-span-2 row-span-2 md:col-span-4 md:row-span-3" },
  { src: "/images/baby-goat.jpeg", position: "50% 55%", alt: { el: "Μικρό κατσικάκι ανάμεσα σε σανό", en: "A small kid goat among hay" }, className: "row-span-2 md:col-span-2 md:row-span-3" },
  { src: "/images/founder-with-lamb.jpeg", position: "50% 30%", alt: { el: "Εθελόντρια κρατά αγκαλιά ένα λευκό αρνί", en: "A volunteer holding a white lamb in her arms" }, className: "md:col-span-2 md:row-span-2" },
  { src: "/images/sheep-farm.jpeg", position: "60% 65%", alt: { el: "Δύο πρόβατα ακουμπούν σε έναν ροζ τοίχο", en: "Two sheep leaning against a pink wall" }, className: "md:col-span-2 md:row-span-2" },
  { src: "/images/goats-shelter.jpeg", position: "55% 45%", alt: { el: "Κατσίκες στο υπόστεγο της φάρμας", en: "Goats in the farm shelter" }, className: "md:col-span-2 md:row-span-2" },
  { src: "/images/pigs-farm.jpeg", position: "40% 55%", alt: { el: "Γουρούνια στο χώμα της φάρμας", en: "Pigs in the farm soil" }, className: "md:col-span-3 md:row-span-2" },
  { src: "/images/goat-handfed.jpeg", position: "50% 35%", alt: { el: "Κατσίκα τρώει από το χέρι", en: "A goat eating from a hand" }, className: "md:col-span-3 md:row-span-2" },
];

/** Feature flags for ways to help that do not exist yet. Turn on once the owners are ready. */
export const FARM_FLAGS = { sponsorship: false, visits: true };
