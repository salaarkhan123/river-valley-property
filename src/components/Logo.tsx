export function Logo({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <svg width={compact ? 24 : 30} height={compact ? 24 : 30} viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
        <rect width="32" height="32" rx="8" fill="var(--color-brand)" />
        <path d="M5 21c3.5-3 6.5-3 10 0s6.5 3 12 0" stroke="#ffffff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M9 15l5-5 4 4 2-2 4 4" stroke="var(--color-accent)" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={`whitespace-nowrap font-semibold tracking-[-0.01em] text-ink ${compact ? "text-[15px]" : "text-[17px]"}`}>
        River Valley
        <span className={`font-normal text-mute ${compact ? "hidden sm:inline" : ""}`}> Cleaning &amp; Hauling</span>
      </span>
    </span>
  );
}
