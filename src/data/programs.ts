type Text = {
  title: string;
  location: string;
  status: string;
  category: string;
  description: string;
};

export type Program = {
  id: number;
  image: string;
  campaignId?: number;
  urgent?: boolean;
  el: Text;
  en: Text;
};

export const programs: Program[] = [
  {
    id: 1, image: "/images/sheep-farm.jpeg",
    el: { title: "Περισυλλογή & Υιοθεσία Ζωγράφου", location: "Ζωγράφου, Αθήνα", status: "Ενεργό", category: "Περισυλλογή",
      description: "Συστηματική περισυλλογή αδέσποτων σκύλων και γάτων από τους δρόμους του Ζωγράφου, κτηνιατρική φροντίδα και εύρεση υπεύθυνων οικογενειών.",
    },
    en: { title: "Stray Rescue & Adoption — Zografou", location: "Zografou, Athens", status: "Active", category: "Rescue",
      description: "Systematic rescue of stray dogs and cats from the streets of Zografou, veterinary care, and finding responsible families.",
    },
  },
  {
    id: 2, image: "/images/cat-orange-cone.jpg", campaignId: 1, urgent: true,
    el: { title: "Κτηνιατρικό Κέντρο & Ταμείο Αδέσποτων", location: "Ζωγράφου, Αθήνα", status: "Ενεργό", category: "Κτηνιατρική",
      description: "Στειρώσεις, εμβολιασμοί και επείγουσες χειρουργικές επεμβάσεις για αδέσποτα ζώα. Κάθε ζώο που περισυλλέγουμε χρειάζεται κτηνιατρική φροντίδα πριν βρει σπίτι.",
    },
    en: { title: "Veterinary Centre & Fund for Strays", location: "Zografou, Athens", status: "Active", category: "Veterinary",
      description: "Sterilisations, vaccinations and emergency surgeries for stray animals. Every animal we rescue needs veterinary care before finding a home.",
    },
  },
  {
    id: 3, image: "/images/sheep-rescued.jpg", campaignId: 2,
    el: { title: "Vegan Αγρόκτημα Κοινότητας", location: "Περίχωρα Ζωγράφου", status: "Ενεργό", category: "Αγρόκτημα",
      description: "Βιώσιμο αγρόκτημα χωρίς εκμετάλλευση ζώων. Παραγωγή φρέσκων λαχανικών για τη γειτονιά, εκπαίδευση παιδιών και ενηλίκων στη vegan καλλιέργεια.",
    },
    en: { title: "Community Vegan Farm", location: "Outskirts of Zografou", status: "Active", category: "Farm",
      description: "A sustainable farm without animal exploitation. Producing fresh vegetables for the neighbourhood and educating children and adults in vegan farming.",
    },
  },
  {
    id: 4, image: "/images/cat-tabby.jpg", campaignId: 4,
    el: { title: "Εκπαιδευτικό Πρόγραμμα Σχολείων", location: "Σχολεία Ζωγράφου", status: "Ενεργό", category: "Εκπαίδευση",
      description: "Εκπαιδευτικές επισκέψεις σε σχολεία για τη φροντίδα ζώων, τη vegan διατροφή και την κλιματική κρίση. Εργαστήρια με ζωντανά παραδείγματα.",
    },
    en: { title: "School Education Programme", location: "Zografou Schools", status: "Active", category: "Education",
      description: "Educational visits to schools on animal care, vegan nutrition, and the climate crisis. Workshops with live examples.",
    },
  },
  {
    id: 5, image: "/images/cat-garden.jpeg", campaignId: 5, urgent: true,
    el: { title: "Τροφοδοσία Αδέσποτων & Χειμερινή Εκστρατεία", location: "Ζωγράφου & Γύρω Περιοχές", status: "Ενεργό", category: "Τροφοδοσία",
      description: "Οργανωμένη τροφοδοσία αδέσποτων ζώων όλο τον χρόνο, με έμφαση στον χειμώνα. Σταθμοί νερού και ζεστού φαγητού.",
    },
    en: { title: "Feeding of Strays & Winter Campaign", location: "Zografou & Surrounding Areas", status: "Active", category: "Feeding",
      description: "Organised feeding of stray animals all year round, with emphasis on winter. Water and warm food stations.",
    },
  },
  {
    id: 6, image: "/images/kittens-carrier.jpg", campaignId: 3,
    el: { title: "Καταφύγιο Γάτων & Ανάνηψη Τραυματιών", location: "Ζωγράφου, Αθήνα", status: "Ενεργό", category: "Καταφύγιο",
      description: "Ζεστός και ασφαλής χώρος για τραυματισμένα ή άρρωστα αδέσποτα και για γάτες του δρόμου, μέχρι να βρουν οικογένεια. Εξοπλισμένος με κλωβούς, θερμαντικές συσκευές και ιατρικό εξοπλισμό.",
    },
    en: { title: "Cat Shelter & Recovery for Injured Animals", location: "Zografou, Athens", status: "Active", category: "Shelter",
      description: "A warm, safe space for injured or sick strays and street cats until they find a family. Equipped with cages, heating devices and medical equipment.",
    },
  },
  {
    id: 7, image: "/images/dog-happy.jpg", campaignId: 7, urgent: true,
    el: { title: "Υποδομή Φιλοξενίας Σκύλων για Υιοθεσία", location: "Ζωγράφου, Αθήνα", status: "Σε Εξέλιξη", category: "Υποδομή",
      description: "Κατασκευή κλωβών, στεγάστρων και χώρων άσκησης ώστε να φιλοξενούνται με αξιοπρέπεια οι σκύλοι που αναμένουν υιοθεσία. Έχουμε συγκεντρώσει €10.000 — χρειαζόμαστε ακόμα €5.000 για την ολοκλήρωση.",
    },
    en: { title: "Dog Adoption Shelter Infrastructure", location: "Zografou, Athens", status: "In Progress", category: "Infrastructure",
      description: "Building kennels, shelters and exercise areas so that dogs awaiting adoption can be housed with dignity. We have raised €10,000 — we still need €5,000 to complete it.",
    },
  },
  {
    id: 8, image: "/images/pigs-farm.jpeg", campaignId: 8, urgent: true,
    el: { title: "Διάσωση Παραγωγικών Ζώων — Φωτιές & Πλημμύρες", location: "Αττική & Γύρω Περιοχές", status: "Ενεργό", category: "Διάσωση",
      description: "Περισυλλογή και αποκατάσταση ζώων πρώην παραγωγής (χοίροι, κατσίκες, αρνιά, πουλερικά) από φωτιές, πλημμύρες, κακοποίηση και παράνομα εκτροφεία. Τους δίνουμε ζωή με αξιοπρέπεια.",
    },
    en: { title: "Farm Animal Rescue — Fires & Floods", location: "Attica & Surrounding Areas", status: "Active", category: "Rescue",
      description: "Rescuing and rehabilitating former farm animals (pigs, goats, lambs, poultry) from wildfires, floods, abuse and illegal farms. We give them a life of dignity.",
    },
  },
  {
    id: 9, image: "/images/goats-shelter.jpeg", campaignId: 9,
    el: { title: "Άσυλο Κουνελιών, Χήνων & Χοιρινών", location: "Αγρόκτημα Ζωγράφου", status: "Ενεργό", category: "Διάσωση",
      description: "Ειδικά διαμορφωμένοι χώροι για κουνέλια διασωσμένα από κακοποίηση, χήνες από πυρκαγιές και χοιρινά από παράνομα εκτροφεία. Χρειαζόμαστε πλατφόρμες, κρυψώνες και ιατρικό εξοπλισμό.",
    },
    en: { title: "Rabbit, Goose & Pig Sanctuary", location: "Zografou Farm", status: "Active", category: "Rescue",
      description: "Specially designed spaces for rabbits rescued from abuse, geese from wildfires and pigs from illegal farms. We need platforms, hiding spots and medical equipment.",
    },
  },
  {
    id: 10, image: "/images/cat-bw-cone.jpg", campaignId: 6,
    el: { title: "Αμαξίδια για Παράλυτα Ζώα", location: "Ζωγράφου, Αθήνα", status: "Σε Εξέλιξη", category: "Εξοπλισμός",
      description: "Αγορά ορθοπεδικών αμαξιδίων για σκύλους με κινητικά προβλήματα που περισυλλέξαμε από ατυχήματα.",
    },
    en: { title: "Wheelchairs for Paralysed Animals", location: "Zografou, Athens", status: "In Progress", category: "Equipment",
      description: "Purchasing orthopaedic wheelchairs for dogs with mobility issues that we rescued from accidents.",
    },
  },
];
