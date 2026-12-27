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

/** Left empty until each photo has been looked at. Services show their icon meanwhile. */
export const SERVICE_PHOTOS: Partial<Record<ServiceSlug, Photo>> = {};

export function photoUrl(photo: Photo, width: number, height: number): string {
  return `https://images.unsplash.com/photo-${photo.id}?auto=format&fit=crop&w=${width}&h=${height}&q=70`;
}
