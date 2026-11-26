export interface NavItem {
  label: string;
  href: string;
}

export interface ExperienceSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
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
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface HeroSlide {
  id: string;
  label: string;
  image: string;
  alt: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "lounge",
    label: "The Piano Lounge Salon",
    image: "/images/lounge-piano.webp",
    alt: "Panoramic Lounge carriage with ivory swivel armchairs, private bar counter, and grand piano",
  },
  {
    id: "corridor",
    label: "Golden Kawung Corridor",
    image: "/images/interior-corridor.webp",
    alt: "Warmly illuminated Batik Kawung and brass corridor inside The Nusantara Explorer VVIP train",
  },
  {
    id: "dining",
    label: "Grand Restaurant Service",
    image: "/images/dining-meeting.webp",
    alt: "Private dining setting aboard The Nusantara Explorer featuring Indonesian culinary presentation",
  },
  {
    id: "suite",
    label: "Signature Private Sanctuary",
    image: "/images/cabin-entertainment.webp",
    alt: "VVIP sleeper suite interior with carved brass details, Wayang motifs, and panoramic windows",
  },
];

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
    title: "Serene Kawung Corridors",
    subtitle: "Acoustic sanctuary with brass & batik craft",
    description:
      "Warm lantern lighting traces carved brass trim and custom batik carpets along sound-insulated carriages.",
    image: "/images/interior-corridor.webp",
    alt: "Warm golden corridor inside The Nusantara Explorer train with ceiling lanterns and patterned batik carpet",
  },
  {
    id: "dining",
    tag: "THE DINING EXPERIENCE",
    title: "Bespoke Gastronomy in Motion",
    subtitle: "Curated Nusantara fine dining",
    description:
      "Wayang artistry and brass lattice screens frame multi-course regional menus plated fresh on board.",
    image: "/images/dining-restaurant.webp",
    alt: "The Nusantara Explorer Grand Restaurant carriage featuring marble dining table, brass partitions, and traditional wayang wall motifs",
  },
  {
    id: "lounge",
    tag: "THE LOUNGE",
    title: "An Intimate Evening Piano Salon",
    subtitle: "Live melodies & panoramic views",
    description:
      "Plush swivel armchairs, a private bar, and a live Clavinova piano create an unhurried evening gathering space.",
    image: "/images/lounge-piano.webp",
    alt: "The Nusantara Explorer Lounge carriage with ivory swivel chairs, gold ceiling accents, bar counter, and piano",
  },
  {
    id: "suites",
    tag: "PRIVATE SUITES",
    title: "Artisan Sleeper Sanctuaries",
    subtitle: "Wayang Gunungan & Batik Kawung detail",
    description:
      "Tailored upholstery and blackout blinds meet Javanese brass metalwork and custom batik textiles.",
    image: "/images/cabin-signature.webp",
    alt: "Signature Class sleeper suite aboard The Nusantara Explorer featuring Wayang Gunungan brass headboard and Batik Kawung bedding",
  },
  {
    id: "kitchen",
    tag: "CULINARY GALLEY",
    title: "Modern Smoke-Free Galley",
    subtitle: "Live culinary preparation on board",
    description:
      "A bespoke stainless steel galley enables our culinary brigade to serve warm, freshly plated courses throughout the journey.",
    image: "/images/facility-kitchen.webp",
    alt: "Stainless steel onboard kitchen galley aboard The Nusantara Explorer prepared for live culinary service",
  },
  {
    id: "meeting",
    tag: "MEETING WITH THE VIEW",
    title: "Private Executive & Diplomatic Table",
    subtitle: "Bespoke dining & high tea salon",
    description:
      "Designed for state charters, executive briefings, and private celebrations framed by Java's landscapes.",
    image: "/images/dining-meeting.webp",
    alt: "Private executive dining table set with traditional Indonesian delicacies, glassware, and floral centerpiece",
  },
  {
    id: "panorama",
    tag: "PANORAMIC DINING",
    title: "Java Landscape Windows",
    subtitle: "Uninterrupted scenic rail vistas",
    description:
      "Wide brass-framed dining windows trace volcanoes, emerald rice terraces, and coastal plains in quiet comfort.",
    image: "/images/dining-window.webp",
    alt: "Scenic window vista inside The Nusantara Explorer Grand Restaurant overlooking Java countryside",
  },
  {
    id: "bar",
    tag: "LOUNGE BAR",
    title: "Crafted Evening Refreshments",
    subtitle: "Velvet seating & private bar service",
    description:
      "Hand-ribbed brass bar counters and bespoke non-alcoholic botanicals served through twilight across Java.",
    image: "/images/lounge-bar.webp",
    alt: "Marble bar counter with velvet stools beside panoramic train windows inside The Lounge",
  },
];

