export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceSlide {
  id: string;
  tag: string;
  titleId: string;
  titleEn: string;
  description: string;
  image: string;
  alt: string;
}

export interface RouteCorridor {
  id: string;
  name: string;
  subtitle: string;
  format: string;
  duration: string;
  stops: { city: string; note: string }[];
  included: string[];
  image: string;
  imageAlt: string;
}

export interface CabinClass {
  id: "compact" | "advance" | "signature";
  name: string;
  officialLabel: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  specs: {
    capacity: string;
    bedConfig: string;
    bathroom: string;
    cabinSize: string;
    entertainment: string;
    highlights: string[];
  };
}

export interface FacilityItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  keyBenefit: string;
  image: string;
  imageAlt: string;
  tbc?: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Cabins" | "Dining" | "Lounge" | "Interior" | "Nusantara";
  image: string;
  alt: string;
  aspect: "landscape" | "portrait";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Our Story", href: "#about" },
  { label: "Journey", href: "#journey" },
  { label: "Cabins", href: "#cabins" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#footer" },
];

export const EXPERIENCE_SLIDES: ExperienceSlide[] = [
  {
    id: "interior",
    tag: "THE INTERIOR",
    titleId: "Koridor Tenang Bernuansa Kawung",
    titleEn: "Quiet corridors woven with Batik Kawung craft",
    description:
      "Warm lantern lighting traces carved brass trim and custom batik carpets along sound-insulated carriages, setting an unhurried rhythm from the moment you board.",
    image: "/images/interior-corridor.jpg",
    alt: "Warm golden corridor inside The Nusantara Explorer train with ceiling lanterns and patterned batik carpet",
  },
  {
    id: "dining",
    tag: "THE DINING EXPERIENCE",
    titleId: "Santapan Istimewa di Atas Rel",
    titleEn: "Curated Nusantara fine dining in motion",
    description:
      "Inside the Grand Restaurant, crimson-and-gold wayang artistry and brass lattice screens frame multi-course Indonesian and international menus prepared fresh on board.",
    image: "/images/dining-restaurant.jpg",
    alt: "The Nusantara Explorer Grand Restaurant carriage featuring marble dining table, brass partitions, and traditional wayang wall motifs",
  },
  {
    id: "lounge",
    tag: "THE LOUNGE",
    titleId: "Alunan Piano di Setiap Perjalanan",
    titleEn: "Live piano melodies and panoramic salon seating",
    description:
      "Swivel armchairs, an onboard bar, and a grand digital piano create an intimate evening salon where guests gather as Java’s highlands drift past.",
    image: "/images/lounge-piano.jpg",
    alt: "The Nusantara Explorer Lounge carriage with ivory swivel chairs, gold ceiling accents, bar counter, and piano",
  },
  {
    id: "suites",
    tag: "PRIVATE SUITES",
    titleId: "Ruang Istirahat Pribadi Penuh Kehangatan",
    titleEn: "Restful private suites with Wayang & Kawung detail",
    description:
      "Every sleeper cabin pairs tailored upholstery and blackout blinds with Javanese brass metalwork and custom batik textiles crafted exclusively for the train.",
    image: "/images/cabin-signature.png",
    alt: "Signature Class sleeper suite aboard The Nusantara Explorer featuring Wayang Gunungan brass headboard and Batik Kawung bedding",
  },
  {
    id: "kitchen",
    tag: "CULINARY GALLEY",
    titleId: "Dapur Modern Tanpa Asap",
    titleEn: "Modern smoke-free onboard culinary galley",
    description:
      "Engineered for multi-day charters, the stainless steel galley enables our culinary brigade to plate warm, freshly finished courses throughout the voyage.",
    image: "/images/facility-kitchen.jpg",
    alt: "Stainless steel onboard kitchen galley aboard The Nusantara Explorer prepared for live culinary service",
  },
  {
    id: "meeting",
    tag: "MEETING WITH THE VIEW",
    titleId: "Ruang Pertemuan Eksklusif Berlatar Lanskap",
    titleEn: "Exclusive private dining & executive gathering space",
    description:
      "Designed for diplomatic charters and intimate celebrations, the private dining table accommodates bespoke briefings and traditional Nusantara high tea.",
    image: "/images/dining-meeting.png",
    alt: "Private executive dining table set with traditional Indonesian kue, glassware, and floral centerpiece",
  },
];

