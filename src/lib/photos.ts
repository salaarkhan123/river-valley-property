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
  "junk-removal": { id: "1722927621756-6030e4191867", alt: "Junk piled in front of a garage, ready to haul", credit: "Tsai Derek" },
  "moving-help": { id: "1694715669993-ea0022b470f7", alt: "A mover unloading boxes from a van", credit: "Richard Stachmann" },
  "office-cleaning": { id: "1781637590564-01c65dbf2039", alt: "A cleaner vacuuming an office floor", credit: "web seo" },
  "move-out-cleaning": { id: "1757387240036-d7eb9b096c40", alt: "A bright, clean kitchen", credit: "Clay Banks" },
  "power-washing": { id: "1677956787377-a0f32c0974af", alt: "A worker using a pressure washer", credit: "Adrian Raudaschl" },
  "lawn-care": { id: "1734303023491-db8037a21f09", alt: "A lawn being mowed", credit: "Michael Smith" },
  "garage-cleanout": { id: "1670175035057-eec020c03eb9", alt: "Old items piled outside a house", credit: "Jackson Wilson" },
  "snow-removal": { id: "1576029765637-2931132ba2d4", alt: "Snow being cleared with a snow blower", credit: "Victor Figueroa" },
};

export function photoUrl(photo: Photo, width: number, height: number): string {
  return `https://images.unsplash.com/photo-${photo.id}?auto=format&fit=crop&w=${width}&h=${height}&q=70`;
}
