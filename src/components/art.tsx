/* Square artwork for the three Intercept cards.
   Drawn in SVG on Antriofin's palette: a soft tinted ground, a floating app
   surface with real depth, and one drawn object per idea, so each tile carries
   meaning rather than decoration. Each tile carries one small purposeful motion
   on reveal, and falls back to the settled state under reduced motion. */

"use client";

import { motion } from "framer-motion";
import { usePrefersReducedMotion } from "./motion";

const INK = "#08251b";
const BRAND = "#225b3f";
const MUTED = "#667066";

/* No overshoot: slightly overdamped, so nothing wobbles. */
const TILE_SPRING = { type: "spring" as const, stiffness: 90, damping: 20, mass: 0.9 };
const EASE = [0.22, 1, 0.36, 1] as const;

function Shell({ children, id }: { children: React.ReactNode; id: string }) {
  const reduce = usePrefersReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 400 400"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      role="presentation"
      {...(reduce
        ? { initial: false, animate: "show" }
        : { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.35 } })}
    >
      <defs>
        <linearGradient id={`${id}-bg`} x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f2f8f4" />
          <stop offset="0.55" stopColor="#e7f2eb" />
          <stop offset="1" stopColor="#d7e9de" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.42" r="0.62">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-surface`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f6faf7" />
        </linearGradient>
        <pattern id={`${id}-dots`} width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="1.4" cy="1.4" r="1.4" fill={BRAND} fillOpacity="0.14" />
        </pattern>
        <filter id={`${id}-soft`} x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor={INK} floodOpacity="0.13" />
        </filter>
        <filter id={`${id}-lift`} x="-40%" y="-40%" width="180%" height="200%">
          <feDropShadow dx="0" dy="5" stdDeviation="6" floodColor={INK} floodOpacity="0.14" />
        </filter>
      </defs>

      <rect width="400" height="400" fill={`url(#${id}-bg)`} />
      <rect width="400" height="400" fill={`url(#${id}-dots)`} opacity="0.75" />
      <rect width="400" height="400" fill={`url(#${id}-glow)`} />
      {children}
    </motion.svg>
  );
}

/* ------------------------------- 1. the moment ------------------------------- */

