export type ServiceSlug =
  | "junk-removal"
  | "moving-help"
  | "office-cleaning"
  | "move-out-cleaning"
  | "power-washing"
  | "lawn-care"
  | "windows-gutters"
  | "garage-cleanout"
  | "snow-removal"
  | "holiday-lights";

export type ServiceGroup = "Haul & move" | "Clean" | "Outdoor" | "Seasonal";

export interface Service {
  slug: ServiceSlug;
  name: string;
  group: ServiceGroup;
  short: string;
  description: string;
  includes: string[];
  /** Price label shown on the site. Every job is quoted, so this is "Free quote". */
  priceFrom: string;
  priceNote: string;
  /** Months the service runs, 1 = January. Empty = all year. */
  months: number[];
  /** Options shown in the booking form to size the job */
  sizeOptions: string[];
  sizeLabel: string;
  detailsPrompt: string;
  /** Contribution margin target used by the job numbers view (0–1) */
  targetMargin: number;
  businessFriendly: boolean;
}

export const SERVICES: Service[] = [
  {
    slug: "junk-removal",
    name: "Junk removal",
    group: "Haul & move",
    short: "We load it, haul it and donate or recycle what we can.",
    description:
      "Furniture, appliances, renovation debris and full cleanouts. You pay for the trailer space you fill, quoted before we lift anything.",
    includes: [
      "Two-person crew does the lifting",
      "Upfront price by load size",
      "Donation and recycling drop-offs",
      "Sweep-up after loading",
    ],
    priceFrom: "Free quote",
    priceNote:
      "Priced by the trailer space you fill. Text a photo for a quick answer.",
    months: [],
    sizeOptions: [
      "Single item",
      "Quarter load",
      "Half load",
      "Three-quarter load",
      "Full load",
      "Not sure",
    ],
    sizeLabel: "Roughly how much?",
    detailsPrompt:
      "What needs to go, and where is it (basement, garage, upstairs)? Mention anything heavy.",
    targetMargin: 0.5,
    businessFriendly: true,
  },
  {
    slug: "moving-help",
    name: "Moving help",
    group: "Haul & move",
    short: "Two movers by the hour. You rent the truck, we lift.",
    description:
      "Loading and unloading for apartments, houses and offices. Booked by the hour, two-hour minimum.",
    includes: [
      "Two movers with dollies, straps and blankets",
      "Loading, unloading or both",
      "Furniture disassembly on request",
      "Junk haul-away as an add-on",
    ],
    priceFrom: "Free quote",
    priceNote: "Priced by the hour for two movers.",
    months: [],
    sizeOptions: [
      "Studio or 1-bedroom",
      "2-bedroom",
      "3-bedroom or house",
      "Office",
    ],
    sizeLabel: "Size of the move",
    detailsPrompt:
      "Loading, unloading or both? Add the second address, floors, elevators and heavy items.",
    targetMargin: 0.45,
    businessFriendly: true,
  },
  {
    slug: "office-cleaning",
    name: "Office cleaning",
    group: "Clean",
    short: "Evening cleaning for offices and clinics on a set schedule.",
    description:
      "Scheduled cleaning for offices, clinics and dental practices, with a checklist and photos after every visit.",
    includes: [
      "Eco-friendly cleaning products",
      "Evening or weekend visits",
      "Checklist and photos every visit",
      "Exam rooms disinfected",
      "One point of contact",
    ],
    priceFrom: "Free quote",
    priceNote: "Priced by floor area and how often we come.",
    months: [],
    sizeOptions: [
      "Under 2,000 sq ft",
      "2,000–5,000 sq ft",
      "5,000–10,000 sq ft",
      "Over 10,000 sq ft",
    ],
    sizeLabel: "Space size",
    detailsPrompt:
      "Type of space, how often you want cleaning, and any focus areas (kitchen, washrooms, floors).",
    targetMargin: 0.45,
    businessFriendly: true,
  },
  {
    slug: "move-out-cleaning",
    name: "Move-out & turnover cleaning",
    group: "Clean",
    short: "Deep cleans that get a unit ready to rent or hand back.",
    description:
      "For tenants, landlords, property managers and rental hosts. Every room deep cleaned, with a photo checklist.",
    includes: [
      "Eco-friendly cleaning products",
      "Kitchen, including oven and fridge",
      "Bathrooms, baseboards, walls and floors",
      "Photo checklist for every room",
      "Junk removal or carpet shampoo as add-ons",
    ],
    priceFrom: "Free quote",
    priceNote: "Priced by the size of the unit.",
    months: [],
    sizeOptions: [
      "Studio or 1-bedroom",
      "2-bedroom",
      "3-bedroom",
      "4+ bedroom house",
    ],
    sizeLabel: "Unit size",
    detailsPrompt:
      "Is the unit empty? Any problem areas (oven, carpets, pet hair)? Booking several units? List them.",
    targetMargin: 0.54,
    businessFriendly: true,
  },
  {
    slug: "power-washing",
    name: "Power washing",
    group: "Outdoor",
    short: "Driveways, siding, decks and garage floors.",
    description:
      "Pressure and soft washing for concrete, siding, decks, fences and garage floors.",
    includes: [
      "Even, streak-free concrete",
      "Soft wash for siding",
      "Oil stain treatment",
      "Windows and walkways rinsed",
    ],
    priceFrom: "Free quote",
    priceNote: "Priced by the surface and its size.",
    months: [4, 5, 6, 7, 8, 9, 10],
    sizeOptions: [
      "Driveway",
      "Garage floor",
      "Deck or patio",
      "House siding",
      "Several surfaces",
    ],
    sizeLabel: "What needs washing?",
    detailsPrompt:
      "Rough size, surface (concrete, pavers, vinyl, wood) and any stains.",
    targetMargin: 0.54,
    businessFriendly: true,
  },
  {
    slug: "lawn-care",
    name: "Lawn care",
    group: "Outdoor",
    short: "Weekly mowing, trimming and spring cleanups.",
    description:
      "Weekly or bi-weekly cuts from mid-May to mid-September, plus spring and fall cleanups.",
    includes: [
      "Mowing, trimming and edging",
      "Clippings blown off walks and driveway",
      "Same day each week",
      "Spring and fall cleanups",
    ],
    priceFrom: "Free quote",
    priceNote: "Priced by lot size, per cut or per month.",
    months: [5, 6, 7, 8, 9],
    sizeOptions: [
      "Weekly plan",
      "Bi-weekly plan",
      "One-time cut",
      "Spring or fall cleanup",
    ],
    sizeLabel: "Plan",
    detailsPrompt:
      "Front, back or both? Lot size, gates, dogs and anything to avoid.",
    targetMargin: 0.37,
    businessFriendly: true,
  },
  {
    slug: "windows-gutters",
    name: "Windows & gutters",
    group: "Outdoor",
    short: "Streak-free windows in spring, clear gutters in fall.",
    description:
      "Window cleaning and gutter clearing for one- and two-storey homes and storefronts.",
    includes: [
      "Water-fed pole for upper windows",
      "Screens and sills wiped",
      "Gutters cleared and downspouts flushed",
      "Before and after photos",
    ],
    priceFrom: "Free quote",
    priceNote: "Priced by window count and roofline.",
    months: [4, 5, 6, 7, 8, 9, 10],
    sizeOptions: [
      "Windows, exterior",
      "Windows, inside and out",
      "Gutters",
      "Windows and gutters",
    ],
    sizeLabel: "Service",
    detailsPrompt: "Storeys, rough window count and roof access.",
    targetMargin: 0.55,
    businessFriendly: true,
  },
  {
    slug: "garage-cleanout",
    name: "Garage cleanout",
    group: "Haul & move",
    short: "Clear the garage, haul the junk, wash the floor.",
    description:
      "In one visit we sort, haul away what you don't want and power wash the floor.",
    includes: [
      "Sorting into keep, donate and dump",
      "Junk haul-away",
      "Floor power wash",
      "Shelving reorganized on request",
    ],
    priceFrom: "Free quote",
    priceNote: "Priced by garage size and how much goes.",
    months: [4, 5, 6, 7, 8, 9, 10],
    sizeOptions: ["Single garage", "Double garage", "Triple or oversized"],
    sizeLabel: "Garage size",
    detailsPrompt: "How full is it, and what's in there? Any heavy items?",
    targetMargin: 0.49,
    businessFriendly: false,
  },
  {
    slug: "snow-removal",
    name: "Snow removal",
    group: "Seasonal",
    short: "Driveways and walks cleared after every snowfall.",
    description:
      "Monthly plans that keep your driveway and sidewalks clear, ice melt included.",
    includes: [
      "Clearing after every snowfall",
      "Sidewalks, driveway and front steps",
      "Ice melt on walkways",
      "Photo after each visit",
    ],
    priceFrom: "Free quote",
    priceNote: "Priced per month by driveway and walks.",
    months: [11, 12, 1, 2, 3],
    sizeOptions: [
      "Sidewalks only",
      "Single driveway and walks",
      "Double driveway and walks",
      "Commercial lot",
    ],
    sizeLabel: "Property",
    detailsPrompt: "Corner lot? Back lane? Any steps, ramps or areas to avoid?",
    targetMargin: 0.35,
    businessFriendly: true,
  },
  {
    slug: "holiday-lights",
    name: "Holiday lights",
    group: "Seasonal",
    short: "Up in fall, down in January, stored by us.",
    description:
      "Lights on your roofline, trees and shrubs. We install, repair, take down and store them.",
    includes: [
      "Lights supplied, or we hang yours",
      "Roofline, trees and shrubs",
      "Repairs during the season",
      "January takedown and storage",
    ],
    priceFrom: "Free quote",
    priceNote: "Priced by roofline. Takedown included.",
    months: [9, 10, 11, 12, 1],
    sizeOptions: [
      "Bungalow roofline",
      "Two-storey roofline",
      "Roofline and trees",
      "Storefront or commercial",
    ],
    sizeLabel: "Display",
    detailsPrompt:
      "Colour (warm white or multi), trees to wrap and where your outlets are.",
    targetMargin: 0.45,
    businessFriendly: true,
  },
];

export const SERVICE_GROUPS: ServiceGroup[] = [
  "Haul & move",
  "Clean",
  "Outdoor",
  "Seasonal",
];

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export function seasonLabel(service: Service): string {
  if (service.months.length === 0) return "All year";
  const first = service.months[0];
  const last = service.months[service.months.length - 1];
  return `${MONTHS[first - 1]}–${MONTHS[last - 1]}`;
}

/** True when the given month (1–12) is inside the service season. */
export function inSeason(service: Service, month: number): boolean {
  return service.months.length === 0 || service.months.includes(month);
}

export const TIME_WINDOWS = [
  { value: "morning", label: "Morning (8am–12pm)" },
  { value: "afternoon", label: "Afternoon (12–4pm)" },
  { value: "evening", label: "Evening (4–8pm)" },
  { value: "flexible", label: "Flexible" },
] as const;
