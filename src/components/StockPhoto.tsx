import { photoUrl, type Photo } from "@/lib/photos";

/** A cropped stock photo with a soft green placeholder while it loads. */
export function StockPhoto({
  photo,
  width,
  height,
  className = "",
  eager = false,
}: {
  photo: Photo;
  width: number;
  height: number;
  className?: string;
  eager?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={photoUrl(photo, width, height)}
      srcSet={`${photoUrl(photo, width, height)} 1x, ${photoUrl(photo, width * 2, height * 2)} 2x`}
      alt={photo.alt}
      width={width}
      height={height}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`bg-[#e3f1e8] object-cover ${className}`}
    />
  );
}