export const ROUTE_CORRIDORS: RouteCorridor[] = [
  {
    id: "southern",
    name: "Java Southern Cultural Corridor",
    subtitle: "Highlands, royal heritage cities & misty mountain viaducts",
    format: "Charter & Curated Open Trip",
    duration: "Schedule confirmed per release [TBC]",
    stops: [
      { city: "Jakarta (Gambir)", note: "VIP departure" },
      { city: "Bandung", note: "Priangan highlands" },
      { city: "Yogyakarta", note: "Royal heritage" },
      { city: "Solo Balapan", note: "Batik heartland" },
      { city: "Surabaya (Gubeng)", note: "East Java terminus" },
    ],
    included: [
      "Private sleeper cabin across the voyage",
      "Multi-course onboard dining & refreshments",
      "Lounge, live piano & panoramic carriage",
      "Dedicated train hospitality, no hotel check-in",
    ],
    image: "/images/nusantara-landscape.webp",
    imageAlt: "Scenic Indonesian coastal and mountain landscape representing Nusantara Explorer cultural destinations",
  },
  {
    id: "northern",
    name: "Java Northern Heritage Corridor",
    subtitle: "Coastal plains, historic port towns & Java's northern spine",
    format: "Private Charter & State Voyages",
    duration: "Custom multi-day itinerary [TBC]",
    stops: [
      { city: "Jakarta (Gambir)", note: "Capital embarkation" },
      { city: "Cirebon", note: "Batik crossroads" },
      { city: "Semarang (Tawang)", note: "Heritage port" },
      { city: "Surabaya (Pasar Turi)", note: "East Java gateway" },
    ],
    included: [
      "Tailored charter timings & stopovers",
      "Bespoke dining & executive briefing setup",
      "Private lounge & concierge service",
      "Ground coordination upon request",
    ],
    image: "/images/dining-window.webp",
    imageAlt: "View through the Grand Restaurant panoramic windows along Java's railway corridor",
  },
];

export const CABIN_CLASSES: CabinClass[] = [
  {
    id: "compact",
    name: "Compact Class",
    officialLabel: "COMPACT",
    tagline: "Intimate solo & duo sanctuary",
    description:
      "Streamlined private sleeper cabin with daylight blinds, batik wall motifs, and shared luxury carriage washrooms.",
    image: "/images/cabin-compact.webp",
    imageAlt: "Compact Class sleeper cabin with cushioned daybed, cream roman blind, and blue-gold batik wall panel",
    specs: {
      capacity: "1–2 Guests [TBC]",
      bedConfig: "Day Sofa / Single Sleeper [TBC]",
      bathroom: "Shared Carriage Luxury Washroom",
      cabinSize: "Pending Business Spec [TBC]",
      entertainment: "Reading Light & Audio [TBC]",
      highlights: [
        "Lockable private cabin with panoramic window",
        "Batik wall paneling & brass rail trim",
        "Grand Restaurant & Piano Lounge access",
      ],
    },
  },
  {
    id: "advance",
    name: "Advance Class",
    officialLabel: "ADVANCE",
    tagline: "Balanced private comfort for couples",
    description:
      "Proportioned for two guests with a dedicated double sleeping berth, batik runner, and brass reading sconces.",
    image: "/images/cabin-advance.webp",
    imageAlt: "Advance Class private double cabin with upholstered headboard, batik bed runner, and brass reading lamps",
    specs: {
      capacity: "2 Guests [TBC]",
      bedConfig: "Dedicated Double Bed [TBC]",
      bathroom: "Shared / Dedicated Access [TBC]",
      cabinSize: "Pending Business Spec [TBC]",
      entertainment: "Ambient Lighting & Power",
      highlights: [
        "Dedicated double bed with batik runner",
        "Brass sconces & panoramic window",
        "Grand Restaurant & Piano Lounge access",
      ],
    },
  },
  {
    id: "signature",
    name: "Signature Class",
    officialLabel: "SIGNATURE",
    tagline: "Flagship private suite & en-suite bath",
    description:
      "Expansive suite crowned by a glowing Wayang Gunungan brass headboard, private sofa lounge, and marble en-suite bathroom.",
    image: "/images/cabin-signature-alt.webp",
    imageAlt: "Signature Class flagship suite featuring Wayang Gunungan gold lattice headboard, double bed, sofa, and Kawung carpet",
    specs: {
      capacity: "2 Guests (+ Lounge) [TBC]",
      bedConfig: "Flagship Double Bed + Sofa",
      bathroom: "Private En-Suite Marble Bath",
      cabinSize: "Largest Suite Tier [TBC]",
      entertainment: "Widescreen Display & Lounge",
      highlights: [
        "Wayang Gunungan & Kawung headboard",
        "Private marble washroom with hot water",
        "Sofa lounge & widescreen entertainment",
      ],
    },
  },
];

