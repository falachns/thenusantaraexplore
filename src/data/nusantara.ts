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
    id: "viaduct",
    label: "Highland Viaduct Passage",
    image: "/images/train-viaduct-cikubang.webp",
    alt: "The Nusantara Explorer black and gold carriages traversing a misty Indonesian highland steel viaduct",
  },
  {
    id: "dining-presidential",
    label: "Presidential Dining Carriage",
    image: "/images/dining-crimson-salon.webp",
    alt: "Presidential dining salon featuring crimson and gold batik walls, marble tables, and panoramic windows",
  },
  {
    id: "livery-exterior",
    label: "Batik Kawung Livery",
    image: "/images/train-exterior-kawung.webp",
    alt: "The Nusantara Explorer exterior coachwork adorned with gold Batik Kawung motifs on deep emerald",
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
    image: "/images/hero-corridor.webp",
    alt: "Guest strolling through the warmly lit gold-and-kawung corridor inside The Nusantara Explorer",
  },
  {
    id: "dining",
    tag: "THE DINING EXPERIENCE",
    title: "Bespoke Gastronomy in Motion",
    subtitle: "Curated Nusantara fine dining",
    description:
      "Wayang artistry and brass lattice screens frame multi-course regional menus plated fresh on board.",
    image: "/images/dining-meeting.webp",
    alt: "Private dining table set with traditional Indonesian delicacies, glassware, and floral centerpiece",
  },
  {
    id: "lounge",
    tag: "THE LOUNGE",
    title: "An Intimate Evening Piano Salon",
    subtitle: "Live melodies & panoramic views",
    description:
      "Plush swivel armchairs, a private bar, and a live Clavinova piano create an unhurried evening gathering space.",
    image: "/images/lounge-clavinova.webp",
    alt: "Clavinova piano keys glowing beneath warm Lounge ceiling lighting aboard The Nusantara Explorer",
  },
  {
    id: "suites",
    tag: "PRIVATE SUITES",
    title: "Artisan Sleeper Sanctuaries",
    subtitle: "Wayang Gunungan & Batik Kawung detail",
    description:
      "Tailored upholstery and blackout blinds meet Indonesian brass metalwork and custom batik textiles.",
    image: "/images/cabin-signature.webp",
    alt: "Signature Class sleeper suite aboard The Nusantara Explorer featuring Wayang Gunungan brass headboard and Batik Kawung bedding",
  },
  {
    id: "corridor",
    tag: "COACH ARCHITECTURE",
    title: "Balai Yasa Brasswork",
    subtitle: "Handcrafted carriage details",
    description:
      "Intricate batik paneling and warm brass wall sconces illuminate quiet evening passages across the archipelago.",
    image: "/images/interior-corridor.webp",
    alt: "Warm golden corridor inside The Nusantara Explorer train with ceiling lanterns and patterned batik carpet",
  },
  {
    id: "exterior",
    tag: "EXTERIOR COACHWORK",
    title: "Advance Class Coach Livery",
    subtitle: "Gold emblem on emerald steel",
    description:
      "Distinguished gold lettering on deep emerald coachwork signals an unhurried standard of rail travel.",
    image: "/images/train-exterior-advance.webp",
    alt: "Close-up of The Nusantara Explorer green and gold exterior carriage inscribed with Advanced Class",
  },
  {
    id: "panorama",
    tag: "PANORAMIC DINING",
    title: "Indonesian Landscape Windows",
    subtitle: "Uninterrupted scenic rail vistas",
    description:
      "Wide brass-framed dining windows trace volcanoes, emerald rice terraces, and coastal plains in quiet comfort.",
    image: "/images/dining-window.webp",
    alt: "Scenic window vista inside The Nusantara Explorer Grand Restaurant overlooking Indonesian countryside",
  },
  {
    id: "heritage",
    tag: "CULTURAL HEARTLANDS",
    title: "Ancient Archipelago Monuments",
    subtitle: "Journeys past timeless temples",
    description:
      "Curated passages connect modern Jakarta with Indonesia's sacred stone monuments and royal cities.",
    image: "/images/heritage-prambanan.webp",
    alt: "Prambanan temple spires bathed in golden sunlight beneath dramatic Indonesian skies",
  },
];

