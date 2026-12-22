export type StaySlug = "hill-pavilion" | "misty-stilt-cabin";

export type GalleryCategory = "All" | "Architecture" | "Stilt Cabin" | "Veranda & Grounds";

export interface ResortPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  /** CSS object-position tuned so rooflines, brand emblem, and steel stilts stay uncropped */
  objectPosition: string;
  /** Natural approximate aspect class for uncropped presentation */
  aspectClass: string;
  width: number;
  height: number;
}

export interface Stay {
  slug: StaySlug;
  name: string;
  eyebrow: string;
  tagline: string;
  description: string;
  longDescription: string[];
  maxGuests: number;
  bedroomsLabel: string;
  settingLabel: string;
  rateLabel: string;
  rateNote: string;
  heroImageId: string;
  galleryImageIds: string[];
  highlights: string[];
  amenities: string[];
  idealFor: string[];
  checkInNote: string;
}

export interface PolicyGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface ExperienceItem {
  title: string;
  description: string;
  timing: string;
}

const rawWhatsappDigits = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919000000000"
).replace(/\D/g, "");

export const RESORT = {
  name: "Lakshmi vanam",
  shortName: "Lakshmi vanam",
  domain: "lakshmivanam.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://lakshmivanam.com",
  tagline: "Terracotta warmth, hill breeze, and quiet forest mornings.",
  description:
    "An intimate nature retreat featuring a lime-plaster octagonal hill pavilion and an elevated thatched stilt cabin tucked into misty woodland slopes.",
  location: {
    region: "Western Ghats Foothills · Private Forest Estate",
    addressPlaceholder:
      "Exact estate pin and gate directions are shared upon booking confirmation.",
    arrivalTip:
      "Best approached during daylight hours. Private parking is available on the lower estate drive, with a gentle stone-step walk to the pavilion and forest trail to the stilt cabin.",
  },
  contact: {
    whatsappNumber: rawWhatsappDigits.length >= 8 ? rawWhatsappDigits : "919000000000",
    phoneDisplay: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+91 90000 00000",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "stays@lakshmivanam.com",
    instagramUrl:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL ??
      "https://www.instagram.com/staylakshmivanam",
    instagramDmUrl: "https://ig.me/m/staylakshmivanam",
    instagramHandle: "@staylakshmivanam",
    responseWindow: "Usually replies within 2 hours (8:00 AM – 9:00 PM IST)",
  },
  timings: {
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    quietHours: "10:00 PM – 7:00 AM",
  },
} as const;

export const PHOTOS: Record<string, ResortPhoto> = {
  "hero-branding": {
    id: "hero-branding",
    src: "/images/hero-branding.jpg",
    alt: "Lakshmi vanam octagonal terracotta-roofed hill pavilion glowing at sunset with curved stone steps and forest canopy",
    title: "Sunset over the Octagonal Pavilion",
    caption:
      "Warm lime-plaster walls, tiered clay-tile roofing, and soft evening light framing the curved stone entrance.",
    category: "Architecture",
    objectPosition: "50% 42%",
    aspectClass: "aspect-[4/5]",
    width: 1200,
    height: 1472,
  },
  "veranda-swing": {
    id: "veranda-swing",
    src: "/images/veranda-swing.jpg",
    alt: "Curved terracotta roof overhang above the Lakshmi vanam veranda with teak doors, glowing amber lanterns, and a porch swing",
    title: "The Lantern Veranda & Swing",
    caption:
      "A sheltered stone-tiled veranda designed for unhurried coffee, reading, and listening to birdsong as lanterns come alive.",
    category: "Veranda & Grounds",
    objectPosition: "50% 48%",
    aspectClass: "aspect-[3/4]",
    width: 1200,
    height: 1600,
  },
  "exterior-hill": {
    id: "exterior-hill",
    src: "/images/exterior-hill.jpg",
    alt: "Wide golden-hour view of the terracotta-roofed main pavilion resting on a natural hill boulder surrounded by greenery",
    title: "The Pavilion on the Ridge",
    caption:
      "Built gently over natural hillside stone, opening out to bright skies, potted foliage, and dense green tree cover.",
    category: "Architecture",
    objectPosition: "50% 58%",
    aspectClass: "aspect-[16/11]",
    width: 1600,
    height: 1068,
  },
  "stilt-cabin-mist-1": {
    id: "stilt-cabin-mist-1",
    src: "/images/stilt-cabin-mist-1.jpg",
    alt: "Elevated thatched-roof stilt cabin standing on dark steel stilts beneath misty green mountain slopes",
    title: "Misty Stilt Cabin — Forest Elevation",
    caption:
      "Raised lightly on dark steel stilts above stone terracing so rain, roots, and hillside mist move freely below.",
    category: "Stilt Cabin",
    objectPosition: "50% 54%",
    aspectClass: "aspect-[9/10]",
    width: 1200,
    height: 1344,
  },
  "stilt-cabin-mist-2": {
    id: "stilt-cabin-mist-2",
    src: "/images/stilt-cabin-mist-2.jpg",
    alt: "Sunlit mist filtering through tall forest trees behind the thatched stilt cabin balcony and steel stilts",
    title: "Morning Light Through the Canopy",
    caption:
      "Side profile of the stilt retreat when morning cloud drifts low across the hillside canopy.",
    category: "Stilt Cabin",
    objectPosition: "50% 56%",
    aspectClass: "aspect-[9/10]",
    width: 1200,
    height: 1344,
  },
};

