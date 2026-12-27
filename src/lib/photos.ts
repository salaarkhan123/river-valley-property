import type { ServiceSlug } from "./services";

/**
 * Stock photos, loaded straight from Unsplash (free for commercial use).
 * To change a photo, replace its `id` with the part after "photo-" in an
 * images.unsplash.com address, or point `src` at a file in /public.
 * Replace these with photos of real jobs as soon as you have them.
 */
export interface Photo {
  id: string;
  alt: string;
  credit: string;
}

export const HERO_PHOTO: Photo = {
  id: "1758273238415-01ec03d9ef27",
  alt: "A cleaner mopping the floor of a bright living room",
  credit: "Vitaly Gariev",
};

export const SERVICE_PHOTOS: Partial<Record<ServiceSlug, Photo>> = {
  "junk-removal": { id: "1781425009053-2baffa997d8c", alt: "A white pickup truck loaded high with black garbage bags", credit: "iridial" },
  "moving-help": { id: "1758523670991-ee93bc48d81d", alt: "A couple carrying moving boxes into a new home", credit: "Vitaly Gariev" },
  "office-cleaning": { id: "1627905646269-7f034dcc5738", alt: "Gloved hands wiping a desk with a spray bottle and cloth", credit: "Towfiqu barbhuiya" },
  "move-out-cleaning": { id: "1757387240036-d7eb9b096c40", alt: "A bright, clean kitchen with white cabinets", credit: "Clay Banks" },
  "lawn-care": { id: "1734303023491-db8037a21f09", alt: "A lawn being mowed", credit: "Michael Smith" },
  "windows-gutters": { id: "1797323111122-e28dab83f8cc", alt: "A person cleaning a glass panel with a squeegee", credit: "Andreas Conrad" },
  "garage-cleanout": { id: "1726929219819-b90904f9d329", alt: "A cluttered garage packed with stored items", credit: "Clay Banks" },
  "snow-removal": { id: "1576029765637-2931132ba2d4", alt: "Snow being cleared with a snow blower", credit: "Victor Figueroa" },
  "holiday-lights": { id: "1796315299192-e423b61608b9", alt: "A house trimmed with string lights on a snowy night", credit: "Allen Boguslavsky" },
};

export function photoUrl(photo: Photo, width: number, height: number): string {
  return `https://images.unsplash.com/photo-${photo.id}?auto=format&fit=crop&w=${width}&h=${height}&q=70`;
}
