"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  CleaningScene,
  JunkScene,
  LawnScene,
  LightsScene,
  PowerWashScene,
  SnowScene,
  type SceneProps,
} from "@/components/scenes/scenes";
import { getService, type ServiceSlug } from "@/lib/services";
import motion from "../motion.module.css";

const SLIDES: {
  slug: ServiceSlug;
  title: string;
  text: string;
  Scene: (props: SceneProps) => React.ReactNode;
}[] = [
  {
    slug: "junk-removal",
    title: "Point at it. It's gone.",
    text: "Two people load it all and sort out donations. Quoted by trailer space before we lift a thing.",
    Scene: JunkScene,
  },
  {
    slug: "move-out-cleaning",
    title: "Move-out clean, room by room.",
    text: "Ovens, fridges, baseboards and glass, checked off with photos.",
    Scene: CleaningScene,
  },
  {
    slug: "power-washing",
    title: "Years of grime, gone in an afternoon.",
    text: "Driveways, garage floors, decks and siding, washed without streaks.",
    Scene: PowerWashScene,
  },
  {
    slug: "lawn-care",
    title: "Your lawn, on a weekly schedule.",
    text: "Mowing, trimming and edging on a set route, mid-May to mid-September.",
    Scene: LawnScene,
  },
  {
    slug: "snow-removal",
    title: "Driveways and walks, cleared.",
    text: "Driveways, walks and steps after every snowfall, with ice melt and a photo when it's done.",
    Scene: SnowScene,
  },
  {
    slug: "holiday-lights",
    title: "Up in fall. Down in January.",
    text: "Lights on your roofline and trees. We take them down and store them.",
    Scene: LightsScene,
  },
];

const ROUND =
  "flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-white/25";

function subscribeReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true, // on the server, assume reduced motion so nothing plays before hydration
  );
}

export function StageCarousel() {
  const reduced = usePrefersReducedMotion();
  const [index, setIndex] = useState(0);
  /** null means "follow the motion preference"; a boolean is the visitor's own choice. */
  const [choice, setChoice] = useState<boolean | null>(null);
  const playing = choice ?? !reduced;
  const track = useRef<HTMLDivElement>(null);
  const animating = useRef(false);
  const raf = useRef(0);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  function go(target: number) {
    const el = track.current;
    const next = (target + SLIDES.length) % SLIDES.length;
    setIndex(next);
    if (!el) return;
    cancelAnimationFrame(raf.current);
    const from = el.scrollLeft;
    const to = next * el.clientWidth;
    const duration = reduced ? 0 : 520;
    let start: number | null = null;
    animating.current = true;
    // Snapping would fight the animation, so it is off until we arrive.
    el.style.scrollSnapType = "none";
    const step = (ts: number) => {
      start ??= ts;
      const p = duration ? Math.min(1, (ts - start) / duration) : 1;
      el.scrollLeft = from + (to - from) * (1 - (1 - p) ** 3);
      if (p < 1) {
        raf.current = requestAnimationFrame(step);
        return;
      }
      el.style.scrollSnapType = "x mandatory";
      animating.current = false;
    };
    raf.current = requestAnimationFrame(step);
  }

  function onScroll(event: React.UIEvent<HTMLDivElement>) {
    if (animating.current) return;
    const el = event.currentTarget;
    if (!el.clientWidth) return;
    const current = Math.round(el.scrollLeft / el.clientWidth);
    if (current !== index) setIndex(current);
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What each service looks like"
      className="mx-auto max-w-[1240px] px-4 pb-[72px] sm:px-6 md:pb-[104px]"
    >
      <div className={`${motion.stage} ${motion.grow} stage-wash overflow-hidden rounded-[24px] text-white md:rounded-stage`}>
        <div ref={track} onScroll={onScroll} className={`${motion.track} flex snap-x snap-mandatory overflow-x-auto`}>
          {SLIDES.map(({ slug, title, text, Scene }, i) => {
            const service = getService(slug);
            return (
              <div
                key={slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${SLIDES.length}: ${service?.name}`}
                className="grid min-w-0 flex-[0_0_100%] snap-start items-center gap-7 px-6 pt-9 md:grid-cols-[1fr_1.25fr] md:gap-10 md:px-14 md:pt-14"
              >
                <div className="max-w-md">
                  <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-accent">{service?.name}</p>
                  <h3 className="display mt-3 text-balance text-[clamp(25px,3.1vw,40px)]">
                    {title}
                  </h3>
                  <p className="mt-4 text-[17px] leading-[1.45] text-[#c3cddd]">{text}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <Link
                      href={`/book?service=${slug}`}
                      tabIndex={i === index ? 0 : -1}
                      className="btn-cta px-5 py-2.5 text-[16px]"
                    >
                      Book<span className="sr-only"> {service?.name.toLowerCase()}</span>
                    </Link>
                    <span className="text-[17px] font-semibold">{service?.priceFrom}</span>
                  </div>
                </div>
                <div className="rounded-[18px] bg-stage-panel p-3 ring-1 ring-white/[0.07] md:rounded-[24px] md:p-5">
                  <Scene playing={playing && i === index} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-0.5 px-3 pb-5 pt-5 md:pb-6 md:pt-7">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous service" className={`${ROUND} mr-1`}>
            <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M10 3L5 8l5 5" />
            </svg>
          </button>
          {SLIDES.map(({ slug }, i) => (
            <button
              key={slug}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show ${getService(slug)?.name}`}
              aria-pressed={i === index}
              className="flex h-11 w-[22px] cursor-pointer items-center justify-center"
            >
              <span
                className={`block h-2 rounded transition-all duration-300 ${i === index ? "w-[22px] bg-white" : "w-2 bg-white/35"}`}
              />
            </button>
          ))}
          <button type="button" onClick={() => go(index + 1)} aria-label="Next service" className={`${ROUND} ml-1`}>
            <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3l5 5-5 5" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setChoice(!playing)}
            aria-label={playing ? "Pause the animation" : "Play the animation"}
            className={`${ROUND} ml-1.5`}
          >
            <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden="true" fill="currentColor">
              {playing ? (
                <>
                  <rect x={3} y={2} width={3.5} height={12} rx={1} />
                  <rect x={9.5} y={2} width={3.5} height={12} rx={1} />
                </>
              ) : (
                <path d="M4 2.5v11a.5.5 0 0 0 .77.42l8.5-5.5a.5.5 0 0 0 0-.84l-8.5-5.5A.5.5 0 0 0 4 2.5z" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
