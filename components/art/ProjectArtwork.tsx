"use client";

import { useId } from "react";
import type { Project } from "@/data/site";

type ArtworkProps = {
  variant: Project["artwork"];
  className?: string;
};

export function ProjectArtwork({ variant, className = "" }: ArtworkProps) {
  const uid = useId().replace(/:/g, "");
  const id = (name: string) => `${uid}-${name}`;

  const common = {
    viewBox: "0 0 800 600",
    preserveAspectRatio: "xMidYMid slice" as const,
    className: `block h-full w-full ${className}`,
    "aria-hidden": true as const,
  };

  if (variant === "solis") {
    return (
      <svg {...common} role="img" aria-label="Solis botanical skincare packaging and identity">
        <defs>
          <linearGradient id={id("bg")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#efe3d2" />
            <stop offset="100%" stopColor="#d8c3aa" />
          </linearGradient>
          <linearGradient id={id("box")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f8f2e8" />
            <stop offset="82%" stopColor="#eee4d5" />
            <stop offset="100%" stopColor="#d7c7b2" />
          </linearGradient>
          <filter id={id("sh")} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>
        <rect width="800" height="600" fill={`url(#${id("bg")})`} />
        {/* Sun disc */}
        <circle cx="616" cy="146" r="96" fill="#ff4a1c" opacity="0.92" />
        <circle cx="616" cy="146" r="132" fill="none" stroke="#0d0d0c" strokeOpacity="0.16" />
        {/* Ground shadow */}
        <ellipse cx="400" cy="515" rx="270" ry="32" fill="#5a4430" opacity="0.28" filter={`url(#${id("sh")})`} />
        {/* Left box (side) */}
        <polygon points="150,205 332,175 332,490 150,515" fill={`url(#${id("box")})`} />
        <polygon points="332,175 420,205 420,515 332,490" fill="#dfcfba" />
        <polygon points="150,205 332,175 420,205 238,236" fill="#fffaf1" />
        <circle cx="241" cy="320" r="38" fill="#ff4a1c" />
        <text x="241" y="425" textAnchor="middle" fill="#1c1815" fontFamily="Georgia, serif" fontStyle="italic" fontSize="42">
          Solis
        </text>
        <text x="241" y="455" textAnchor="middle" fill="#6a5b4b" fontFamily="monospace" fontSize="9" letterSpacing="3">
          BOTANICAL NO. 04
        </text>
        {/* Right tall bottle */}
        <rect x="470" y="248" width="132" height="262" rx="6" fill="#f6efe4" />
        <rect x="504" y="206" width="64" height="44" rx="3" fill="#1c1815" />
        <rect x="470" y="248" width="132" height="262" rx="6" fill="none" stroke="#0d0d0c" strokeOpacity="0.12" />
        <circle cx="536" cy="332" r="30" fill="#ff4a1c" />
        <text x="536" y="420" textAnchor="middle" fill="#1c1815" fontFamily="Georgia, serif" fontStyle="italic" fontSize="34">
          Solis
        </text>
        <text x="536" y="448" textAnchor="middle" fill="#6a5b4b" fontFamily="monospace" fontSize="8" letterSpacing="2.5">
          DAILY SERUM
        </text>
        <text x="42" y="556" fill="#5c4c3c" fontFamily="monospace" fontSize="10" letterSpacing="3">
          SOLIS BOTANICALS — IDENTITY &amp; PACKAGING
        </text>
      </svg>
    );
  }

  if (variant === "nordvik") {
    return (
      <svg {...common} role="img" aria-label="Nordvik Arkitekter digital platform mockup">
        <defs>
          <linearGradient id={id("facade")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#dcdad4" />
            <stop offset="100%" stopColor="#9d9b95" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="#1a1a19" />
        {/* Browser frame */}
        <rect x="56" y="54" width="688" height="492" fill="#f2f0ea" />
        <rect x="56" y="54" width="688" height="38" fill="#e6e3db" />
        <circle cx="78" cy="73" r="4" fill="#0d0d0c" opacity="0.35" />
        <circle cx="92" cy="73" r="4" fill="#0d0d0c" opacity="0.2" />
        <circle cx="106" cy="73" r="4" fill="#0d0d0c" opacity="0.2" />
        <text x="400" y="77" textAnchor="middle" fill="#6d6a63" fontFamily="monospace" fontSize="9" letterSpacing="2">
          NORDVIK.ARK / PROJECTS
        </text>
        {/* Site header */}
        <text x="88" y="132" fill="#0d0d0c" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="22" letterSpacing="-0.5">
          NORDVIK
        </text>
        <text x="640" y="130" fill="#0d0d0c" fontFamily="monospace" fontSize="9" letterSpacing="2">
          INDEX (12)
        </text>
        <line x1="88" y1="148" x2="712" y2="148" stroke="#0d0d0c" strokeOpacity="0.18" />
        {/* Architectural composition */}
        <rect x="88" y="176" width="388" height="278" fill="#d5d3cc" />
        <polygon points="88,454 88,250 220,196 300,238 300,454" fill={`url(#${id("facade")})`} />
        <polygon points="300,238 440,290 440,454 300,454" fill="#6f6d68" />
        <g stroke="#f2f0ea" strokeOpacity="0.45" strokeWidth="1">
          {[270, 300, 330, 360, 390, 420].map((y) => (
            <line key={y} x1="300" y1={y} x2="440" y2={y} />
          ))}
          {[332, 364, 396, 428].map((x) => (
            <line key={x} x1={x} y1="250" x2={x} y2="454" />
          ))}
        </g>
        <rect x="134" y="300" width="88" height="154" fill="#1f1f1d" opacity="0.72" />
        {/* Right editorial column */}
        <text x="506" y="214" fill="#ff4a1c" fontFamily="monospace" fontSize="9" letterSpacing="2">
          01 / COPENHAGEN
        </text>
        <text x="506" y="268" fill="#0d0d0c" fontFamily="Georgia, serif" fontSize="40">
          House of
        </text>
        <text x="506" y="312" fill="#0d0d0c" fontFamily="Georgia, serif" fontStyle="italic" fontSize="40">
          Stillness
        </text>
        <line x1="506" y1="342" x2="712" y2="342" stroke="#0d0d0c" strokeOpacity="0.2" />
        <text x="506" y="370" fill="#55534d" fontFamily="Arial, sans-serif" fontSize="11">
          Residential / 2025
        </text>
        <text x="506" y="390" fill="#55534d" fontFamily="Arial, sans-serif" fontSize="11">
          1,420 m² — Concrete, Oak
        </text>
        <rect x="506" y="418" width="108" height="36" fill="#0d0d0c" />
        <text x="560" y="440" textAnchor="middle" fill="#f2f0ea" fontFamily="monospace" fontSize="9" letterSpacing="1.5">
          VIEW PROJECT
        </text>
        <text x="88" y="508" fill="#8a877f" fontFamily="monospace" fontSize="9" letterSpacing="2">
          NORDVIK ARKITEKTER — DIGITAL PLATFORM
        </text>
      </svg>
    );
  }

  if (variant === "verde") {
    return (
      <svg {...common} role="img" aria-label="Verde Soda botanical beverage packaging">
        <defs>
          <linearGradient id={id("bg")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#214333" />
            <stop offset="100%" stopColor="#0e2419" />
          </linearGradient>
          <linearGradient id={id("can")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#d9d6c9" />
            <stop offset="18%" stopColor="#f6f3e8" />
            <stop offset="70%" stopColor="#ebe7d9" />
            <stop offset="100%" stopColor="#b7b3a4" />
          </linearGradient>
          <linearGradient id={id("gcan")} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#183426" />
            <stop offset="22%" stopColor="#35614a" />
            <stop offset="68%" stopColor="#27503b" />
            <stop offset="100%" stopColor="#10261b" />
          </linearGradient>
          <filter id={id("sh")} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="12" />
          </filter>
        </defs>
        <rect width="800" height="600" fill={`url(#${id("bg")})`} />
        {/* Subtle arc motif */}
        <circle cx="400" cy="300" r="290" fill="none" stroke="#f2f0ea" strokeOpacity="0.09" strokeWidth="1" />
        <circle cx="400" cy="300" r="220" fill="none" stroke="#f2f0ea" strokeOpacity="0.07" strokeWidth="1" />
        <ellipse cx="400" cy="510" rx="260" ry="28" fill="#000" opacity="0.35" filter={`url(#${id("sh")})`} />
        {/* Left can */}
        <rect x="150" y="160" width="142" height="338" rx="14" fill={`url(#${id("gcan")})`} />
        <ellipse cx="221" cy="166" rx="71" ry="10" fill="#c7c4b7" />
        <ellipse cx="221" cy="163" rx="52" ry="6" fill="#8e8b80" />
        <text x="221" y="278" textAnchor="middle" fill="#f2f0ea" fontFamily="Arial Narrow, Arial, sans-serif" fontWeight="800" fontSize="44" letterSpacing="-2">
          VERDE
        </text>
        <rect x="168" y="300" width="106" height="3" fill="#ff4a1c" />
        <text x="221" y="338" textAnchor="middle" fill="#c9d6cb" fontFamily="monospace" fontSize="9" letterSpacing="2">
          BOTANICAL SODA
        </text>
        <text x="221" y="450" textAnchor="middle" fill="#c9d6cb" fontFamily="monospace" fontSize="9" letterSpacing="2">
          330 ML / 0.0
        </text>
        {/* Center can (front) */}
        <rect x="312" y="128" width="158" height="372" rx="16" fill={`url(#${id("can")})`} />
        <ellipse cx="391" cy="134" rx="79" ry="11" fill="#d8d5c8" />
        <ellipse cx="391" cy="131" rx="58" ry="6" fill="#9a978c" />
        <rect x="312" y="270" width="158" height="70" fill="#ff4a1c" />
        <text x="391" y="248" textAnchor="middle" fill="#0d0d0c" fontFamily="Arial Narrow, Arial, sans-serif" fontWeight="900" fontSize="54" letterSpacing="-2.5">
          VERDE
        </text>
        <text x="391" y="313" textAnchor="middle" fill="#f2f0ea" fontFamily="monospace" fontSize="10" letterSpacing="3">
          LIME &amp; BASIL
        </text>
        <text x="391" y="430" textAnchor="middle" fill="#2a3d31" fontFamily="monospace" fontSize="9" letterSpacing="2">
          SPARKLING BOTANICALS
        </text>
        {/* Right can */}
        <rect x="492" y="168" width="136" height="328" rx="14" fill={`url(#${id("gcan")})`} />
        <ellipse cx="560" cy="174" rx="68" ry="10" fill="#c7c4b7" />
        <ellipse cx="560" cy="171" rx="50" ry="6" fill="#8e8b80" />
        <text x="560" y="282" textAnchor="middle" fill="#f2f0ea" fontFamily="Arial Narrow, Arial, sans-serif" fontWeight="800" fontSize="42" letterSpacing="-2">
          VERDE
        </text>
        <rect x="510" y="304" width="100" height="3" fill="#ff4a1c" />
        <text x="560" y="342" textAnchor="middle" fill="#c9d6cb" fontFamily="monospace" fontSize="9" letterSpacing="2">
          ELDERFLOWER
        </text>
        <text x="42" y="560" fill="#b7c8bb" fontFamily="monospace" fontSize="10" letterSpacing="3">
          VERDE — PACKAGING SYSTEM
        </text>
      </svg>
    );
  }

  if (variant === "kova") {
    return (
      <svg {...common} role="img" aria-label="Kova Capital identity and product interface">
        <defs>
          <linearGradient id={id("card")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1c1c1a" />
            <stop offset="100%" stopColor="#0f0f0e" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="#0d0d0c" />
        <g stroke="#f2f0ea" strokeOpacity="0.08">
          {[100, 200, 300, 400, 500, 600, 700].map((x) => (
            <line key={`v${x}`} x1={x} y1="0" x2={x} y2="600" />
          ))}
          {[100, 200, 300, 400, 500].map((y) => (
            <line key={`h${y}`} x1="0" y1={y} x2="800" y2={y} />
          ))}
        </g>
        {/* Monogram tiles */}
        <rect x="60" y="62" width="164" height="164" fill="#ff4a1c" />
        <path d="M92 188 L142 98 L192 188 M110 156 H174" fill="none" stroke="#0d0d0c" strokeWidth="16" strokeLinecap="square" />
        <rect x="236" y="62" width="164" height="164" fill="#f2f0ea" />
        <path d="M268 188 L318 98 L368 188 M286 156 H350" fill="none" stroke="#0d0d0c" strokeWidth="16" strokeLinecap="square" />
        <rect x="60" y="238" width="164" height="164" fill="none" stroke="#f2f0ea" strokeOpacity="0.35" />
        <path d="M92 364 L142 274 L192 364 M110 332 H174" fill="none" stroke="#f2f0ea" strokeWidth="16" strokeLinecap="square" />
        {/* Product UI card */}
        <rect x="390" y="118" width="350" height="380" rx="10" fill={`url(#${id("card")})`} stroke="#f2f0ea" strokeOpacity="0.18" />
        <rect x="390" y="118" width="350" height="52" rx="10" fill="#171715" />
        <text x="416" y="150" fill="#f2f0ea" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="16" letterSpacing="1">
          KOVA
        </text>
        <text x="714" y="149" textAnchor="end" fill="#ff4a1c" fontFamily="monospace" fontSize="9" letterSpacing="1.5">
          LIVE
        </text>
        <text x="416" y="212" fill="#8c8a82" fontFamily="monospace" fontSize="9" letterSpacing="2">
          PORTFOLIO VALUE
        </text>
        <text x="416" y="258" fill="#f2f0ea" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="38" letterSpacing="-1.5">
          $48,920,400
        </text>
        <rect x="416" y="276" width="62" height="22" rx="2" fill="#ff4a1c" />
        <text x="447" y="291" textAnchor="middle" fill="#0d0d0c" fontFamily="monospace" fontSize="10" fontWeight="700">
          +18.4%
        </text>
        {/* Chart */}
        <polyline
          points="416,420 452,402 486,412 522,370 558,382 594,338 630,348 668,306 714,282"
          fill="none"
          stroke="#ff4a1c"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="416" y1="440" x2="714" y2="440" stroke="#f2f0ea" strokeOpacity="0.16" />
        <text x="416" y="468" fill="#8c8a82" fontFamily="monospace" fontSize="9" letterSpacing="1.5">
          Q1 — Q4 / 2024
        </text>
        <text x="60" y="546" fill="#8c8a82" fontFamily="monospace" fontSize="10" letterSpacing="3">
          KOVA CAPITAL — BRAND &amp; PRODUCT SYSTEM
        </text>
      </svg>
    );
  }

  if (variant === "maison") {
    return (
      <svg {...common} role="img" aria-label="Maison Noir fashion campaign typographic poster">
        <defs>
          <linearGradient id={id("drape")} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2c2b28" />
            <stop offset="45%" stopColor="#0d0d0c" />
            <stop offset="100%" stopColor="#4b4943" />
          </linearGradient>
        </defs>
        <rect width="800" height="600" fill="#edeae1" />
        {/* Editorial poster frame */}
        <rect x="48" y="42" width="704" height="516" fill="#f6f4ed" stroke="#0d0d0c" strokeOpacity="0.14" />
        {/* Abstract sculptural silhouette */}
        <path
          d="M 430 558 C 420 430, 470 350, 510 290 C 540 244, 560 210, 552 160 C 546 118, 508 96, 476 118 C 444 140, 452 196, 480 220 C 510 246, 556 226, 582 202 C 620 168, 664 214, 676 286 C 694 386, 650 480, 660 558 Z"
          fill={`url(#${id("drape")})`}
        />
        <path
          d="M 508 124 C 530 150, 528 196, 500 220"
          fill="none"
          stroke="#f2f0ea"
          strokeOpacity="0.28"
          strokeWidth="2"
        />
        {/* Monumental typography */}
        <text x="76" y="214" fill="#0d0d0c" fontFamily="Arial, sans-serif" fontWeight="800" fontSize="86" letterSpacing="-5">
          MAISON
        </text>
        <text x="76" y="326" fill="#0d0d0c" fontFamily="Georgia, serif" fontStyle="italic" fontSize="108" letterSpacing="-4">
          Noir
        </text>
        <rect x="76" y="356" width="46" height="46" fill="#ff4a1c" />
        <text x="76" y="438" fill="#5c5a54" fontFamily="monospace" fontSize="10" letterSpacing="3">
          TEN YEARS OF FORM
        </text>
        <text x="76" y="458" fill="#5c5a54" fontFamily="monospace" fontSize="10" letterSpacing="3">
          AUTUMN / WINTER 2024
        </text>
        <line x1="76" y1="504" x2="360" y2="504" stroke="#0d0d0c" strokeOpacity="0.25" />
        <text x="76" y="528" fill="#0d0d0c" fontFamily="monospace" fontSize="9" letterSpacing="2">
          PARIS — LONDON — TOKYO
        </text>
      </svg>
    );
  }

  // atlas
  return (
    <svg {...common} role="img" aria-label="Atlas Mobility transit identity and digital interface">
      <defs>
        <linearGradient id={id("bg")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dedcd4" />
          <stop offset="100%" stopColor="#c5c2b8" />
        </linearGradient>
      </defs>
      <rect width="800" height="600" fill={`url(#${id("bg")})`} />
      {/* Transit map lines */}
      <g fill="none" stroke="#0d0d0c" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" opacity="0.88">
        <path d="M -20 420 H 220 L 340 300 H 560 L 700 160 H 820" />
        <path d="M 120 -20 V 180 L 240 300 V 620" />
        <path d="M 520 620 V 420 L 640 300 V -20" />
      </g>
      <path
        d="M -20 220 H 240 L 340 300 H 460 L 640 480 H 820"
        fill="none"
        stroke="#ff4a1c"
        strokeWidth="7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g fill="#f2f0ea" stroke="#0d0d0c" strokeWidth="4">
        <circle cx="240" cy="220" r="9" />
        <circle cx="340" cy="300" r="12" />
        <circle cx="560" cy="300" r="9" />
        <circle cx="240" cy="300" r="9" />
      </g>
      <circle cx="460" cy="300" r="10" fill="#ff4a1c" stroke="#f2f0ea" strokeWidth="4" />
      {/* Floating app card */}
      <rect x="500" y="330" width="244" height="206" rx="8" fill="#0d0d0c" />
      <text x="524" y="364" fill="#ff4a1c" fontFamily="monospace" fontSize="9" letterSpacing="2">
        ATLAS / NEXT ARRIVAL
      </text>
      <text x="524" y="416" fill="#f2f0ea" fontFamily="Arial, sans-serif" fontWeight="700" fontSize="44" letterSpacing="-2">
        04 MIN
      </text>
      <line x1="524" y1="440" x2="720" y2="440" stroke="#f2f0ea" strokeOpacity="0.2" />
      <text x="524" y="468" fill="#a5a39b" fontFamily="monospace" fontSize="9" letterSpacing="1.5">
        LINE 03 — NORTHGATE
      </text>
      <rect x="524" y="490" width="196" height="28" fill="#ff4a1c" />
      <text x="622" y="508" textAnchor="middle" fill="#0d0d0c" fontFamily="monospace" fontSize="9" fontWeight="700" letterSpacing="2">
        TRACK VEHICLE
      </text>
      <text x="42" y="556" fill="#0d0d0c" fontFamily="monospace" fontSize="10" letterSpacing="3">
        ATLAS MOBILITY — SYSTEM &amp; APP
      </text>
    </svg>
  );
}
