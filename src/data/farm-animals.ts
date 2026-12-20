export type Species = "sheep" | "goats" | "pigs" | "birds";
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
  birds: { el: "Πτηνά", en: "Birds" },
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
    slug: "goat-embrace",
    species: "goats",
    photos: [{ src: "/farm/photos/goat-embrace.jpg", position: "40% 40%", alt: { el: "Λευκή κατσίκα με κέρατα ακουμπά στην αγκαλιά μιας εθελόντριας", en: "A white horned goat resting in a volunteer's arms" } }],
  },
  {
    slug: "goat-car-hug",
    species: "goats",
    photos: [{ src: "/farm/photos/goat-car-hug.jpg", position: "35% 40%", alt: { el: "Γκρίζα κατσίκα ακουμπά το κεφάλι της σε αγκαλιά, μέσα σε αυτοκίνητο", en: "A grey goat resting its head on an arm inside a car" } }],
  },
  {
    slug: "turkey-fig-tree",
    species: "birds",
    photos: [{ src: "/farm/photos/turkey-fig-tree.jpg", position: "50% 60%", alt: { el: "Μαύρη γαλοπούλα με μπλε κεφάλι κάτω από μια συκιά, πάνω σε άχυρο", en: "A black turkey with a blue head under a fig tree, standing on straw" } }],
  },
  {
    slug: "lamb-hay",
    species: "sheep",
    photos: [{ src: "/images/lamb-hay.jpeg", position: "40% 55%", alt: { el: "Λευκό αρνί στέκεται δίπλα σε δέματα σανού", en: "A white lamb standing beside bales of hay" } }],
  },
];

export type GalleryPhoto = { src: string; w: number; h: number; alt: L; group: "life" | "rescue" };

// Sensitive photos (injuries, x-rays, vet care) live in the "rescue" group, shown in a separate tab.
export const galleryPhotos: GalleryPhoto[] = [
  { src: "/images/lamb-feeding.jpeg", w: 1280, h: 960, group: "life", alt: { el: "Αρνί πίνει νερό δίπλα σε ένα μεγαλύτερο πρόβατο", en: "A lamb drinking water beside a larger sheep" } },
  { src: "/images/baby-goat.jpeg", w: 720, h: 1280, group: "life", alt: { el: "Μικρό κατσικάκι ανάμεσα σε σανό", en: "A small kid goat among hay" } },
  { src: "/farm/photos/goat-embrace.jpg", w: 1440, h: 1440, group: "life", alt: { el: "Λευκή κατσίκα ακουμπά στην αγκαλιά μιας εθελόντριας", en: "A white goat resting in a volunteer's arms" } },
  { src: "/images/founder-with-lamb.jpeg", w: 1920, h: 1920, group: "life", alt: { el: "Εθελόντρια κρατά αγκαλιά ένα λευκό αρνί", en: "A volunteer holding a white lamb in her arms" } },
  { src: "/farm/photos/turkey-fig-tree.jpg", w: 1125, h: 1406, group: "life", alt: { el: "Μαύρη γαλοπούλα κάτω από μια συκιά", en: "A black turkey under a fig tree" } },
  { src: "/images/sheep-farm.jpeg", w: 1200, h: 1600, group: "life", alt: { el: "Δύο πρόβατα ακουμπούν σε έναν ροζ τοίχο", en: "Two sheep leaning against a pink wall" } },
  { src: "/farm/photos/goat-car-hug.jpg", w: 1072, h: 1340, group: "life", alt: { el: "Γκρίζα κατσίκα ακουμπά το κεφάλι της σε αγκαλιά", en: "A grey goat resting its head on an arm" } },
  { src: "/images/goats-shelter.jpeg", w: 960, h: 1280, group: "life", alt: { el: "Κατσίκες στο υπόστεγο της φάρμας", en: "Goats in the farm shelter" } },
  { src: "/farm/photos/pink-room-feeding.jpg", w: 1080, h: 1080, group: "life", alt: { el: "Εθελόντρια ταΐζει μια λευκή κατσίκα σε δωμάτιο με ροζ τοίχους", en: "A volunteer feeding a white goat in a room with pink walls" } },
  { src: "/images/pigs-farm.jpeg", w: 1200, h: 1600, group: "life", alt: { el: "Γουρούνια στο χώμα της φάρμας", en: "Pigs in the farm soil" } },
  { src: "/farm/photos/pink-room-visit.jpg", w: 1440, h: 1440, group: "life", alt: { el: "Εθελόντρια χαϊδεύει μια λευκή κατσίκα σε ροζ δωμάτιο", en: "A volunteer petting a white goat in a pink room" } },
  { src: "/farm/photos/sheep-herd-touch.jpg", w: 267, h: 310, group: "life", alt: { el: "Πρόβατα και κατσίκες μαζεμένα γύρω από μια εθελόντρια", en: "Sheep and goats gathered around a volunteer" } },
  { src: "/farm/photos/pink-room-white-goat.jpg", w: 1440, h: 1440, group: "life", alt: { el: "Λευκή κατσίκα με κέρατα δίπλα σε ροζ τοίχο", en: "A white horned goat beside a pink wall" } },
  { src: "/farm/photos/goat-bandaged-rest.jpg", w: 922, h: 922, group: "rescue", alt: { el: "Καφέ κατσίκα αναπαύεται με επιδεμένα πόδια", en: "A brown goat resting with bandaged legs" } },
  { src: "/farm/photos/pink-room-thin-goat.jpg", w: 1440, h: 1440, group: "rescue", alt: { el: "Αδύνατη κατσίκα σε ροζ δωμάτιο, με μια εθελόντρια", en: "A thin goat in a pink room, with a volunteer" } },
  { src: "/farm/photos/pig-barn.jpg", w: 1128, h: 1410, group: "rescue", alt: { el: "Γουρούνι ξαπλωμένο σε στάβλο δίπλα σε μπολ με τροφή", en: "A pig lying in a barn next to a bowl of feed" } },
  { src: "/farm/photos/geese-turkey-crate.jpg", w: 1280, h: 1600, group: "rescue", alt: { el: "Χήνες και γαλοπούλα σε κλουβί μεταφοράς", en: "Geese and a turkey in a transport crate" } },
  { src: "/farm/photos/goat-rescue-van.jpg", w: 922, h: 922, group: "rescue", alt: { el: "Τραυματισμένη κατσίκα σε όχημα μεταφοράς", en: "An injured goat in a transport vehicle" } },
  { src: "/farm/photos/goat-vet-anesthesia.jpg", w: 1280, h: 1600, group: "rescue", alt: { el: "Κατσίκα στο κτηνιατρείο με αναισθησία", en: "A goat at the vet under anaesthesia" } },
  { src: "/farm/photos/goat-vet-rest.jpg", w: 1280, h: 1600, group: "rescue", alt: { el: "Κατσίκα ξαπλωμένη σε κτηνιατρείο, με ορό", en: "A goat lying at the vet, on a drip" } },
  { src: "/farm/photos/xray-spine.jpg", w: 945, h: 945, group: "rescue", alt: { el: "Ακτινογραφία σπονδυλικής στήλης ζώου", en: "X-ray of an animal's spine" } },
  { src: "/farm/photos/xray-marika.jpg", w: 1440, h: 1440, group: "rescue", alt: { el: "Ακτινογραφία με σπασμένο πόδι κατσίκας", en: "X-ray showing a goat's broken leg" } },
  { src: "/farm/photos/pig-burns-rescue.jpg", w: 1080, h: 1080, group: "rescue", alt: { el: "Γουρούνι με εγκαύματα κατά τη διάσωση", en: "A pig with burns during its rescue" } },
  { src: "/farm/photos/pig-burns-vet.jpg", w: 1440, h: 1440, group: "rescue", alt: { el: "Γουρούνι με εγκαύματα ξαπλωμένο στο κτηνιατρείο", en: "A pig with burns lying at the vet" } },
  { src: "/farm/photos/pig-vet-exam.jpg", w: 1440, h: 1440, group: "rescue", alt: { el: "Κτηνίατρος εξετάζει ένα γουρούνι με εγκαύματα", en: "A vet examining a pig with burns" } },
];