export const FACILITIES: FacilityItem[] = [
  {
    id: "cabins",
    name: "Private Sleeper Cabins",
    subtitle: "Compact · Advance · Signature",
    keyBenefit: "Acoustic privacy and Indonesian textile craft across overnight corridors.",
    image: "/images/cabin-entertainment.webp",
    imageAlt: "Private sleeper suite interior with widescreen display, double bed, and Wayang motif paneling",
  },
  {
    id: "dining",
    name: "Grand Restaurant",
    subtitle: "Fine Dining Carriage",
    keyBenefit: "Freshly prepared multi-course Nusantara dining served with panoramic views.",
    image: "/images/dining-meeting.webp",
    imageAlt: "Grand Restaurant carriage table set with golden placemats and Indonesian delicacies",
  },
  {
    id: "lounge",
    name: "The Lounge & Piano Bar",
    subtitle: "Salon & Entertainment",
    keyBenefit: "Swivel salon chairs, bar service, and live Clavinova piano evenings.",
    image: "/images/lounge-bar.webp",
    imageAlt: "The Lounge bar counter and velvet barstools beside panoramic train windows",
  },
  {
    id: "bathroom",
    name: "Marble Washrooms",
    subtitle: "En-Suite & Carriage Baths",
    keyBenefit: "Heated water systems and black-and-gold marble comfort in motion.",
    image: "/images/facility-bathroom.webp",
    imageAlt: "Luxury black-marble onboard bathroom with hot water system and brass-trimmed frosted window",
  },
  {
    id: "kitchen",
    name: "Smoke-Free Galley",
    subtitle: "Live Culinary Service",
    keyBenefit: "Modern stainless steel kitchen supporting warm dishes plated to order.",
    image: "/images/facility-kitchen.webp",
    imageAlt: "Clean stainless steel culinary galley inside The Nusantara Explorer",
  },
  {
    id: "connectivity",
    name: "Entertainment & Wi-Fi",
    subtitle: "Upgraded Systems [TBC]",
    keyBenefit: "Suite widescreen displays and upgraded onboard connectivity.",
    image: "/images/lounge-clavinova.webp",
    imageAlt: "Close-up of the Yamaha Clavinova piano inside The Nusantara Explorer Lounge",
    tbc: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Golden Lantern Corridor",
    category: "Interior",
    image: "/images/hero-corridor.webp",
    alt: "Guest strolling through the warmly lit gold-and-kawung corridor aboard The Nusantara Explorer",
  },
  {
    id: "g2",
    title: "Signature Wayang Gunungan Suite",
    category: "Cabins",
    image: "/images/cabin-signature-alt.webp",
    alt: "Signature Class suite showing Wayang Gunungan lattice headboard and batik duvet",
  },
  {
    id: "g3",
    title: "Evening Clavinova Piano",
    category: "Lounge",
    image: "/images/lounge-clavinova.webp",
    alt: "Clavinova piano keys glowing beneath warm Lounge lighting",
  },
  {
    id: "g4",
    title: "Grand Restaurant Table Setting",
    category: "Dining",
    image: "/images/dining-meeting.webp",
    alt: "Dining table dressed with Indonesian kue and gold-trimmed service",
  },
  {
    id: "g5",
    title: "Signature Suite Living & Screen",
    category: "Cabins",
    image: "/images/cabin-entertainment.webp",
    alt: "Signature suite sofa, widescreen display, and carved brass trim",
  },
  {
    id: "g6",
    title: "Panoramic Lounge & Bar",
    category: "Lounge",
    image: "/images/lounge-piano.webp",
    alt: "Full-length view of The Lounge with swivel seating and piano",
  },
  {
    id: "g7",
    title: "Advance Class Double Berth",
    category: "Cabins",
    image: "/images/cabin-advance.webp",
    alt: "Advance Class bedroom with woven batik runner and warm wall sconces",
  },
  {
    id: "g8",
    title: "Grand Restaurant in Motion",
    category: "Dining",
    image: "/images/dining-window.webp",
    alt: "Grand Restaurant dining carriage with Java countryside passing outside the windows",
  },
  {
    id: "g9",
    title: "Compact Class Sanctuary",
    category: "Cabins",
    image: "/images/cabin-compact.webp",
    alt: "Compact Class cabin with cushioned daybed and Javanese batik wall art",
  },
  {
    id: "g10",
    title: "Marble En-Suite Washroom",
    category: "Interior",
    image: "/images/facility-bathroom.webp",
    alt: "Black-and-gold veined marble bathroom aboard The Nusantara Explorer",
  },
  {
    id: "g11",
    title: "Lounge Cocktail & Bar",
    category: "Lounge",
    image: "/images/lounge-bar.webp",
    alt: "Marble bar counter with brass ribbing and velvet stools in The Lounge",
  },
  {
    id: "g12",
    title: "Archipelago Inspiration",
    category: "Nusantara",
    image: "/images/nusantara-landscape.webp",
    alt: "Dramatic Indonesian archipelago bay and mountain ridge",
  },
];

