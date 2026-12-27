/**
 * Heavy wordmark: the name in Archivo Black over a green "Cleaning & Hauling" bar.
 * Sizes are in em so the whole mark scales from one font-size.
 */
const SIZES = {
  sm: { name: "text-[19px]", icons: false },
  md: { name: "text-[18px] sm:text-[22px]", icons: false },
  lg: { name: "text-[40px]", icons: true },
} as const;

function Sparkle() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[0.32em] w-[0.32em] shrink-0">
      <path d="M12 1Q14.9 9.1 23 12Q14.9 14.9 12 23Q9.1 14.9 1 12Q9.1 9.1 12 1z" fill="var(--color-accent)" />
    </svg>
  );
}

function Truck() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" className="h-[0.32em] w-[0.6em] shrink-0">
      <g fill="var(--color-accent)">
        <rect width="76" height="46" rx="4" />
        <path d="M80 14h20c3 0 5 1 7 4l10 14c2 2 3 4 3 7v7H80z" />
        <rect y="48" width="120" height="5" rx="2.5" />
        <circle cx="24" cy="54" r="10" />
        <circle cx="96" cy="54" r="10" />
      </g>
      <g fill="var(--color-brand)">
        <path d="M87 20h12l9 13H87z" />
        <circle cx="24" cy="54" r="4" />
        <circle cx="96" cy="54" r="4" />
      </g>
    </svg>
  );
}

export function Logo({
  size,
  compact = false,
  stacked = false,
  className = "",
}: {
  size?: keyof typeof SIZES;
  /** Older props, kept so existing callers keep working. */
  compact?: boolean;
  stacked?: boolean;
  className?: string;
}) {
  const s = SIZES[size ?? (stacked ? "sm" : compact ? "md" : "lg")];
  return (
    <span className={`inline-flex flex-col ${s.name} ${className}`}>
      <span className="logo-name whitespace-nowrap uppercase leading-[0.9] text-forest">River Valley</span>
      <span
        className={`mt-[0.17em] flex items-center rounded-[0.1em] bg-brand ${
          s.icons ? "justify-between px-[0.24em] py-[0.13em]" : "justify-center py-[0.14em]"
        }`}
      >
        {s.icons ? <Sparkle /> : null}
        <span
          className={`whitespace-nowrap font-display font-extrabold uppercase leading-none text-white ${
            s.icons ? "text-[0.29em] tracking-[0.215em]" : "text-[0.37em] tracking-[0.13em]"
          }`}
        >
          Cleaning &amp; Hauling
        </span>
        {s.icons ? <Truck /> : null}
      </span>
    </span>
  );
}