export const PHOTO_LIST: ResortPhoto[] = [
  PHOTOS["hero-branding"]!,
  PHOTOS["exterior-hill"]!,
  PHOTOS["veranda-swing"]!,
  PHOTOS["stilt-cabin-mist-1"]!,
  PHOTOS["stilt-cabin-mist-2"]!,
];

export const STAYS: Stay[] = [
  {
    slug: "hill-pavilion",
    name: "The Octagonal Hill Pavilion",
    eyebrow: "Main Sanctuary · Terracotta & Lime Plaster",
    tagline:
      "A serene hillside residence crowned by a double-tiered terracotta roof, curving stone steps, and a lantern-lit veranda swing.",
    description:
      "Resting naturally above a granite boulder and wrapped in warm lime-plaster walls, the pavilion opens to golden sunsets, garden walkways, and deep forest shade.",
    longDescription: [
      "Designed around a breezy octagonal core, the main pavilion stays naturally cool through warm afternoons and glows softly at dusk. Its tiered clay-tile roof draws warm air upward while framing generous views of the surrounding canopy.",
      "Outside, a curved terracotta overhang shelters teak-framed rooms, hanging amber lanterns, and a quiet veranda swing overlooking the stone walkway and green lawn. It is ideal for families or small groups seeking calm architecture with generous outdoor breathing room.",
    ],
    maxGuests: 6,
    bedroomsLabel: "Private multi-room pavilion",
    settingLabel: "Elevated ridge · Garden & sunset view",
    rateLabel: "On direct inquiry",
    rateNote: "Seasonal direct-booking tariff shared on WhatsApp or email — no platform fees.",
    heroImageId: "exterior-hill",
    galleryImageIds: ["exterior-hill", "hero-branding", "veranda-swing"],
    highlights: [
      "Double-tiered terracotta roof with natural upper ventilation",
      "Wide sheltered veranda with porch swing and warm pendant lanterns",
      "Curved stone entry steps and landscaped garden pathway",
      "Warm lime-plaster interiors paired with teak doors and glass portals",
    ],
    amenities: [
      "Air-conditioned sleeping quarters",
      "En-suite bathrooms with hot water",
      "Private veranda seating & swing",
      "Garden walkway & hillside terrace rail",
      "Power backup for lighting & essentials",
      "On-site estate caretaker assistance",
    ],
    idealFor: ["Families", "Slow weekend retreats", "Small groups (up to 6)"],
    checkInNote: "Step access from parking; let us know in advance if guests prefer minimal stairs.",
  },
  {
    slug: "misty-stilt-cabin",
    name: "The Misty Stilt Cabin",
    eyebrow: "Forest Hideaway · Elevated On Stilts",
    tagline:
      "A thatched woodland perch floating above stone terracing and dark steel stilts, wrapped in drifting hill mist.",
    description:
      "Tucked deeper along the tree-lined slope, this compact elevated cabin puts you at eye level with thick forest foliage, morning cloud, and quiet mountain ridges.",
    longDescription: [
      "Engineered on slender dark steel stilts over a dry-stone retaining base, the cabin leaves the hillside contours intact while giving guests a private balcony suspended among young teak and woodland trees.",
      "On misty mornings and monsoon afternoons, low cloud rolls straight across the mountain slope behind the thatch roofline. Step outside with a warm cup for an unfiltered, phone-free forest stay.",
    ],
    maxGuests: 2,
    bedroomsLabel: "1 elevated studio cabin",
    settingLabel: "Forest slope · Misty hill canopy view",
    rateLabel: "On direct inquiry",
    rateNote: "Direct seasonal rate shared on request — best suited for unhurried 2-night stays.",
    heroImageId: "stilt-cabin-mist-1",
    galleryImageIds: ["stilt-cabin-mist-1", "stilt-cabin-mist-2"],
    highlights: [
      "Natural thatched roof over an elevated steel-stilt frame",
      "Private balcony with lounge chairs facing misty mountain slopes",
      "Secluded woodland setting framed by dense native foliage",
      "Climate-controlled cabin comfort with generous natural daylight",
    ],
    amenities: [
      "Air-conditioning for warm days",
      "Private covered sit-out deck with chairs",
      "En-suite bath & essential toiletries",
      "Sliding glass doors framing the valley",
      "Fresh drinking water & kettle setup",
      "Dedicated quiet-zone seclusion",
    ],
    idealFor: ["Couples", "Solo writers & creators", "Nature photographers"],
    checkInNote: "Accessed via an unpaved hillside footpath and short stair climb — pack light bags.",
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    title: "Dawn Mist & Birdsong",
    description:
      "Watch cool cloud drift through the forest slopes from the stilt cabin balcony or step onto the pavilion terrace as first light clears the ridge.",
    timing: "6:00 AM – 8:00 AM",
  },
  {
    title: "Veranda Swing & Slow Reading",
    description:
      "Settle beneath the curved terracotta overhang with a book, warm chai, and steady breezes framed by teak doors and garden greenery.",
    timing: "All afternoon",
  },
  {
    title: "Golden-Hour Garden Walk",
    description:
      "Stroll along the stone-tiled perimeter path as sunset light warms the lime-plaster facade and evening lanterns blink on.",
    timing: "5:30 PM – 6:45 PM",
  },
  {
    title: "Quiet Starlit Evenings",
    description:
      "With minimal surrounding glare and gentle quiet hours after 10 PM, evenings settle naturally into conversation, rest, and deep sleep.",
    timing: "After dusk",
  },
];