export const BRAND_PILLARS = [
  { id: "elegant", title: "ELEGANT", subtitle: "Timeless Poise", detail: "Refined brass craft and unhurried grace." },
  { id: "warm", title: "WARM", subtitle: "Gracious Hosting", detail: "Golden lighting and attentive personal care." },
  { id: "cultured", title: "CULTURED", subtitle: "Living Heritage", detail: "Batik Kawung and Wayang artistry throughout." },
  { id: "calm", title: "CALM", subtitle: "Private Serenity", detail: "Acoustic stillness and generous living space." },
  { id: "memorable", title: "MEMORABLE", subtitle: "Artisan Built", detail: "Hand-crafted at Balai Yasa Surabaya Gubeng." },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "what-is",
    question: "What is KAI The Nusantara Explorer?",
    answer:
      "PT Kereta Api Indonesia's flagship luxury tourist train, hand-crafted at Balai Yasa Surabaya Gubeng as an Indonesian cruise on rails for curated open trips and private charters.",
  },
  {
    id: "routes",
    question: "What routes and schedules are available?",
    answer:
      "Voyages traverse Java's Northern and Southern rail corridors linking Jakarta, Bandung, Cirebon, Semarang, Yogyakarta, Solo, and Surabaya. Exact dates and durations [TBC] are confirmed upon inquiry.",
  },
  {
    id: "classes",
    question: "How do Compact, Advance, and Signature classes differ?",
    answer:
      "Compact offers a private daybed cabin with shared luxury washrooms; Advance adds a dedicated double bed; Signature provides our largest suite with a private marble en-suite bathroom and lounge seating.",
  },
  {
    id: "booking-pricing",
    question: "How do booking and pricing work?",
    answer:
      "Submit your travel plan via our Plan Your Journey form or WhatsApp concierge. Our Business team follows up personally with availability and a bespoke quotation before confirming.",
  },
  {
    id: "policies",
    question: "Are meals included, and what about luggage or children?",
    answer:
      "Onboard multi-course dining and lounge refreshments are included in voyage packages. Luggage, dietary, and family policies [TBC] are coordinated directly during your concierge consultation.",
  },
];
