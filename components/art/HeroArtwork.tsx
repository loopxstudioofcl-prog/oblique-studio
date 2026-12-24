"use client";

import { motion } from "framer-motion";

export function HeroArtwork({ className = "" }: { className?: string }) {
  return (
    <div className={`relative w-full ${className}`}>
      <svg
        viewBox="0 0 640 740"
        className="h-auto w-full overflow-visible"
        role="img"
        aria-label="Abstract sculptural composition of an obsidian ring, chrome ribbon and vermilion sphere"
      >
        <defs>
          <linearGradient id="torusGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b3a37" />
            <stop offset="22%" stopColor="#111110" />
            <stop offset="48%" stopColor="#585650" />
            <stop offset="66%" stopColor="#0b0b0a" />
            <stop offset="100%" stopColor="#2b2a27" />
          </linearGradient>
          <linearGradient id="chromeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7f5ef" />
            <stop offset="18%" stopColor="#8e8c85" />
            <stop offset="36%" stopColor="#f4f1e9" />
            <stop offset="54%" stopColor="#464541" />
            <stop offset="74%" stopColor="#dcd9d0" />
            <stop offset="100%" stopColor="#5d5b55" />
          </linearGradient>
          <radialGradient id="sphereGrad" cx="32%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#ff8a63" />
            <stop offset="35%" stopColor="#ff4a1c" />
            <stop offset="78%" stopColor="#c92f0c" />
            <stop offset="100%" stopColor="#7c1a05" />
          </radialGradient>
          <linearGradient id="slabGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f7f5ef" />
            <stop offset="100%" stopColor="#cfccc3" />
          </linearGradient>
          <filter id="softShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
          <filter id="tightShadow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>

        {/* Paper backdrop & modular grid */}
        <rect x="0" y="0" width="640" height="740" fill="#e9e6de" rx="2" />
        <g stroke="#0d0d0c" strokeOpacity="0.07" strokeWidth="1">
          {[80, 160, 240, 320, 400, 480, 560].map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="740" />
          ))}
          {[80, 160, 240, 320, 400, 480, 560, 640, 720].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="640" y2={y} />
          ))}
        </g>

        {/* Registration marks */}
        <g stroke="#0d0d0c" strokeOpacity="0.35" strokeWidth="1">
          <path d="M28 40h20M38 30v20" />
          <path d="M592 40h20M602 30v20" />
          <path d="M28 700h20M38 690v20" />
          <path d="M592 700h20M602 690v20" />
        </g>

        {/* Cast shadow on ground plane */}
        <ellipse
          cx="326"
          cy="612"
          rx="218"
          ry="34"
          fill="#0d0d0c"
          opacity="0.13"
          filter="url(#softShadow)"
        />

        {/* Architectural plinth */}
        <polygon points="110,548 470,548 530,610 170,610" fill="url(#slabGrad)" />
        <polygon points="170,610 530,610 530,632 170,632" fill="#b6b2a8" />
        <polygon points="110,548 170,610 170,632 110,570" fill="#d8d4ca" />
        <line x1="110" y1="548" x2="470" y2="548" stroke="#ffffff" strokeOpacity="0.7" />

        {/* Obsidian torus — back layer */}
        <motion.g
          animate={{ y: [0, -8, 0], rotate: [0, 1.2, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "320px 360px" }}
        >
          <g transform="rotate(-24 320 360)">
            <circle
              cx="324"
              cy="368"
              r="200"
              fill="none"
              stroke="#0d0d0c"
              strokeWidth="112"
              opacity="0.12"
              filter="url(#tightShadow)"
            />
            <circle
              cx="320"
              cy="360"
              r="200"
              fill="none"
              stroke="url(#torusGrad)"
              strokeWidth="112"
            />
            {/* Inner rim reflection */}
            <circle
              cx="320"
              cy="360"
              r="145"
              fill="none"
              stroke="#f2f0ea"
              strokeOpacity="0.22"
              strokeWidth="2"
            />
            <circle
              cx="320"
              cy="360"
              r="255"
              fill="none"
              stroke="#f2f0ea"
              strokeOpacity="0.12"
              strokeWidth="1.5"
            />
            {/* Specular highlight arc */}
            <path
              d="M 175 225 A 200 200 0 0 1 350 160"
              fill="none"
              stroke="#f2f0ea"
              strokeOpacity="0.55"
              strokeWidth="5"
              strokeLinecap="round"
            />
          </g>
        </motion.g>

        {/* Chrome ribbon weaving across */}
        <motion.g
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
        >
          <path
            d="M -40 470 C 130 340, 210 560, 380 420 C 490 330, 540 260, 690 300"
            fill="none"
            stroke="#0d0d0c"
            strokeOpacity="0.14"
            strokeWidth="44"
            strokeLinecap="round"
            transform="translate(6 14)"
            filter="url(#tightShadow)"
          />
          <path
            d="M -40 470 C 130 340, 210 560, 380 420 C 490 330, 540 260, 690 300"
            fill="none"
            stroke="url(#chromeGrad)"
            strokeWidth="42"
            strokeLinecap="round"
          />
          <path
            d="M -40 458 C 130 328, 210 548, 380 408 C 490 318, 540 248, 690 288"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.55"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Vermilion sphere */}
        <motion.g
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        >
          <ellipse
            cx="482"
            cy="288"
            rx="62"
            ry="16"
            fill="#0d0d0c"
            opacity="0.18"
            filter="url(#tightShadow)"
          />
          <circle cx="470" cy="196" r="72" fill="url(#sphereGrad)" />
          <ellipse
            cx="447"
            cy="169"
            rx="20"
            ry="12"
            transform="rotate(-32 447 169)"
            fill="#ffffff"
            opacity="0.28"
            filter="url(#tightShadow)"
          />
        </motion.g>

        {/* Fine orbital line & editorial labels */}
        <circle
          cx="320"
          cy="360"
          r="292"
          fill="none"
          stroke="#0d0d0c"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
        <text
          x="38"
          y="86"
          fill="#0d0d0c"
          fillOpacity="0.55"
          fontFamily="monospace"
          fontSize="11"
          letterSpacing="2"
        >
          FIG. 01 — FORM STUDY
        </text>
        <text
          x="38"
          y="676"
          fill="#0d0d0c"
          fillOpacity="0.55"
          fontFamily="monospace"
          fontSize="11"
          letterSpacing="2"
        >
          OBLIQUE / 51°30&apos;N
        </text>
        <text
          x="488"
          y="676"
          fill="#ff4a1c"
          fontFamily="monospace"
          fontSize="11"
          letterSpacing="2"
        >
          A—2026
        </text>
      </svg>
    </div>
  );
}