export function ArtTrigger() {
  return (
    <Shell id="t">
      <motion.g
        variants={{
          hidden: { opacity: 0, y: 14 },
          show: { opacity: 1, y: 0, transition: { ...TILE_SPRING, delay: 0.02 } },
        }}
      >
        <g filter="url(#t-soft)" transform="rotate(-4 196 200)">
          <rect x="104" y="86" width="184" height="212" rx="20" fill="url(#t-surface)" />
          <circle cx="132" cy="118" r="12" fill="#e6f1e9" />
          <path
            d="M128 112h6a3.2 3.2 0 0 1 0 6.4h-6m0 0v5h7"
            stroke={BRAND}
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
          <text x="152" y="115" fill={INK} fontSize="13.5" fontWeight="600" letterSpacing="-0.3">
            Cafe Nuvo
          </text>
          <text x="152" y="129" fill={MUTED} fontSize="9" fontWeight="500">
            Food &amp; Dining
          </text>

          <line x1="128" y1="150" x2="264" y2="150" stroke={BRAND} strokeOpacity="0.13" strokeWidth="1.5" />
          <rect x="128" y="162" width="58" height="5" rx="2.5" fill={BRAND} fillOpacity="0.16" />
          <rect x="210" y="162" width="26" height="5" rx="2.5" fill={BRAND} fillOpacity="0.1" />
          <rect x="128" y="178" width="44" height="5" rx="2.5" fill={BRAND} fillOpacity="0.16" />
          <rect x="196" y="178" width="30" height="5" rx="2.5" fill={BRAND} fillOpacity="0.1" />
          <rect x="128" y="194" width="36" height="5" rx="2.5" fill={BRAND} fillOpacity="0.16" />
          <rect x="188" y="194" width="24" height="5" rx="2.5" fill={BRAND} fillOpacity="0.1" />

          <path d="M128 224h136" stroke={BRAND} strokeOpacity="0.22" strokeWidth="1.5" strokeDasharray="3 5" fill="none" />
          <text x="128" y="252" fill={MUTED} fontSize="8.5" fontWeight="600" letterSpacing="1.4">
            TOTAL
          </text>
          <text x="264" y="258" textAnchor="end" fill={INK} fontSize="24" fontWeight="600" letterSpacing="-1">
            ₹340
          </text>
          <text x="128" y="276" fill={MUTED} fontSize="8.5" fontWeight="500">
            Today, 9:12
          </text>
        </g>
      </motion.g>

      {/* the intercept chip settles onto the receipt's corner */}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        variants={{
          hidden: { opacity: 0, y: 18, scale: 0.96 },
          show: { opacity: 1, y: 0, scale: 1, transition: { ...TILE_SPRING, delay: 0.34 } },
        }}
      >
        <g filter="url(#t-lift)">
          <rect x="196" y="288" width="146" height="42" rx="15" fill={INK} />
          <circle cx="219" cy="309" r="9" fill={BRAND} />
          <path d="M216 304.5v9M222 304.5v9" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <text x="234" y="306" fill="#ffffff" fontSize="9.5" fontWeight="600" letterSpacing="-0.2">
            Intercept
          </text>
          <text x="234" y="318" fill="#ffffff" fillOpacity="0.55" fontSize="7.5" fontWeight="500">
            a moment to think
          </text>
        </g>
      </motion.g>
      <motion.g
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { duration: 0.4, ease: EASE, delay: 0.42 } },
        }}
      >
        <path
          d="M244 284c-2-14 8-22 22-22"
          stroke={BRAND}
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeDasharray="4 5"
          fill="none"
        />
        <circle cx="268" cy="260" r="3.6" fill={BRAND} fillOpacity="0.7" />
      </motion.g>

      <motion.g
        variants={{
          hidden: { opacity: 0, y: 8 },
          show: { opacity: 0.95, y: 0, transition: { ...TILE_SPRING, delay: 0.18 } },
        }}
      >
        <path
          d="M78 306h50l-5 38a10 10 0 0 1-10 9h-20a10 10 0 0 1-10-9z"
          fill="#ffffff"
          fillOpacity="0.95"
          stroke={BRAND}
          strokeOpacity="0.22"
          strokeWidth="1.6"
        />
        <path d="M128 318h7a8.5 8.5 0 0 1 0 17h-8" fill="none" stroke={BRAND} strokeOpacity="0.22" strokeWidth="1.6" />
        <path
          d="M94 296c0-6 5-7 5-13M108 296c0-6 5-7 5-13"
          stroke={BRAND}
          strokeOpacity="0.18"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </motion.g>
    </Shell>
  );
}

/* ------------------------------ 2. the pattern ------------------------------ */

export function ArtAwareness() {
  const bars = [
    { x: 126, h: 104, o: 1 },
    { x: 164, h: 74, o: 0.45 },
    { x: 202, h: 58, o: 0.9, hot: true },
    { x: 240, h: 34, o: 0.28 },
  ];
  return (
    <Shell id="a">
      <motion.g
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: { ...TILE_SPRING, delay: 0.02 } },
        }}
      >
        <g filter="url(#a-soft)">
          <rect x="94" y="92" width="212" height="212" rx="22" fill="url(#a-surface)" />
          <text x="120" y="124" fill={MUTED} fontSize="8.5" fontWeight="600" letterSpacing="1.6">
            BY CATEGORY
          </text>
          <text x="120" y="148" fill={INK} fontSize="16" fontWeight="600" letterSpacing="-0.5">
            August
          </text>
          <line x1="120" y1="266" x2="282" y2="266" stroke={BRAND} strokeOpacity="0.16" strokeWidth="1.5" />
          <text x="120" y="284" fill={MUTED} fontSize="8" fontWeight="500">
            Food, shopping, fun, transport
          </text>
        </g>
      </motion.g>

      {/* the bars draw up from the baseline */}
      {bars.map((b, i) => (
        <motion.rect
          key={b.x}
          x={b.x}
          y={266 - b.h}
          width="24"
          height={b.h}
          rx="9"
          fill={BRAND}
          fillOpacity={b.hot ? 1 : b.o}
          style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
          variants={{
            hidden: { scaleY: 0 },
            show: {
              scaleY: 1,
              transition: { ...TILE_SPRING, delay: 0.1 + i * 0.07 },
            },
          }}
        />
      ))}

      {/* the value flag lands after its bar */}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        variants={{
          hidden: { opacity: 0, y: -8, scale: 0.97 },
          show: { opacity: 1, y: 0, scale: 1, transition: { ...TILE_SPRING, delay: 0.44 } },
        }}
      >
        <g filter="url(#a-lift)">
          <rect x="186" y="146" width="86" height="30" rx="11" fill={INK} />
          <text x="229" y="166" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="600" letterSpacing="-0.4">
            ₹4,850
          </text>
          <path d="M229 176v6" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      </motion.g>

      <motion.g
        variants={{
          hidden: { opacity: 0, scale: 0.9 },
          show: { opacity: 0.9, scale: 1, transition: { ...TILE_SPRING, delay: 0.2 } },
        }}
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
      >
        <circle cx="312" cy="316" r="26" fill="#ffffff" fillOpacity="0.8" />
        <path d="M300 316h24M312 304v24" stroke={BRAND} strokeOpacity="0.28" strokeWidth="1.6" strokeLinecap="round" />
      </motion.g>
    </Shell>
  );
}