export const POLICY_GROUPS: PolicyGroup[] = [
  {
    id: "check-in-out",
    title: "Check-in & Check-out",
    summary: "Unhurried arrivals help you enjoy daylight views across the hills.",
    items: [
      `Standard check-in is ${RESORT.timings.checkIn} and check-out is ${RESORT.timings.checkOut}.`,
      "Early check-in or late check-out is gladly considered subject to prior occupancy.",
      "Please carry a valid government-issued photo ID for all adult guests at check-in.",
      "For smoother navigation, we recommend arriving before sunset.",
    ],
  },
  {
    id: "booking-cancellation",
    title: "Direct Booking & Cancellation",
    summary: "Clear terms confirmed in writing before any advance is collected.",
    items: [
      "Submitting an inquiry holds no payment and creates no automatic charge.",
      "Once dates are confirmed over WhatsApp or email, we share the exact tariff and booking hold details.",
      "Standard flexible policy: free date shift or refund on cancellations made 7+ days prior to arrival (final terms confirmed on your booking note).",
      "Peak holiday and long-weekend dates may carry tailored minimum-stay or cancellation terms.",
    ],
  },
  {
    id: "nature-respect",
    title: "Nature, Quiet Hours & Etiquette",
    summary: "Lakshmi vanam is a restful forest sanctuary shared with local wildlife.",
    items: [
      `Quiet hours are gently observed from ${RESORT.timings.quietHours}; loud outdoor speakers are not permitted.`,
      "Please keep balcony doors latched when stepping out so forest insects and curious wildlife stay outdoors.",
      "Help us keep the ridge pristine — avoid single-use plastics and never litter along trails or stone beds.",
      "Smoking is permitted only in designated outdoor spots, away from the thatched stilt cabin roof.",
    ],
  },
  {
    id: "access-comfort",
    title: "Terrain, Connectivity & Essentials",
    summary: "Know what to expect so you pack comfortably for a hill stay.",
    items: [
      "The stilt cabin sits on sloped terrain with stairs and natural rock paths — sturdy footwear is recommended during wet weather.",
      "Mobile signal in hillside forests can fluctuate; download offline maps before departing the main town.",
      "Meal arrangements (home-style breakfast/dinner preferences) are coordinated in advance when you book.",
      "Reach us directly on WhatsApp or email for dietary requests, extra bedding, or accessibility questions.",
    ],
  },
];

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  "All",
  "Architecture",
  "Stilt Cabin",
  "Veranda & Grounds",
];

export function getPhotoById(id: string): ResortPhoto | undefined {
  return PHOTOS[id];
}

export function getStayBySlug(slug: string): Stay | undefined {
  return STAYS.find((stay) => stay.slug === slug);
}
