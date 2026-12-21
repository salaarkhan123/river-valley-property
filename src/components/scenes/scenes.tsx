import { useId } from "react";
import s from "./scenes.module.css";

export interface SceneProps {
  playing: boolean;
}

const LINE = "#e8efe9";
const MUTE = "#a3b1a8";
const ACCENT = "#f2b544";
const MINT = "#7fdcae";
const BRAND = "#1f6b4f";

function cls(playing: boolean) {
  return `${s.scene} ${playing ? "" : s.paused} h-auto w-full`;
}

export function JunkScene({ playing }: SceneProps) {
  return (
    <svg viewBox="0 0 560 360" className={cls(playing)} role="img" aria-label="Boxes drop into a trailer until it is full, then the truck drives away">
      <text x="40" y="50" fill={MUTE} fontSize="14" fontFamily="inherit">
        Trailer load
      </text>
      <rect x="40" y="62" width="200" height="8" rx="4" fill="#ffffff1f" />
      <rect className={s.loadFill} x="40" y="62" width="200" height="8" rx="4" fill={ACCENT} />
      <line x1="0" y1="314" x2="560" y2="314" stroke="#ffffff24" strokeWidth="2" />
      <g className={s.truck}>
        <path d="M70 298 V238 Q70 226 82 226 H140 L172 254 V298 Z" fill={BRAND} />
        <path d="M128 234 H142 L164 254 H128 Z" fill="#a3d9c0" opacity="0.85" />
        <rect x="172" y="282" width="26" height="6" rx="2" fill="#3b4a43" />
        <rect x="198" y="196" width="250" height="102" rx="6" fill="#ffffff0d" stroke={LINE} strokeWidth="3" />
        <rect className={s.box1} x="212" y="248" width="62" height="46" rx="3" fill="#c9a27a" />
        <rect className={s.box2} x="280" y="236" width="72" height="58" rx="3" fill="#b98e62" />
        <rect className={s.box3} x="358" y="252" width="44" height="42" rx="3" fill="#d9b48b" />
        <rect className={s.box4} x="226" y="206" width="104" height="32" rx="10" fill={MINT} />
        {[110, 250, 400].map((cx) => (
          <g key={cx} className={s.wheel}>
            <circle cx={cx} cy="300" r="16" fill="#0b100e" stroke={LINE} strokeWidth="3" />
            <line x1={cx} y1="290" x2={cx} y2="310" stroke={MUTE} strokeWidth="2" />
          </g>
        ))}
      </g>
    </svg>
  );
}