/* ------------------------------- 3. the choice ------------------------------ */

export function ArtDecision() {
  return (
    <Shell id="d">
      <motion.g
        variants={{
          hidden: { opacity: 0, y: 12 },
          show: { opacity: 1, y: 0, transition: { ...TILE_SPRING, delay: 0.02 } },
        }}
      >
        <g filter="url(#d-soft)">
          <rect x="98" y="76" width="204" height="212" rx="24" fill="url(#d-surface)" />
          <text x="124" y="108" fill={MUTED} fontSize="8.5" fontWeight="600" letterSpacing="1.5">
            YOUR CALL
          </text>
          <text x="124" y="136" fill={INK} fontSize="19" fontWeight="600" letterSpacing="-0.7">
            ₹4,850 already
          </text>
          <text x="124" y="158" fill={INK} fontSize="19" fontWeight="600" letterSpacing="-0.7">
            spent
          </text>
          <text x="124" y="178" fill={MUTED} fontSize="9" fontWeight="500">
            this month on entertainment
          </text>

          <rect x="124" y="196" width="152" height="34" rx="12" fill={BRAND} />
          <text x="200" y="217" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="600">
            Think again
          </text>

          <rect x="124" y="238" width="152" height="34" rx="12" fill="#f0f2ef" />
          <text x="200" y="259" textAnchor="middle" fill={INK} fontSize="11" fontWeight="600">
            Continue anyway
          </text>
        </g>
      </motion.g>

      {/* the tick draws itself */}
      <motion.g
        style={{ transformBox: "fill-box", transformOrigin: "center" }}
        variants={{
          hidden: { opacity: 0, scale: 0.86 },
          show: { opacity: 1, scale: 1, transition: { ...TILE_SPRING, delay: 0.3 } },
        }}
      >
        <g filter="url(#d-lift)">
          <circle cx="300" cy="300" r="28" fill={BRAND} />
        </g>
      </motion.g>
      <motion.path
        d="M289 300l8 9 16-18"
        stroke="#ffffff"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        strokeDasharray="40 40"
        variants={{
          hidden: { strokeDashoffset: 40, opacity: 0 },
          show: {
            strokeDashoffset: 0,
            opacity: 1,
            transition: {
              strokeDashoffset: { duration: 0.42, ease: EASE, delay: 0.36 },
              opacity: { duration: 0.1, delay: 0.36 },
            },
          },
        }}
      />

      <motion.g
        variants={{
          hidden: { opacity: 0, y: 8 },
          show: { opacity: 1, y: 0, transition: { ...TILE_SPRING, delay: 0.2 } },
        }}
      >
        <g filter="url(#d-lift)">
          <rect x="66" y="296" width="56" height="28" rx="11" fill="#ffffff" />
          <path d="M89 304v12M101 304v12" stroke={BRAND} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </motion.g>
    </Shell>
  );
}