export const ROUTE_CORRIDORS: RouteCorridor[] = [
  {
    id: "southern",
    name: "Java Southern Cultural Corridor",
    subtitle: "Mountains, royal heritage cities & misty highland viaducts",
    format: "Charter & Curated Open Trip",
    duration: "Schedule & duration confirmed per release [TBC]",
    stops: [
      { city: "Jakarta (Gambir)", note: "VIP lounge departure" },
      { city: "Bandung", note: "Priangan highland views" },
      { city: "Yogyakarta", note: "Javanese royal heritage" },
      { city: "Solo Balapan", note: "Batik & culinary heartland" },
      { city: "Surabaya (Gubeng)", note: "Eastern Java terminus" },
    ],
    included: [
      "Private sleeper cabin accommodation across the entire voyage",
      "Multi-course onboard dining and curated Nusantara refreshments",
      "Full access to The Lounge, live piano salon & panoramic carriage",
      "Dedicated train attendants with no daily hotel check-in or unpacking",
    ],
    image: "/images/nusantara-landscape.png",
    imageAlt: "Scenic Indonesian coastal and mountain landscape representing Nusantara Explorer cultural destinations",
  },
  {
    id: "northern",
    name: "Java Northern Heritage Corridor",
    subtitle: "Coastal plains, historic port cities & Java’s cultural spine",
    format: "Private Charter & State Voyages",
    duration: "Custom multi-day itinerary [TBC]",
    stops: [
      { city: "Jakarta (Gambir)", note: "Capital city embarkation" },
      { city: "Cirebon", note: "Coastal batik crossroads" },
      { city: "Semarang (Tawang)", note: "Colonial heritage station" },
      { city: "Surabaya (Pasar Turi)", note: "East Java maritime gateway" },
    ],
    included: [
      "Tailored departure windows and stopovers for charter groups",
      "Bespoke onboard dining menus and executive meeting setups",
      "Private lounge access with dedicated hospitality concierge",
      "Seamless rail-to-destination ground coordination upon request",
    ],
    image: "/images/dining-window.jpg",
    imageAlt: "View through the Grand Restaurant panoramic windows along Java’s railway corridor",
  },
];

