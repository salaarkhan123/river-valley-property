export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="32" height="32" rx="8" fill="var(--color-river-800)" />
        <path
          d="M5 21c3.5-3 6.5-3 10 0s6.5 3 12 0"
          stroke="var(--color-sand-100)"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M9 15l5-5 4 4 2-2 4 4"
          stroke="var(--color-amber-600)"
          strokeWidth="2.2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="leading-tight">
        <span className="block font-serif text-[1.05rem] font-semibold tracking-tight text-river-900">
          River Valley
        </span>
        <span className="block text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted">
          Property Co.
        </span>
      </span>
    </span>
  );
}
