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
  /** Display price, e.g. "From $179" */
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
    short: "We load it, haul it and sort what can be donated or recycled.",
    description:
      "Furniture, appliances, renovation debris and whole-unit cleanouts. Priced by how much space your items take in the trailer, quoted before we lift anything.",
    includes: [
      "Two-person crew does all the lifting",
      "Upfront price by load size",
      "Donation and recycling drop-offs",
      "Sweep-up after loading",
    ],
    priceFrom: "From $179",
    priceNote: "Quarter load. Single items from $99.",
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
      "What needs to go? Note anything heavy (appliances, hot tubs, concrete) and where it is (basement, garage, upstairs).",
    targetMargin: 0.5,
    businessFriendly: true,
  },
  {
    slug: "moving-help",
    name: "Moving help",
    group: "Haul & move",
    short: "Two strong movers by the hour. You rent the truck, we do the lifting.",
    description:
      "Loading and unloading help for apartments, townhouses and offices. Book by the hour with a two-hour minimum.",
    includes: [
      "Two-person crew with dollies, straps and blankets",
      "Loading, unloading or both",
      "Furniture disassembly on request",
      "Add junk haul-away for what you leave behind",
    ],
    priceFrom: "$90/hr",
    priceNote: "Two movers, two-hour minimum.",
    months: [],
    sizeOptions: [
      "Studio or 1-bedroom",
      "2-bedroom",
      "3-bedroom or house",
      "Office",
    ],
    sizeLabel: "Size of the move",
    detailsPrompt:
      "Loading, unloading or both? Include both addresses if unloading, floors, elevators, and any heavy items.",
    targetMargin: 0.45,
    businessFriendly: true,
  },
  {
    slug: "office-cleaning",
    name: "Office cleaning",
    group: "Clean",
    short: "Evening cleaning for offices and clinics on a set schedule.",
    description:
      "Recurring cleaning for offices, clinics and dental practices from 1,500 to 10,000 sq ft. Bonded cleaners, checklists and photo proof after every visit.",
    includes: [
      "Evening or weekend visits on your schedule",
      "Checklist and photo report every visit",
      "Clinic-grade disinfection for exam rooms",
      "One point of contact",
    ],
    priceFrom: "Custom quote",
    priceNote: "Typically $0.10–0.25 per sq ft per visit.",
    months: [],
    sizeOptions: [
      "Under 2,000 sq ft",
      "2,000–5,000 sq ft",
      "5,000–10,000 sq ft",
      "Over 10,000 sq ft",
    ],
    sizeLabel: "Space size",
    detailsPrompt:
      "Type of space (office, clinic, dental), how often you want cleaning, and anything specific (kitchens, washrooms, floors).",
    targetMargin: 0.45,
    businessFriendly: true,
  },
  {
    slug: "move-out-cleaning",
    name: "Move-out & turnover cleaning",
    group: "Clean",
    short: "Deep cleans that get units ready to rent or hand back.",
    description:
      "For tenants, landlords, property managers and short-term rental hosts. Ovens, fridges, baseboards, walls and floors, with a photo checklist for every room.",
    includes: [
      "Kitchen deep clean including oven and fridge",
      "Bathrooms, baseboards, walls and floors",
      "Photo checklist for every room",
      "Add junk removal or carpet shampoo",
    ],
    priceFrom: "From $300",
    priceNote: "One-bedroom unit. Larger homes quoted by size.",
    months: [],
    sizeOptions: [
      "Studio or 1-bedroom",
      "2-bedroom",
      "3-bedroom",
      "4+ bedroom house",
    ],
    sizeLabel: "Unit size",
    detailsPrompt:
      "Is the unit empty? Any problem areas (oven, carpets, pet hair)? Property managers: list units if booking several.",
    targetMargin: 0.54,
    businessFriendly: true,
  },
  {
    slug: "power-washing",
    name: "Power washing",
    group: "Outdoor",
    short: "Driveways, siding, decks and garage floors.",
    description:
      "Commercial-grade pressure and soft washing for concrete, siding, decks, fences and garage floors.",
    includes: [
      "Surface cleaner for streak-free concrete",
      "Soft wash for siding",
      "Oil stain treatment",
      "Rinse-down of windows and walkways",
    ],
    priceFrom: "From $120",
    priceNote: "Driveways. House exteriors from $250.",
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
      "Approximate size, surface type (concrete, pavers, vinyl, wood) and any stains.",
    targetMargin: 0.54,
    businessFriendly: true,
  },
  {
    slug: "lawn-care",
    name: "Lawn care",
    group: "Outdoor",
    short: "Weekly mowing, trimming and spring cleanups.",
    description:
      "Weekly or bi-weekly cuts on a set route from mid-May to mid-September, plus spring and fall cleanups.",
    includes: [
      "Mowing, trimming and edging",
      "Clippings blown off hard surfaces",
      "Same crew on the same day each week",
      "Spring and fall cleanups",
    ],
    priceFrom: "From $45/cut",
    priceNote: "Standard city lot, weekly plan.",
    months: [5, 6, 7, 8, 9],
    sizeOptions: [
      "Weekly plan",
      "Bi-weekly plan",
      "One-time cut",
      "Spring or fall cleanup",
    ],
    sizeLabel: "Plan",
    detailsPrompt:
      "Front, back or both? Lot size, gates, dogs, and anything we should avoid.",
    targetMargin: 0.37,
    businessFriendly: true,
  },
  {
    slug: "windows-gutters",
    name: "Windows & gutters",
    group: "Outdoor",
    short: "Streak-free windows in spring, clear gutters in fall.",
    description:
      "Exterior and interior window cleaning and eavestrough clearing for one- and two-storey homes and storefronts.",
    includes: [
      "Water-fed pole for upper windows",
      "Screens and sills wiped",
      "Gutters cleared and downspouts flushed",
      "Before and after photos",
    ],
    priceFrom: "From $130",
    priceNote: "Windows. Gutters from $100.",
    months: [4, 5, 6, 7, 8, 9, 10],
    sizeOptions: [
      "Windows, exterior",
      "Windows, inside and out",
      "Gutters",
      "Windows and gutters",
    ],
    sizeLabel: "Service",
    detailsPrompt:
      "Number of storeys, roughly how many windows, and roof access notes.",
    targetMargin: 0.55,
    businessFriendly: true,
  },
  {
    slug: "garage-cleanout",
    name: "Garage cleanout",
    group: "Haul & move",
    short: "Clear the garage, haul the junk, wash the floor.",
    description:
      "One visit: we sort, haul away what you don't want and power wash the floor so you can park again.",
    includes: [
      "Sorting into keep, donate and dump",
      "Junk haul-away",
      "Floor power wash",
      "Shelving reorganized on request",
    ],
    priceFrom: "From $350",
    priceNote: "Single garage with a half load of junk.",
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
      "Monthly plans that keep driveways and sidewalks clear within the city's 48-hour rule, including ice melt.",
    includes: [
      "Clearing after every snowfall",
      "Sidewalks, driveway and front steps",
      "Ice melt on walkways",
      "Photo confirmation after each visit",
    ],
    priceFrom: "From $200/month",
    priceNote: "Standard driveway and walks, November to March.",
    months: [11, 12, 1, 2, 3],
    sizeOptions: [
      "Sidewalks only",
      "Single driveway and walks",
      "Double driveway and walks",
      "Commercial lot",
    ],
    sizeLabel: "Property",
    detailsPrompt:
      "Corner lot? Back lane access? Any steps, ramps or areas to avoid?",
    targetMargin: 0.35,
    businessFriendly: true,
  },
  {
    slug: "holiday-lights",
    name: "Holiday lights",
    group: "Seasonal",
    short: "Installed in fall, taken down in January, stored by us.",
    description:
      "Commercial-grade lights on your roofline, trees and shrubs. We install, maintain, remove and store them each year.",
    includes: [
      "Lights supplied, or we hang yours",
      "Roofline, trees and shrubs",
      "Repairs during the season",
      "January takedown and storage",
    ],
    priceFrom: "From $450",
    priceNote: "Standard roofline, install and takedown included.",
    months: [9, 10, 11, 12, 1],
    sizeOptions: [
      "Bungalow roofline",
      "Two-storey roofline",
      "Roofline and trees",
      "Storefront or commercial",
    ],
    sizeLabel: "Display",
    detailsPrompt:
      "Colour preference (warm white, multi), trees to wrap, and outlet locations.",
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