// Brief order strictly enforced: Compact -> Advance -> Signature
// Specifications marked clearly where Business validation is still TBC (fixes Audit #1)
export const CABIN_CLASSES: CabinClass[] = [
  {
    id: "compact",
    name: "Compact Class",
    officialLabel: "COMPACT",
    tagline: "Intimate solo & duo private sanctuary",
    description:
      "A streamlined private sleeper cabin designed for solo travelers or close companions, pairing crisp daylight blinds, batik wall motifs, and clever storage with access to carriage luxury washrooms.",
    image: "/images/cabin-compact.jpg",
    imageAlt: "Compact Class sleeper cabin with cushioned daybed, cream roman blind, and blue-gold batik wall panel",
    specs: {
      capacity: "1–2 Guests [TBC]",
      bedConfig: "Convertible Single / Day Sofa Sleeper [TBC]",
      bathroom: "Shared Carriage Luxury Washroom",
      cabinSize: "Pending Business Spec [TBC]",
      entertainment: "Personal Reading Light & Audio [TBC]",
      highlights: [
        "Private lockable sleeper cabin with window blind",
        "Batik-upholstered wall paneling & brass rail trim",
        "Full access to Grand Restaurant & Piano Lounge",
      ],
    },
  },
  {
    id: "advance",
    name: "Advance Class",
    officialLabel: "ADVANCE",
    tagline: "Balanced private comfort for couples",
    description:
      "Thoughtfully proportioned for two guests, Advance Class elevates overnight rail travel with a dedicated double sleeping berth, batik bed runner, brass reading sconces, and warm panoramic window framing.",
    image: "/images/cabin-advance.jpg",
    imageAlt: "Advance Class private double cabin with upholstered headboard, batik bed runner, and brass reading lamps",
    specs: {
      capacity: "2 Guests [TBC]",
      bedConfig: "Dedicated Double Bed [TBC]",
      bathroom: "Shared / Dedicated Washroom Access [TBC]",
      cabinSize: "Pending Business Spec [TBC]",
      entertainment: "Ambient Lighting & Power Console",
      highlights: [
        "Dedicated double sleeper bed with curated batik runner",
        "Brass wall sconces & panoramic window view",
        "Full access to Grand Restaurant & Piano Lounge",
      ],
    },
  },
  {
    id: "signature",
    name: "Signature Class",
    officialLabel: "SIGNATURE",
    tagline: "Flagship private suite & en-suite sanctuary",
    description:
      "Our pinnacle onboard residence: an expansive private suite crowned by a glowing Wayang Gunungan brass headboard, separate sofa seating, widescreen suite display, and private marble en-suite bathroom.",
    image: "/images/cabin-signature-alt.jpg",
    imageAlt: "Signature Class flagship suite featuring Wayang Gunungan gold lattice headboard, double bed, sofa, and Kawung carpet",
    specs: {
      capacity: "2 Guests (+ Lounge Seating) [TBC]",
      bedConfig: "Flagship Double Bed + Private Sofa",
      bathroom: "Private En-Suite Marble Bathroom",
      cabinSize: "Largest Suite Tier [TBC]",
      entertainment: "Widescreen Suite Display & Private Lounge",
      highlights: [
        "Signature Wayang Gunungan & Kawung artisan headboard",
        "Private en-suite marble washroom with hot water",
        "Dedicated sofa lounge & widescreen entertainment",
      ],
    },
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "cabins",
    name: "Private Sleeper Cabins",
    subtitle: "Compact · Advance · Signature",
    description:
      "Sound-insulated private suites engineered at Balai Yasa Surabaya Gubeng with batik textiles, brass trim, and blackout blinds.",
    keyBenefit: "Restful overnight privacy across Java’s rail corridors.",
    image: "/images/cabin-entertainment.png",
    imageAlt: "Private sleeper suite interior with widescreen display, double bed, and Wayang motif paneling",
  },
  {
    id: "dining",
    name: "Grand Restaurant",
    subtitle: "Fine Dining Carriage",
    description:
      "Marble-topped dining tables, brass lattice screens, and warm table lamps showcasing regional Nusantara gastronomy.",
    keyBenefit: "Freshly prepared multi-course meals served with panoramic views.",
    image: "/images/dining-meeting.png",
    imageAlt: "Grand Restaurant carriage table set with golden placemats and Indonesian delicacies",
  },
  {
    id: "lounge",
    name: "The Lounge & Piano Bar",
    subtitle: "Salon & Entertainment",
    description:
      "Plush swivel armchairs, bespoke bar counter, and a live Yamaha Clavinova piano beneath illuminated gold ceiling reliefs.",
    keyBenefit: "Unwind with live music, curated beverages, and conversation.",
    image: "/images/lounge-bar.jpg",
    imageAlt: "The Lounge bar counter and velvet barstools beside panoramic train windows",
  },
  {
    id: "bathroom",
    name: "En-Suite & Carriage Washrooms",
    subtitle: "Hot Water & Marble Finishes",
    description:
      "Black-and-gold veined marble surfaces, heated water systems, and frosted brass-framed windows.",
    keyBenefit: "Hotel-grade refreshment effortlessly while the train is in motion.",
    image: "/images/facility-bathroom.jpg",
    imageAlt: "Luxury black-marble onboard bathroom with hot water system and brass-trimmed frosted window",
  },
  {
    id: "kitchen",
    name: "Smoke-Free Culinary Galley",
    subtitle: "Live On-Board Preparation",
    description:
      "Modern stainless steel kitchen carriage supporting live cooking and multi-course service for up to 91 passengers.",
    keyBenefit: "Warm, restaurant-caliber dishes plated fresh to order.",
    image: "/images/facility-kitchen.jpg",
    imageAlt: "Clean stainless steel culinary galley inside The Nusantara Explorer",
  },
  {
    id: "connectivity",
    name: "Entertainment & Wi-Fi",
    subtitle: "Upgraded Onboard Systems [TBC]",
    description:
      "Suite widescreen displays, ambient ceiling acoustics, and upgraded onboard communication & Wi-Fi connectivity.",
    keyBenefit: "Stay seamlessly connected or immersed in curated films.",
    image: "/images/lounge-clavinova.png",
    imageAlt: "Close-up of the Yamaha Clavinova piano inside The Nusantara Explorer Lounge",
    tbc: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Golden Lantern Corridor",
    category: "Interior",
    image: "/images/hero-corridor.png",
    alt: "Guest strolling through the warmly lit gold-and-kawung corridor aboard The Nusantara Explorer",
    aspect: "landscape",
  },
  {
    id: "g2",
    title: "Signature Wayang Gunungan Suite",
    category: "Cabins",
    image: "/images/cabin-signature-alt.jpg",
    alt: "Signature Class suite showing Wayang Gunungan lattice headboard and batik duvet",
    aspect: "portrait",
  },
  {
    id: "g3",
    title: "Evening Clavinova Piano",
    category: "Lounge",
    image: "/images/lounge-clavinova.png",
    alt: "Clavinova piano keys glowing beneath warm Lounge lighting",
    aspect: "landscape",
  },
  {
    id: "g4",
    title: "Grand Restaurant Table Setting",
    category: "Dining",
    image: "/images/dining-meeting.png",
    alt: "Dining table dressed with Indonesian kue and gold-trimmed service",
    aspect: "landscape",
  },
  {
    id: "g5",
    title: "Signature Suite Living & Screen",
    category: "Cabins",
    image: "/images/cabin-entertainment.png",
    alt: "Signature suite sofa, widescreen display, and carved brass trim",
    aspect: "landscape",
  },
  {
    id: "g6",
    title: "Panoramic Lounge & Bar",
    category: "Lounge",
    image: "/images/lounge-piano.jpg",
    alt: "Full-length view of The Lounge with swivel seating and piano",
    aspect: "landscape",
  },
  {
    id: "g7",
    title: "Advance Class Double Berth",
    category: "Cabins",
    image: "/images/cabin-advance.jpg",
    alt: "Advance Class bedroom with woven batik runner and warm wall sconces",
    aspect: "landscape",
  },
  {
    id: "g8",
    title: "Grand Restaurant in Motion",
    category: "Dining",
    image: "/images/dining-window.jpg",
    alt: "Grand Restaurant dining carriage with Java countryside passing outside the windows",
    aspect: "landscape",
  },
  {
    id: "g9",
    title: "Compact Class Sanctuary",
    category: "Cabins",
    image: "/images/cabin-compact.jpg",
    alt: "Compact Class cabin with cushioned daybed and Javanese batik wall art",
    aspect: "portrait",
  },
  {
    id: "g10",
    title: "Marble En-Suite Washroom",
    category: "Interior",
    image: "/images/facility-bathroom.jpg",
    alt: "Black-and-gold veined marble bathroom aboard The Nusantara Explorer",
    aspect: "portrait",
  },
  {
    id: "g11",
    title: "Lounge Cocktail & Bar",
    category: "Lounge",
    image: "/images/lounge-bar.jpg",
    alt: "Marble bar counter with brass ribbing and velvet stools in The Lounge",
    aspect: "portrait",
  },
  {
    id: "g12",
    title: "Archipelago Inspiration",
    category: "Nusantara",
    image: "/images/nusantara-landscape.png",
    alt: "Dramatic Indonesian archipelago bay and mountain ridge",
    aspect: "landscape",
  },
];

