import { NextSlot } from "./NextSlot";

/** Hero illustration: a tooth drawn in one continuous line, orbited by a floss-mint ring. */
export function HeroArt() {
  return (
    <div className="hero__art">
      <svg className="grain" aria-hidden="true">
        <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" /></filter>
        <rect width="100%" height="100%" filter="url(#n)" />
      </svg>

      <svg className="hero__badge" viewBox="0 0 120 120" aria-hidden="true">
        <defs><path id="circ" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
        <circle cx="60" cy="60" r="58" fill="#ff6f4f" />
        <text fontSize="9.5" fontWeight="700" fill="#0c2238" fontFamily="var(--font-body)">
          <textPath href="#circ" textLength="286" lengthAdjust="spacing">ACCEPTING NEW PATIENTS ✦ SOUTH AUSTIN ✦</textPath>
        </text>
        <path d="M60 44l4.2 11.8L76 60l-11.8 4.2L60 76l-4.2-11.8L44 60l11.8-4.2Z" fill="#0c2238" />
      </svg>

      <svg className="tooth" viewBox="0 0 400 440" aria-hidden="true">
        <defs>
          <radialGradient id="glow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="200" cy="200" r="190" fill="url(#glow)" />
        <g className="orbit">
          <ellipse cx="200" cy="220" rx="178" ry="70" fill="none" stroke="#2a6a9c" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" transform="rotate(-18 200 220)" />
          <circle cx="40" cy="268" r="7" fill="#ff6f4f" />
        </g>
        <path
          className="draw"
          d="M200 100C180 82 150 72 126 76C92 82 80 116 84 150C88 190 108 216 116 262C124 310 128 380 160 380C186 380 182 300 200 300C218 300 214 380 240 380C272 380 276 310 284 262C292 216 312 190 316 150C320 116 308 82 274 76C250 72 220 82 200 100Z"
          fill="#fcfeff"
          fillOpacity="0.55"
          stroke="#0c2238"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path className="draw" d="M150 160c14 16 31 24 50 24s36-8 50-24" fill="none" stroke="#ff6f4f" strokeWidth="6" strokeLinecap="round" style={{ animationDelay: "1.4s" }} />
        <path className="sparkle" d="M300 92l5 15 15 5-15 5-5 15-5-15-15-5 15-5Z" fill="#ff6f4f" />
        <path className="sparkle" d="M92 110l3.5 10 10 3.5-10 3.5-3.5 10-3.5-10-10-3.5 10-3.5Z" fill="#0c2238" />
        <path className="sparkle" d="M330 250l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#2a6a9c" />
      </svg>

      <NextSlot />
    </div>
  );
}