export const ROUTE_CORRIDORS: RouteCorridor[] = [
  {
    id: "southern",
    name: "Southern Cultural Corridor",
    subtitle: "",
    format: "Charter & Curated Open Trip",
    duration: "Schedule confirmed per release [TBC]",
    stops: [
      { city: "Jakarta (Gambir)", note: "VIP departure" },
      { city: "Bandung", note: "Priangan highlands" },
      { city: "Yogyakarta", note: "Royal heritage" },
      { city: "Solo Balapan", note: "Batik heartland" },
      { city: "Surabaya (Gubeng)", note: "Eastern terminus" },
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
    name: "Northern Heritage Corridor",
    subtitle: "",
    format: "Private Charter & State Voyages",
    duration: "Custom multi-day itinerary [TBC]",
    stops: [
      { city: "Jakarta (Gambir)", note: "Capital embarkation" },
      { city: "Cirebon", note: "Batik crossroads" },
      { city: "Semarang (Tawang)", note: "Heritage port" },
      { city: "Surabaya (Pasar Turi)", note: "Eastern gateway" },
    ],
    included: [
      "Tailored charter timings & stopovers",
      "Bespoke dining & executive briefing setup",
      "Private lounge & concierge service",
      "Ground coordination upon request",
    ],
    image: "/images/dining-window.webp",
    imageAlt: "View through the Grand Restaurant panoramic windows along Indonesia's railway corridor",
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
    image: "/images/cabin-compact-wide.webp",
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
    image: "/images/cabin-advance-wide.webp",
    imageAlt: "Advance Class private double cabin with sunlit window, batik bed runner, and brass reading lamps",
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
    image: "/images/cabin-entertainment.webp",
    imageAlt: "Signature Class flagship suite featuring Wayang Gunungan gold lattice headboard, double bed, sofa, and widescreen display",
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
    id: "dining",
    name: "Grand Restaurant",
    subtitle: "Fine Dining Carriage",
    keyBenefit: "Freshly prepared multi-course Nusantara dining with panoramic windows.",
    image: "/images/dining-restaurant.webp",
    imageAlt: "Grand Restaurant carriage featuring marble dining table, brass partitions, and traditional wayang wall motifs",
  },
  {
    id: "lounge",
    name: "The Lounge & Piano Bar",
    subtitle: "Salon & Entertainment",
    keyBenefit: "Swivel salon chairs, private bar service, and live Clavinova piano evenings.",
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
    image: "/images/galley-chef-live.webp",
    imageAlt: "Executive chef preparing fresh Indonesian cuisine inside the stainless steel smoke-free onboard galley",
  },
  {
    id: "cabins",
    name: "Private Sleeper Cabins",
    subtitle: "",
    keyBenefit:
      "Acoustic sanctuary with Indonesian textile craft, widescreen displays, and upgraded onboard Wi-Fi [TBC].",
    image: "/images/cabin-advance.webp",
    imageAlt: "Private sleeper suite interior with Batik wall craft, double sleeping berth, and evening ambient lighting",
    tbc: true,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Crossing Cikubang Viaduct",
    category: "Nusantara",
    image: "/images/train-viaduct-cikubang.webp",
    alt: "Aerial view of The Nusantara Explorer black and gold train crossing Cikubang railway viaduct",
  },
  {
    id: "g2",
    title: "Handcrafted Batik Kawung Livery",
    category: "Interior",
    image: "/images/train-exterior-kawung.webp",
    alt: "The Nusantara Explorer carriage exterior showing emerald and gold Batik Kawung motif",
  },
  {
    id: "g3",
    title: "Flame-Batik Dining Hall",
    category: "Dining",
    image: "/images/dining-dark-flame.webp",
    alt: "Dining carriage featuring black leather chairs, flame-motif batik carpet, and golden ceiling",
  },
  {
    id: "g4",
    title: "Presidential Crimson Dining Salon",
    category: "Dining",
    image: "/images/dining-crimson-salon.webp",
    alt: "VIP dining salon with crimson and gold batik wall screens and marble banquet table",
  },
  {
    id: "g5",
    title: "Signature Brass Gunungan Suite",
    category: "Cabins",
    image: "/images/cabin-signature-alt.webp",
    alt: "Signature Class suite showing Wayang Gunungan lattice headboard and batik duvet",
  },
  {
    id: "g6",
    title: "Compact Class Corner Sanctuary",
    category: "Cabins",
    image: "/images/cabin-compact.webp",
    alt: "Compact Class cabin showing vertical daylight blind, reading nook, and batik upholstery",
  },
  {
    id: "g7",
    title: "Advance Class Coach Insignia",
    category: "Interior",
    image: "/images/train-exterior-advance.webp",
    alt: "Close-up of emerald green coachwork marked Advanced Class The Nusantara Explorer KAI",
  },
  {
    id: "g8",
    title: "Garuda Filigree Table Service",
    category: "Dining",
    image: "/images/dining-garuda-welcome.webp",
    alt: "Onboard dining hospitality before illuminated brass Garuda and Wayang partition screen",
  },
  {
    id: "g9",
    title: "The Lounge Bar Counter",
    category: "Lounge",
    image: "/images/lounge-bar.webp",
    alt: "Marble bar counter with brass ribbing and velvet stools in The Lounge",
  },
  {
    id: "g10",
    title: "Golden Lantern Corridor",
    category: "Interior",
    image: "/images/hero-corridor.webp",
    alt: "Guest strolling through the warmly lit gold-and-kawung corridor aboard The Nusantara Explorer",
  },
  {
    id: "g11",
    title: "Archipelago Coastal Horizons",
    category: "Nusantara",
    image: "/images/nusantara-landscape.webp",
    alt: "Dramatic Indonesian archipelago bay and volcanic mountain ridge",
  },
  {
    id: "g12",
    title: "Sacred Heritage Monuments",
    category: "Nusantara",
    image: "/images/heritage-prambanan.webp",
    alt: "Ancient Indonesian stone temple spires under sunlit skies",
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
      "Voyages traverse Indonesia's Northern and Southern rail corridors linking Jakarta, Bandung, Cirebon, Semarang, Yogyakarta, Solo, and Surabaya. Exact dates and durations [TBC] are confirmed upon inquiry.",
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
