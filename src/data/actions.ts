export type ActionStatus = "upcoming" | "past" | "ongoing";

type Text = { title: string; desc: string; when?: string; where?: string };

export type Action = {
  id: string;
  image: string;
  status: ActionStatus;
  el: Text;
  en: Text;
};

// Newest first. The homepage carousel shows the first 5 entries — add new actions at the top.
export const actions: Action[] = [
  {
    id: "reveillon-2026",
    image: "/images/action-reveillon-2026.jpg",
    status: "upcoming",
    el: {
      title: "Ρεβεγιόν Ενίσχυσης της Vegan Farm",
      desc: "A Celebration of Life – A Taste of Compassion. Vegan μενού από τους χορηγούς μας. Ελάτε να γιορτάσουμε και να στηρίξουμε τα ζώα της Vegan Farm.",
      when: "Πέμπτη 31 Δεκεμβρίου · 2–8 μ.μ.",
      where: "Πολυχώρος VegArtAct, Κακλαμάνου 10, Νέος Κόσμος",
    },
    en: {
      title: "Vegan Farm Fundraising New Year's Eve Party",
      desc: "A Celebration of Life – A Taste of Compassion. Vegan menu by our sponsors. Come celebrate with us and support the animals of Vegan Farm.",
      when: "Thursday 31 December · 2–8 pm",
      where: "VegArtAct venue, Kaklamanou 10, Neos Kosmos",
    },
  },
  {
    id: "vegan-life-christmas-bazaar-2026",
    image: "/images/action-christmas-bazaar.png",
    status: "upcoming",
    el: {
      title: "Vegan Life Christmas Bazaar",
      desc: "Θα είμαστε κι εμείς στο Vegan Life Christmas Bazaar! Ελάτε να μας βρείτε και να στηρίξετε τα ζώα της Vegan Farm.",
      when: "Κυριακή 20 Δεκεμβρίου · από 14:00",
      where: "Έλλης 8, Καλλιθέα",
    },
    en: {
      title: "Vegan Life Christmas Bazaar",
      desc: "We will be at the Vegan Life Christmas Bazaar too! Come and find us and support the animals of Vegan Farm.",
      when: "Sunday 20 December · from 14:00",
      where: "Ellis 8, Kallithea",
    },
  },
  {
    id: "party-hood-2026",
    image: "/images/action-party-hood.jpg",
    status: "upcoming",
    el: {
      title: "Πάρτι Οικονομικής Ενίσχυσης & Mini Bazaar",
      desc: "Για τα ιατρικά έξοδα των παιδιών μας, του Λίο και του Ντίμη. Ελάτε για μια γιορτινή βραδιά και στηρίξτε τη φροντίδα τους.",
      when: "Κυριακή 20 Δεκεμβρίου · από 19:00",
      where: "HOOD, Λ. Παπάγου 101, Ζωγράφου",
    },
    en: {
      title: "Fundraising Party & Mini Bazaar",
      desc: "For the medical expenses of our kids, Leo and Dimis. Join us for a festive evening and support their care.",
      when: "Sunday 20 December · from 19:00",
      where: "HOOD, 101 Papagou Ave, Zografou",
    },
  },
  {
    id: "bazaar-ratatouille-2026",
    image: "/images/action-bazaar-ratatouille.jpg",
    status: "past",
    el: {
      title: "Μπαζάρ Ενίσχυσης της Vegan Farm",
      desc: "Μπλουζάκια, ημερολόγια της φάρμας και χειροποίητα φαγητά. Σημαντικό μέρος των εσόδων του μαγαζιού διατίθεται στο καταφύγιο.",
      when: "18 Δεκεμβρίου · 19:00",
      where: "Ratatouille, Ανδρέα Μεταξά 19-21, Εξάρχεια",
    },
    en: {
      title: "Fundraising Bazaar for Vegan Farm",
      desc: "T-shirts, farm calendars and handmade food. A significant part of the shop's revenue goes to the shelter.",
      when: "18 December · 19:00",
      where: "Ratatouille, 19-21 Andrea Metaxa, Exarcheia",
    },
  },
  {
    id: "christmas-bazaar-stall",
    image: "/images/action-bazaar-stall.jpg",
    status: "past",
    el: {
      title: "Χριστουγεννιάτικο Μπαζάρ — Πάγκος Vegan Farm",
      desc: "Μπλουζάκια, τσάντες, κούπες και χειροποίητα στολίδια της Vegan Farm. Κάθε αγορά στηρίζει τα ζώα μας.",
    },
    en: {
      title: "Christmas Bazaar — Vegan Farm Stall",
      desc: "Vegan Farm T-shirts, tote bags, mugs and handmade ornaments. Every purchase supports our animals.",
    },
  },
  {
    id: "heroic-hearts-award",
    image: "/images/award-ministry.jpeg",
    status: "past",
    el: {
      title: "Διάκριση «Ηρωικές Καρδιές»",
      desc: "Τιμητική διάκριση για το έργο μας υπέρ των ζώων.",
      when: "Δεκέμβριος 2025",
    },
    en: {
      title: "\"Heroic Hearts\" Award",
      desc: "An honorary distinction for our work on behalf of animals.",
      when: "December 2025",
    },
  },
  {
    id: "farm-animal-rescues",
    image: "/images/pigs-farm.jpeg",
    status: "ongoing",
    el: {
      title: "Διασώσεις Ζώων από Φωτιές & Παράνομα Εκτροφεία",
      desc: "Περισυλλέγουμε και αποκαθιστούμε πρώην παραγωγικά ζώα, χοίρους, κατσίκες και αρνιά, και τους δίνουμε μόνιμο σπίτι στο καταφύγιο.",
    },
    en: {
      title: "Rescues from Fires & Illegal Farms",
      desc: "We rescue and rehabilitate former farm animals, pigs, goats and lambs, and give them a permanent home at the sanctuary.",
    },
  },
];