export function CleaningScene({ playing }: SceneProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 560 360" className={cls(playing)} role="img" aria-label="A squeegee wipes grime off a window and a checklist ticks off">
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9fd3e6" stopOpacity="0.45" />
          <stop offset="1" stopColor="#4c8fa6" stopOpacity="0.25" />
        </linearGradient>
      </defs>
      <rect x="120" y="60" width="280" height="220" rx="10" fill={`url(#${id}-glass)`} />
      <path d="M150 250 L230 90 M190 260 L270 100" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="6" strokeLinecap="round" />
      <g className={s.grime}>
        <rect x="122" y="62" width="276" height="216" rx="8" fill="#6b5a44" opacity="0.8" />
        {[
          [160, 100, 6],
          [210, 140, 9],
          [300, 90, 5],
          [350, 200, 8],
          [250, 230, 7],
          [180, 210, 5],
          [330, 130, 4],
        ].map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="#4a3d2e" />
        ))}
      </g>
      <rect x="120" y="60" width="280" height="220" rx="10" fill="none" stroke={LINE} strokeWidth="5" />
      <line x1="260" y1="60" x2="260" y2="280" stroke={LINE} strokeWidth="4" />
      <line x1="120" y1="170" x2="400" y2="170" stroke={LINE} strokeWidth="4" />
      <g className={s.squeegee}>
        <line x1="130" y1="68" x2="130" y2="272" stroke={ACCENT} strokeWidth="7" strokeLinecap="round" />
        <line x1="130" y1="170" x2="104" y2="170" stroke={MUTE} strokeWidth="5" strokeLinecap="round" />
      </g>
      {[
        [185, 110],
        [330, 140],
        [245, 228],
      ].map(([x, y]) => (
        <path
          key={`${x}-${y}`}
          className={s.sparkle}
          d={`M${x} ${y - 12} L${x + 3} ${y - 3} L${x + 12} ${y} L${x + 3} ${y + 3} L${x} ${y + 12} L${x - 3} ${y + 3} L${x - 12} ${y} L${x - 3} ${y - 3} Z`}
          fill="#ffffff"
        />
      ))}
      {[
        { y: 110, label: "Glass", c: s.tick1 },
        { y: 160, label: "Frames", c: s.tick2 },
        { y: 210, label: "Sills", c: s.tick3 },
      ].map((row) => (
        <g key={row.label}>
          <rect x="430" y={row.y} width="20" height="20" rx="5" fill="none" stroke={MUTE} strokeWidth="2" />
          <path className={row.c} d={`M434 ${row.y + 10} l5 5 l9 -10`} fill="none" stroke={MINT} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <text x="460" y={row.y + 15} fill={MUTE} fontSize="15" fontFamily="inherit">
            {row.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function PowerWashScene({ playing }: SceneProps) {
  const id = useId();
  return (
    <svg viewBox="0 0 560 360" className={cls(playing)} role="img" aria-label="A pressure washer wand sweeps across a stained driveway, leaving clean concrete">
      <defs>
        <clipPath id={`${id}-drive`}>
          <rect x="80" y="170" width="400" height="140" rx="10" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-drive)`}>
        <rect x="80" y="170" width="400" height="140" fill="#3d4842" />
        {[
          [150, 220, 34, 14],
          [260, 270, 46, 16],
          [380, 210, 30, 12],
          [420, 280, 24, 10],
        ].map(([cx, cy, rx, ry]) => (
          <ellipse key={`${cx}`} cx={cx} cy={cy} rx={rx} ry={ry} fill="#262e2a" />
        ))}
        <g className={s.cleanStrip}>
          <rect x="80" y="170" width="400" height="140" fill="#c3ccc7" />
          {[200, 240, 280].map((y) => (
            <line key={y} x1="80" y1={y} x2="480" y2={y} stroke="#aeb8b2" strokeWidth="2" />
          ))}
        </g>
      </g>
      <g className={s.wand}>
        <line x1="112" y1="52" x2="100" y2="150" stroke={MUTE} strokeWidth="6" strokeLinecap="round" />
        <rect x="104" y="40" width="22" height="30" rx="6" fill={ACCENT} />
        <path className={s.spray} d="M100 150 L76 178 L124 178 Z" fill="#bfe8ff" />
        {[
          ["-14px", "0s", 84],
          ["10px", "0.2s", 104],
          ["18px", "0.4s", 116],
          ["-6px", "0.55s", 94],
        ].map(([dx, delay, cx]) => (
          <circle
            key={String(cx)}
            className={s.droplet}
            cx={Number(cx)}
            cy="178"
            r="3"
            fill="#bfe8ff"
            style={{ animationDelay: String(delay), ["--dx" as string]: dx }}
          />
        ))}
      </g>
    </svg>
  );
}

export function LawnScene({ playing }: SceneProps) {
  const id = useId();
  const rows = [s.row1, s.row2, s.row3, s.row4];
  return (
    <svg viewBox="0 0 560 360" className={cls(playing)} role="img" aria-label="A mower cuts a lawn in alternating stripes">
      <defs>
        <clipPath id={`${id}-lawn`}>
          <rect x="80" y="80" width="400" height="224" rx="12" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id}-lawn)`}>
        <rect x="80" y="80" width="400" height="224" fill="#2a6646" />
        {rows.map((c, i) => (
          <rect key={i} className={c} x="80" y={80 + i * 56} width="400" height="56" fill={i % 2 === 0 ? "#45996a" : "#3a885b"} />
        ))}
      </g>
      <g className={s.mower}>
        <line x1="62" y1="98" x2="46" y2="80" stroke={MUTE} strokeWidth="4" strokeLinecap="round" />
        <rect x="60" y="94" width="42" height="28" rx="7" fill={ACCENT} />
        <circle cx="68" cy="124" r="5" fill="#0b100e" />
        <circle cx="94" cy="124" r="5" fill="#0b100e" />
      </g>
    </svg>
  );
}

const FLAKES = Array.from({ length: 18 }, (_, i) => ({
  x: (i * 131) % 540 + 10,
  r: 2 + (i % 3),
  delay: `${((i * 37) % 32) / 10}s`,
  duration: `${2.6 + ((i * 17) % 14) / 10}s`,
  sway: `${((i * 23) % 40) - 20}px`,
}));

export function SnowScene({ playing }: SceneProps) {
  return (
    <svg viewBox="0 0 560 360" className={cls(playing)} role="img" aria-label="Snow falls while a plow clears a driveway">
      <rect x="60" y="180" width="440" height="120" rx="10" fill="#e9f1f5" />
      <rect className={s.cleared} x="60" y="180" width="392" height="120" rx="10" fill="#2c3531" />
      <g className={s.plow}>
        <rect x="30" y="204" width="42" height="74" rx="10" fill={BRAND} />
        <rect x="40" y="214" width="22" height="16" rx="3" fill="#a3d9c0" opacity="0.85" />
        <rect x="74" y="176" width="12" height="128" rx="4" fill={ACCENT} />
      </g>
      {FLAKES.map((f) => (
        <circle
          key={f.x}
          className={s.flake}
          cx={f.x}
          cy="0"
          r={f.r}
          fill="#ffffff"
          style={{ animationDelay: f.delay, animationDuration: f.duration, ["--sway" as string]: f.sway }}
        />
      ))}
    </svg>
  );
}

const ROOF_BULBS = (() => {
  const pts: { x: number; y: number }[] = [];
  const left = { x: 150, y: 176 };
  const peak = { x: 280, y: 88 };
  const right = { x: 410, y: 176 };
  for (let i = 0; i <= 6; i++) {
    const t = i / 6;
    pts.push({ x: left.x + (peak.x - left.x) * t, y: left.y + (peak.y - left.y) * t + 8 });
  }
  for (let i = 1; i <= 6; i++) {
    const t = i / 6;
    pts.push({ x: peak.x + (right.x - peak.x) * t, y: peak.y + (right.y - peak.y) * t + 8 });
  }
  return pts;
})();

const BULB_COLORS = ["#ffe7a8", ACCENT, MINT];

export function LightsScene({ playing }: SceneProps) {
  return (
    <svg viewBox="0 0 560 360" className={cls(playing)} role="img" aria-label="Lights turn on one by one along a house roofline">
      <line x1="0" y1="300" x2="560" y2="300" stroke="#ffffff24" strokeWidth="2" />
      <rect x="170" y="170" width="220" height="130" fill="#18241f" />
      <path d="M150 176 L280 88 L410 176" fill="#1d2b25" stroke={LINE} strokeWidth="4" strokeLinejoin="round" />
      <rect x="262" y="236" width="36" height="64" rx="3" fill="#0f1714" stroke={MUTE} strokeWidth="2" />
      <rect className={s.windowGlow} x="196" y="200" width="44" height="36" rx="3" fill={ACCENT} />
      <rect className={s.windowGlow} x="320" y="200" width="44" height="36" rx="3" fill={ACCENT} />
      <path d="M150 184 L280 96 L410 184" fill="none" stroke="#ffffff33" strokeWidth="1.5" />
      {ROOF_BULBS.map((p, i) => {
        const color = BULB_COLORS[i % BULB_COLORS.length];
        return (
          <circle
            key={i}
            className={s.bulb}
            cx={p.x}
            cy={p.y}
            r="6"
            fill={color}
            style={{ animationDelay: `${i * 0.12}s`, filter: `drop-shadow(0 0 6px ${color})` }}
          />
        );
      })}
    </svg>
  );
}