export const BRAND_PILLARS = [
  {
    id: "elegan",
    wordId: "ELEGAN",
    wordEn: "Elegant",
    detail: "Refined proportions, brass trim, and unhurried service without excess.",
  },
  {
    id: "hangat",
    wordId: "HANGAT",
    wordEn: "Warm",
    detail: "Golden ambient lighting and gracious Indonesian hospitality at every turn.",
  },
  {
    id: "berbudaya",
    wordId: "BERBUDAYA",
    wordEn: "Cultured",
    detail: "Batik Kawung, Wayang Gunungan, and regional cuisine woven into every coach.",
  },
  {
    id: "tenang",
    wordId: "TENANG",
    wordEn: "Calm",
    detail: "Acoustic cabin insulation and generous space for unhurried slow travel.",
  },
  {
    id: "berkesan",
    wordId: "BERKESAN",
    wordEn: "Memorable",
    detail: "Hand-built at Balai Yasa Surabaya Gubeng for milestone voyages across Java.",
  },
];

// Real FAQ items addressing all 5 Business Requirements topics (fixes Audit #3 Lorem Ipsum)
export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is",
    question: "What is KAI The Nusantara Explorer?",
    answer:
      "The Nusantara Explorer is PT Kereta Api Indonesia’s (KAI) premier luxury cultural tourist train, conceived as a cruise ship on rails. Hand-crafted by KAI engineers at Balai Yasa Surabaya Gubeng, the train blends private sleeper cabins, fine dining, a piano lounge, and authentic Indonesian batik and wayang artistry for curated open trips and private charters.",
  },
  {
    id: "routes",
    question: "What routes, schedules, and durations are available?",
    answer:
      "Voyages operate along Java’s scenic Northern and Southern rail corridors connecting Jakarta, Bandung, Cirebon, Semarang, Yogyakarta, Solo, and Surabaya. Because The Nusantara Explorer runs on curated open-trip releases and private charters rather than daily commuter schedules, exact departure dates and durations [TBC] are shared personally after you submit a travel inquiry.",
  },
  {
    id: "classes",
    question: "How do Compact, Advance, and Signature cabin classes differ?",
    answer:
      "The train offers three sleeper tiers in ascending order of space and privacy: Compact Class features a private daybed cabin with shared carriage luxury washrooms; Advance Class offers a dedicated double sleeping berth for couples; and Signature Class provides our largest private suite with a Wayang Gunungan brass headboard, sofa lounge, widescreen display, and private en-suite marble bathroom. Detailed square-meter specifications are pending final Business confirmation [TBC].",
  },
  {
    id: "booking-pricing",
    question: "How do booking, pricing, and inquiries work?",
    answer:
      "During our launch phase, online ticket checkout and real-time seat selection are not enabled. Every voyage begins with a personal travel inquiry via our Plan Your Journey form or WhatsApp concierge. Our Business team reviews your preferred route, dates, passenger count, and cabin tier, then prepares a tailored quotation and itinerary before confirming your reservation.",
  },
  {
    id: "policies",
    question: "Are meals included, and what are the luggage & children policies?",
    answer:
      "Curated multi-course onboard dining and lounge refreshments are integrated into voyage packages. Detailed allowances for luggage dimensions, infant/children accommodations, dietary preferences, and accessibility requests [TBC] are coordinated directly by our Business team upon inquiry so every detail is prepared prior to embarkation.",
  },
];