/** Slides of the hero slideshow. */
export const heroSlides: { src: string; position: string; alt: L }[] = [
  { src: "/images/lamb-feeding.jpeg", position: "50% 55%", alt: { el: "Αρνί πίνει νερό δίπλα σε ένα πρόβατο", en: "A lamb drinking water beside a sheep" } },
  { src: "/farm/photos/goat-embrace.jpg", position: "50% 35%", alt: { el: "Λευκή κατσίκα ακουμπά στην αγκαλιά μιας εθελόντριας", en: "A white goat resting in a volunteer's arms" } },
  { src: "/images/goat-handfed.jpeg", position: "50% 40%", alt: { el: "Γκρίζα κατσίκα τρώει από ανοιχτή παλάμη", en: "A grey goat eating from an open hand" } },
  { src: "/images/founder-with-lamb.jpeg", position: "50% 30%", alt: { el: "Εθελόντρια με ένα αρνί στην αγκαλιά", en: "A volunteer holding a lamb" } },
  { src: "/farm/photos/turkey-fig-tree.jpg", position: "50% 62%", alt: { el: "Γαλοπούλα κάτω από συκιά", en: "A turkey under a fig tree" } },
  { src: "/images/baby-goat.jpeg", position: "50% 55%", alt: { el: "Μικρό κατσικάκι ανάμεσα σε σανό", en: "A small kid among hay" } },
  { src: "/farm/photos/goat-car-hug.jpg", position: "40% 40%", alt: { el: "Κατσίκα ακουμπά το κεφάλι της σε αγκαλιά", en: "A goat resting its head on an arm" } },
  { src: "/images/goats-shelter.jpeg", position: "50% 45%", alt: { el: "Κατσίκες τρώνε σανό στο υπόστεγο", en: "Goats eating hay in the shelter" } },
];

/** Feature flags for ways to help that do not exist yet. Turn on once the owners are ready. */
export const FARM_FLAGS = { sponsorship: false, visits: true };
