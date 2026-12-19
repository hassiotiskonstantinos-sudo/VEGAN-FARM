type Text = {
  title: string;
  location: string;
  status: string;
  category: string;
  description: string;
  impact: string[];
};

export type Program = {
  id: number;
  year: string;
  image: string;
  campaignId?: number;
  urgent?: boolean;
  goal?: number;
  raised?: number;
  donors?: number;
  el: Text;
  en: Text;
};

export const programs: Program[] = [
  {
    id: 1, year: "2020", image: "/images/sheep-farm.jpeg",
    el: { title: "Περισυλλογή & Υιοθεσία Ζωγράφου", location: "Ζωγράφου, Αθήνα", status: "Ενεργό", category: "Περισυλλογή",
      description: "Συστηματική περισυλλογή αδέσποτων σκύλων και γάτων από τους δρόμους του Ζωγράφου, κτηνιατρική φροντίδα και εύρεση υπεύθυνων οικογενειών.",
      impact: ["320+ ζώα περισυλλέχθηκαν", "280+ επιτυχημένες υιοθεσίες", "100% στείρωση πριν υιοθεσία", "Δίκτυο 50+ αναδόχων"] },
    en: { title: "Stray Rescue & Adoption — Zografou", location: "Zografou, Athens", status: "Active", category: "Rescue",
      description: "Systematic rescue of stray dogs and cats from the streets of Zografou, veterinary care, and finding responsible families.",
      impact: ["320+ animals rescued", "280+ successful adoptions", "100% sterilised before adoption", "Network of 50+ foster carers"] },
  },
  {
    id: 2, year: "2021", image: "/images/cat-orange-cone.jpg", campaignId: 1, urgent: true, goal: 8000, raised: 5200, donors: 98,
    el: { title: "Κτηνιατρικό Κέντρο & Ταμείο Αδέσποτων", location: "Ζωγράφου, Αθήνα", status: "Ενεργό", category: "Κτηνιατρική",
      description: "Στειρώσεις, εμβολιασμοί και επείγουσες χειρουργικές επεμβάσεις για αδέσποτα ζώα, με συνεργασία εθελοντών κτηνιάτρων. Κάθε ζώο που περισυλλέγουμε χρειάζεται κτηνιατρική φροντίδα πριν βρει σπίτι.",
      impact: ["500+ στειρώσεις", "1.200+ εμβολιασμοί", "80+ χειρουργικές επεμβάσεις", "12 εθελοντές κτηνίατροι"] },
    en: { title: "Veterinary Centre & Fund for Strays", location: "Zografou, Athens", status: "Active", category: "Veterinary",
      description: "Sterilisations, vaccinations and emergency surgeries for stray animals, in collaboration with volunteer vets. Every animal we rescue needs veterinary care before finding a home.",
      impact: ["500+ sterilisations", "1,200+ vaccinations", "80+ surgical procedures", "12 volunteer vets"] },
  },
  {
    id: 3, year: "2022", image: "/images/sheep-rescued.jpg", campaignId: 2, goal: 15000, raised: 9400, donors: 143,
    el: { title: "Vegan Αγρόκτημα Κοινότητας", location: "Περίχωρα Ζωγράφου", status: "Ενεργό", category: "Αγρόκτημα",
      description: "Βιώσιμο αγρόκτημα χωρίς εκμετάλλευση ζώων. Παραγωγή φρέσκων λαχανικών για τη γειτονιά, εκπαίδευση παιδιών και ενηλίκων στη vegan καλλιέργεια.",
      impact: ["2 στρέμματα καλλιέργειας", "300 κιλά λαχανικά/μήνα", "120 παιδιά εκπαιδεύτηκαν", "40 οικογένειες ωφελούνται"] },
    en: { title: "Community Vegan Farm", location: "Outskirts of Zografou", status: "Active", category: "Farm",
      description: "A sustainable farm without animal exploitation. Producing fresh vegetables for the neighbourhood and educating children and adults in vegan farming.",
      impact: ["2 acres under cultivation", "300 kg of vegetables/month", "120 children educated", "40 families benefitting"] },
  },
  {
    id: 4, year: "2023", image: "/images/cat-tabby.jpg", campaignId: 4, goal: 5000, raised: 1800, donors: 34,
    el: { title: "Εκπαιδευτικό Πρόγραμμα Σχολείων", location: "Σχολεία Ζωγράφου", status: "Ενεργό", category: "Εκπαίδευση",
      description: "Εκπαιδευτικές επισκέψεις σε σχολεία για τη φροντίδα ζώων, τη vegan διατροφή και την κλιματική κρίση. Εργαστήρια με ζωντανά παραδείγματα.",
      impact: ["8 σχολεία συμμετέχουν", "2.000+ μαθητές", "15 εκπαιδευτικά εργαστήρια", "4 εκπαιδευτικοί επιμορφώθηκαν"] },
    en: { title: "School Education Programme", location: "Zografou Schools", status: "Active", category: "Education",
      description: "Educational visits to schools on animal care, vegan nutrition, and the climate crisis. Workshops with live examples.",
      impact: ["8 schools participating", "2,000+ students", "15 educational workshops", "4 teachers trained"] },
  },
  {
    id: 5, year: "2020", image: "/images/cat-garden.jpeg", campaignId: 5, urgent: true, goal: 3000, raised: 2700, donors: 201,
    el: { title: "Τροφοδοσία Αδέσποτων & Χειμερινή Εκστρατεία", location: "Ζωγράφου & Γύρω Περιοχές", status: "Ενεργό", category: "Τροφοδοσία",
      description: "Οργανωμένη τροφοδοσία αδέσποτων ζώων όλο τον χρόνο, με έμφαση στον χειμώνα. Σταθμοί νερού και ζεστού φαγητού σε 30+ σημεία.",
      impact: ["200+ ζώα τρέφονται καθημερινά", "30 σταθμοί τροφοδοσίας", "365 ημέρες τον χρόνο", "50+ εθελοντές τροφοδότες"] },
    en: { title: "Feeding of Strays & Winter Campaign", location: "Zografou & Surrounding Areas", status: "Active", category: "Feeding",
      description: "Organised feeding of stray animals all year round, with emphasis on winter. Water and warm food stations at 30+ points.",
      impact: ["200+ animals fed daily", "30 feeding stations", "365 days a year", "50+ volunteer feeders"] },
  },
  {
    id: 6, year: "2021", image: "/images/kittens-carrier.jpg", campaignId: 3, goal: 12000, raised: 4800, donors: 67,
    el: { title: "Καταφύγιο Γάτων & Ανάνηψη Τραυματιών", location: "Ζωγράφου, Αθήνα", status: "Ενεργό", category: "Καταφύγιο",
      description: "Ζεστός και ασφαλής χώρος για τραυματισμένα ή άρρωστα αδέσποτα και για γάτες του δρόμου, μέχρι να βρουν οικογένεια. Εξοπλισμένος με κλωβούς, θερμαντικές συσκευές και ιατρικό εξοπλισμό.",
      impact: ["150+ ζώα φιλοξενήθηκαν", "95% ποσοστό επιβίωσης", "24/7 φύλαξη εθελοντών", "Πλήρης ιατρικός εξοπλισμός"] },
    en: { title: "Cat Shelter & Recovery for Injured Animals", location: "Zografou, Athens", status: "Active", category: "Shelter",
      description: "A warm, safe space for injured or sick strays and street cats until they find a family. Equipped with cages, heating devices and medical equipment.",
      impact: ["150+ animals housed", "95% survival rate", "24/7 volunteer care", "Full medical equipment"] },
  },
  {
    id: 7, year: "2024", image: "/images/dog-happy.jpg", campaignId: 7, urgent: true, goal: 5000, raised: 0, donors: 0,
    el: { title: "Υποδομή Φιλοξενίας Σκύλων για Υιοθεσία", location: "Ζωγράφου, Αθήνα", status: "Σε Εξέλιξη", category: "Υποδομή",
      description: "Κατασκευή κλωβών, στεγάστρων και χώρων άσκησης ώστε να φιλοξενούνται με αξιοπρέπεια οι σκύλοι που αναμένουν υιοθεσία. Έχουμε συγκεντρώσει €10.000 — χρειαζόμαστε ακόμα €5.000 για την ολοκλήρωση.",
      impact: ["Χωρητικότητα 30+ σκύλων", "Ασφαλείς ατομικοί χώροι", "Χώρος κοινωνικοποίησης", "Στόχος: ολοκλήρωση 2025"] },
    en: { title: "Dog Adoption Shelter Infrastructure", location: "Zografou, Athens", status: "In Progress", category: "Infrastructure",
      description: "Building kennels, shelters and exercise areas so that dogs awaiting adoption can be housed with dignity. We have raised €10,000 — we still need €5,000 to complete it.",
      impact: ["Capacity for 30+ dogs", "Safe individual spaces", "Socialisation area", "Target: completion 2025"] },
  },
  {
    id: 8, year: "2022", image: "/images/pigs-farm.jpeg", campaignId: 8, urgent: true, goal: 10000, raised: 2400, donors: 38,
    el: { title: "Διάσωση Παραγωγικών Ζώων — Φωτιές & Πλημμύρες", location: "Αττική & Γύρω Περιοχές", status: "Ενεργό", category: "Διάσωση",
      description: "Περισυλλογή και αποκατάσταση ζώων πρώην παραγωγής (χοίροι, κατσίκες, αρνιά, πουλερικά) από φωτιές, πλημμύρες, κακοποίηση και παράνομα εκτροφεία. Τους δίνουμε ζωή με αξιοπρέπεια.",
      impact: ["40+ παραγωγικά ζώα διασώθηκαν", "Συνεργασία με πυροσβεστική", "Κτηνιατρική αποκατάσταση", "Μόνιμο άσυλο για ζώα αδύνατο να υιοθετηθούν"] },
    en: { title: "Farm Animal Rescue — Fires & Floods", location: "Attica & Surrounding Areas", status: "Active", category: "Rescue",
      description: "Rescuing and rehabilitating former farm animals (pigs, goats, lambs, poultry) from wildfires, floods, abuse and illegal farms. We give them a life of dignity.",
      impact: ["40+ farm animals rescued", "Collaboration with fire services", "Veterinary rehabilitation", "Permanent sanctuary for unadoptable animals"] },
  },
  {
    id: 9, year: "2023", image: "/images/goats-shelter.jpeg", campaignId: 9, goal: 9500, raised: 2000, donors: 38,
    el: { title: "Άσυλο Κουνελιών, Χήνων & Χοιρινών", location: "Αγρόκτημα Ζωγράφου", status: "Ενεργό", category: "Διάσωση",
      description: "Ειδικά διαμορφωμένοι χώροι για κουνέλια διασωσμένα από κακοποίηση, χήνες από πυρκαγιές και χοιρινά από παράνομα εκτροφεία. Χρειαζόμαστε πλατφόρμες, κρυψώνες και ιατρικό εξοπλισμό.",
      impact: ["25+ κουνέλια φιλοξενούνται", "8 χήνες από πυρκαγιές", "4 χοιρινά σε μόνιμο άσυλο", "Χώροι βελτίωσης σε εξέλιξη"] },
    en: { title: "Rabbit, Goose & Pig Sanctuary", location: "Zografou Farm", status: "Active", category: "Rescue",
      description: "Specially designed spaces for rabbits rescued from abuse, geese from wildfires and pigs from illegal farms. We need platforms, hiding spots and medical equipment.",
      impact: ["25+ rabbits sheltered", "8 geese from wildfires", "4 pigs in permanent sanctuary", "Facility improvements ongoing"] },
  },
  {
    id: 10, year: "2024", image: "/images/cat-bw-cone.jpg", campaignId: 6, goal: 2500, raised: 1100, donors: 45,
    el: { title: "Αμαξίδια για Παράλυτα Ζώα", location: "Ζωγράφου, Αθήνα", status: "Σε Εξέλιξη", category: "Εξοπλισμός",
      description: "Αγορά ορθοπεδικών αμαξιδίων για σκύλους με κινητικά προβλήματα που περισυλλέξαμε από ατυχήματα.",
      impact: ["Αμαξίδια ανά ανάγκη", "Φυσιοθεραπεία", "Δεύτερη ευκαιρία για υιοθεσία"] },
    en: { title: "Wheelchairs for Paralysed Animals", location: "Zografou, Athens", status: "In Progress", category: "Equipment",
      description: "Purchasing orthopaedic wheelchairs for dogs with mobility issues that we rescued from accidents.",
      impact: ["Wheelchairs as needed", "Physiotherapy", "A second chance at adoption"] },
  },
];
