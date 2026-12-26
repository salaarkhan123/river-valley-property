import type { ServiceSlug } from "@/lib/services";

const BRAND = "#2c7a4b";

const ICONS: Record<ServiceSlug, React.ReactNode> = {
  "junk-removal": (
    <>
      <path d="M6 34V20h22v14" />
      <path d="M28 26h8l5 5v3H28" />
      <circle cx="13" cy="36" r="3" />
      <circle cx="34" cy="36" r="3" />
      <path d="M11 20v-6h7v6M19 20v-9h7v9" stroke={BRAND} />
    </>
  ),
  "moving-help": (
    <>
      <rect x="10" y="16" width="20" height="18" rx="2" />
      <path d="M10 22h20" />
      <path d="M34 10v26h6" stroke={BRAND} />
      <circle cx="37" cy="38" r="2.5" stroke={BRAND} />
    </>
  ),
  "office-cleaning": (
    <>
      <rect x="8" y="8" width="24" height="32" rx="2" />
      <path d="M14 15h4M22 15h4M14 22h4M22 22h4M14 29h4M22 29h4" />
      <path d="M38 14l1.5 3.5L43 19l-3.5 1.5L38 24l-1.5-3.5L33 19l3.5-1.5Z" stroke={BRAND} />
    </>
  ),
  "move-out-cleaning": (
    <>
      <path d="M8 22L24 9l16 13" />
      <path d="M12 19v20h24V19" />
      <path d="M19 39V28h10v11" />
      <path d="M33 6l1.2 2.8L37 10l-2.8 1.2L33 14l-1.2-2.8L29 10l2.8-1.2Z" stroke={BRAND} />
    </>
  ),
  "power-washing": (
    <>
      <path d="M8 12h12l4 6" />
      <path d="M24 18l-6 10M24 18l0 12M24 18l6 10" stroke={BRAND} />
      <path d="M6 38h36" />
      <rect x="4" y="8" width="8" height="8" rx="2" />
    </>
  ),
  "lawn-care": (
    <>
      <path d="M6 38h36" />
      <path d="M10 38c0-6 2-10 2-10s2 4 2 10M20 38c0-8 3-14 3-14s3 6 3 14M32 38c0-6 2-10 2-10s2 4 2 10" stroke={BRAND} />
      <path d="M8 18l6-8 6 8 6-8 6 8 6-8" />
    </>
  ),
  "windows-gutters": (
    <>
      <rect x="10" y="12" width="28" height="26" rx="2" />
      <path d="M24 12v26M10 25h28" />
      <path d="M6 8h36" stroke={BRAND} />
      <path d="M40 8v8" stroke={BRAND} />
    </>
  ),
  "garage-cleanout": (
    <>
      <path d="M6 18L24 8l18 10v22H6Z" />
      <path d="M12 40V24h24v16" />
      <path d="M12 29h24M12 34h24" stroke={BRAND} />
    </>
  ),
  "snow-removal": (
    <>
      <path d="M24 6v20M16 10l8 6 8-6M16 22l8-6 8 6" stroke={BRAND} />
      <path d="M6 38h20l6-8h10" />
      <path d="M32 30v8" />
    </>
  ),
  "holiday-lights": (
    <>
      <path d="M4 14c6 6 14 8 20 8s14-2 20-8" />
      <circle cx="10" cy="22" r="3" stroke={BRAND} />
      <circle cx="24" cy="26" r="3" stroke={BRAND} />
      <circle cx="38" cy="22" r="3" stroke={BRAND} />
      <path d="M10 19v-2M24 23v-2M38 19v-2" />
    </>
  ),
};

export function ServiceIcon({ slug, size = 44 }: { slug: ServiceSlug; size?: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      aria-hidden="true"
      fill="none"
      stroke="#1d1d1f"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[slug]}
    </svg>
  );
}
