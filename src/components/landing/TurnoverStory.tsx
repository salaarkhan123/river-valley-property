"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  { title: "Haul", text: "Furniture, boxes and whatever the last tenant left." },
  { title: "Clean", text: "Kitchen, bathrooms, glass and baseboards, with a photo of every room." },
  { title: "Wash", text: "Driveway, walkway and garage floor power washed." },
  { title: "Ready", text: "One invoice. Ready to list or hand back." },
];

const LINE = "#d2d2d7";

/**
 * A rental turnover told on scroll: the section pins and scrolling plays the
 * four steps. With reduced motion, or on small screens, it shows the finished
 * state with every step listed.
 */
export function TurnoverStory() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.set(".tv-step", { opacity: 0.4 });
        gsap.set(".tv-step-0", { opacity: 1 });
        gsap.set(".tv-clean", { scaleX: 0, transformOrigin: "0% 50%" });
        gsap.set(".tv-sign", { y: 40, opacity: 0 });
        gsap.set(".tv-glow", { opacity: 0.15 });
        gsap.set(".tv-sparkle", { scale: 0, opacity: 0, transformOrigin: "50% 50%" });
        gsap.set(".tv-progress", { scaleX: 0, transformOrigin: "0% 50%" });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: ".tv-pin",
            start: "top top",
            end: "+=2600",
            scrub: 0.6,
            pin: true,
            anticipatePin: 1,
          },
        });

        tl.to(".tv-progress", { scaleX: 1, ease: "none", duration: 4 }, 0);

        // 1. Haul
        tl.to(
          ".tv-junk",
          { y: -260, x: 60, rotation: 18, opacity: 0, stagger: 0.12, duration: 0.7 },
          0.15,
        );

        // 2. Clean
        tl.to(".tv-step-0", { opacity: 0.4, duration: 0.2 }, 1)
          .to(".tv-step-1", { opacity: 1, duration: 0.2 }, 1)
          .to(".tv-grime", { scaleX: 0, transformOrigin: "100% 50%", duration: 0.7 }, 1.1)
          .to(".tv-sparkle", { scale: 1, opacity: 1, stagger: 0.08, duration: 0.25 }, 1.55)
          .to(".tv-sparkle", { scale: 0, opacity: 0, duration: 0.2 }, 1.9);

        // 3. Wash
        tl.to(".tv-step-1", { opacity: 0.4, duration: 0.2 }, 2)
          .to(".tv-step-2", { opacity: 1, duration: 0.2 }, 2)
          .to(".tv-clean", { scaleX: 1, duration: 0.8, ease: "none" }, 2.1);

        // 4. Ready
        tl.to(".tv-step-2", { opacity: 0.4, duration: 0.2 }, 3)
          .to(".tv-step-3", { opacity: 1, duration: 0.2 }, 3)
          .to(".tv-glow", { opacity: 0.9, duration: 0.4 }, 3.1)
          .to(".tv-sign", { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, 3.2);
      });

      // Reduced motion or small screens: show the finished turnover.
      mm.add("(prefers-reduced-motion: reduce), (max-width: 767px)", () => {
        gsap.set(".tv-junk, .tv-grime", { opacity: 0 });
        gsap.set(".tv-clean", { scaleX: 1 });
        gsap.set(".tv-sign", { y: 0, opacity: 1 });
        gsap.set(".tv-glow", { opacity: 0.9 });
        gsap.set(".tv-step", { opacity: 1 });
        gsap.set(".tv-progress", { scaleX: 1 });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="turnover" className="bg-band">
      <div className="tv-pin flex items-center py-[72px] md:min-h-screen md:py-0">
        <div className="mx-auto grid w-full max-w-[1080px] items-center gap-10 px-6 md:grid-cols-[1fr_1.2fr] md:gap-14">
          <div>
            <p className="eyebrow">For property managers</p>
            <h2 className="h-section mt-3 md:!text-[clamp(25px,3.1vw,37px)]">
              <span className="block md:whitespace-nowrap">A whole turnover.</span> <span className="block text-brand">One booking.</span>
            </h2>
            <ol className="mt-8 space-y-5">
              {STEPS.map((step, i) => (
                <li key={step.title} className={`tv-step tv-step-${i} flex gap-4`}>
                  <span aria-hidden="true" className="mt-0.5 flex h-8 w-8 flex-none items-center justify-center rounded-full bg-brand text-[15px] font-semibold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-[21px] font-semibold leading-[1.25] tracking-[-0.01em]">{step.title}</h3>
                    <p className="leading-[1.45] text-mute">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div aria-hidden="true" className="mt-8 hidden h-1 overflow-hidden rounded-full bg-[#dcdce2] md:block">
              <div className="tv-progress h-full rounded-full bg-brand" />
            </div>
          </div>

          <div className="rounded-[24px] bg-page p-4 shadow-[0_0_0_1px_rgb(12_35_64/0.06),0_30px_60px_-30px_rgb(12_35_64/0.35)] md:rounded-stage md:p-6">
            <svg viewBox="0 0 600 440" className="h-auto w-full" role="img" aria-label="A house before and after a turnover: junk hauled away, windows cleaned, driveway washed, ready to rent">
              <rect x="0" y="330" width="600" height="110" fill="#e8eef6" />
              {/* driveway */}
              <rect x="120" y="330" width="360" height="104" rx="6" fill="#8a948f" />
              {[[180, 372, 30, 10], [300, 400, 44, 12], [420, 360, 26, 9]].map(([cx, cy, rx, ry]) => (
                <ellipse key={cx} cx={cx} cy={cy} rx={rx} ry={ry} fill="#6f7873" />
              ))}
              <rect className="tv-clean" x="120" y="330" width="360" height="104" rx="6" fill="#d9dee6" />
              {/* house */}
              <rect x="150" y="160" width="300" height="170" fill="#ffffff" stroke={LINE} strokeWidth="3" />
              <path d="M128 168 L300 64 L472 168" fill="#f5f5f7" stroke="#1d1d1f" strokeWidth="4" strokeLinejoin="round" />
              <rect x="276" y="240" width="48" height="90" rx="4" fill="#1d4e89" />
              <circle cx="315" cy="288" r="3" fill="#f2b544" />
              {[180, 350].map((x) => (
                <g key={x}>
                  <rect className="tv-glow" x={x} y="192" width="72" height="56" rx="4" fill="#f2b544" />
                  <rect x={x} y="192" width="72" height="56" rx="4" fill="none" stroke="#1d1d1f" strokeWidth="3" />
                  <line x1={x + 36} y1="192" x2={x + 36} y2="248" stroke="#1d1d1f" strokeWidth="2" />
                  <rect className="tv-grime" x={x + 2} y="194" width="68" height="52" fill="#7a6a52" opacity="0.85" />
                </g>
              ))}
              {[[216, 182], [386, 230], [300, 140]].map(([x, y]) => (
                <path
                  key={`${x}-${y}`}
                  className="tv-sparkle"
                  d={`M${x} ${y - 12} L${x + 3} ${y - 3} L${x + 12} ${y} L${x + 3} ${y + 3} L${x} ${y + 12} L${x - 3} ${y + 3} L${x - 12} ${y} L${x - 3} ${y - 3} Z`}
                  fill="#f2b544"
                />
              ))}
              {/* junk */}
              <rect className="tv-junk" x="170" y="290" width="54" height="40" rx="3" fill="#c9a27a" />
              <rect className="tv-junk" x="200" y="262" width="40" height="30" rx="3" fill="#b98e62" />
              <rect className="tv-junk" x="360" y="282" width="82" height="48" rx="12" fill="#7fbfa0" />
              <rect className="tv-junk" x="420" y="300" width="36" height="30" rx="3" fill="#d9b48b" />
              {/* sign */}
              <g className="tv-sign">
                <line x1="540" y1="250" x2="540" y2="340" stroke="#1d1d1f" strokeWidth="4" />
                <rect x="486" y="218" width="108" height="44" rx="10" fill="#1d4e89" />
                <text x="540" y="246" textAnchor="middle" fill="#ffffff" fontSize="17" fontWeight="600" fontFamily="inherit">
                  Ready
                </text>
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
