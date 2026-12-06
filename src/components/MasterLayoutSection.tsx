import React, { useState } from 'react';
import { Compass, Layers, Sparkles, ArrowUpRight, Trees, Waves } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface MasterZone {
  id: string;
  code: string;
  name: string;
  category: string;
  description: string;
  highlights: string[];
  cx: number;
  cy: number;
}

const MASTER_ZONES: MasterZone[] = [
  {
    id: 'towers-ab',
    code: 'T1–T2',
    name: 'Avive Iconic Towers (East Wing)',
    category: 'Private Plunge Pool Residences',
    description:
      'High-rise wellness towers featuring 3.5 & 4.5 BHK residences with living-to-pool private decks overlooking the central water sanctuary.',
    highlights: ['3.5 & 4.5 BHK Plunge Pool', 'Corner Panorama Decks', 'High-Speed Elevators'],
    cx: 175,
    cy: 120,
  },
  {
    id: 'towers-cd',
    code: 'T3–T4',
    name: 'Avive Iconic Towers (West Wing)',
    category: 'Plunge Pool & Sundeck Residences',
    description:
      'Thoughtfully oriented 3 BHK Grand, Royal & Plunge Pool residences maximizing morning East light and cross-ventilation.',
    highlights: ['3 BHK Grand & Royal', '3 BHK Private Pool', 'Vastu-Aligned Entry'],
    cx: 455,
    cy: 125,
  },
  {
    id: 'aquatic-spine',
    code: 'AQ',
    name: 'Half-Olympic Pool & Hydro Sanctuary',
    category: 'Aquatics & Recovery',
    description:
      'Resort-grade central aquatic spine with temperature-controlled leisure decks, sun loungers, and poolside Nutrition Café.',
    highlights: ['Half-Olympic Length Pool', 'Nutrition Café Deck', 'Reflective Water Courts'],
    cx: 315,
    cy: 195,
  },
  {
    id: 'wellness-club',
    code: 'WC',
    name: 'WellnessCentric™ Clubhouse',
    category: 'Mindfulness & Fitness',
    description:
      'Multi-level wellness hub housing the Yoga & Meditation Pavilion, Spa, Co-branded Gym, Pilates Studio, Zumba, Mini Theatre & Library.',
    highlights: ['Yoga Spa & Pilates', 'Co-Branded Gym', 'Mini Theatre & Library'],
    cx: 315,
    cy: 300,
  },
  {
    id: 'organic-greens',
    code: 'OG',
    name: 'Organic Farming & Community Garden',
    category: 'Sustainable Township Greens',
    description:
      'Lush vehicle-free podium & peripheral greens with organic herb gardens, reflexology paths, and a dedicated Pet Park.',
    highlights: ['Organic Farming Plots', 'Jogging Track Loop', 'Pet Park & Creche'],
    cx: 155,
    cy: 285,
  },
  {
    id: 'sports-arena',
    code: 'SA',
    name: 'Active Sports & Racquet Precinct',
    category: 'Outdoor & Indoor Sports',
    description:
      'Dedicated courts for Pickleball, Badminton, and Squash alongside Kids Play Areas and Multipurpose Flexispace.',
    highlights: ['Pickleball & Badminton', 'Squash Court', 'Kids Play Arena'],
    cx: 475,
    cy: 285,
  },
];

export const MasterLayoutSection: React.FC<{ onEnquire: (title: string) => void }> = ({
  onEnquire,
}) => {
  const [activeZoneId, setActiveZoneId] = useState<string>('towers-ab');
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const activeZone = MASTER_ZONES.find((z) => z.id === activeZoneId) ?? MASTER_ZONES[0];

  return (
    <section
      id="master-layout"
      ref={ref}
      className={`reveal-section relative overflow-hidden bg-[#041822] py-20 text-white lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      {/* Subtle blueprint grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #7ac4dc 1px, transparent 1px), linear-gradient(to bottom, #7ac4dc 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#7ac4dc] uppercase">
              <Layers className="h-4 w-4" />
              1.7 Million Sq. Ft. Integrated Township
            </div>
            <h2 className="font-serif-display mt-2 text-4xl font-semibold text-white sm:text-5xl">
              Interactive <span className="italic text-[#7ac4dc]">Master Layout</span>
            </h2>
          </div>

          <div className="flex items-center gap-3 rounded-full border border-white/15 bg-[#082f42]/80 px-4 py-2 text-xs text-white/80">
            <Compass className="h-4 w-4 text-[#7ac4dc]" />
            Click any zone on the site plan to inspect
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Interactive SVG Architectural Site Plan */}
          <div className="relative overflow-hidden rounded-3xl border border-[#458ea9]/35 bg-[#072636] p-4 shadow-2xl sm:p-6 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#a5d8ea] uppercase">
              <span>Sector R-22 · East Kharadi Township</span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Vehicle-Free Podium
              </span>
            </div>

            <svg
              viewBox="0 0 630 400"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Interactive Master Layout of Gera's Avive Towers"
            >
              <defs>
                <linearGradient id="poolWater" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#458ea9" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#7ac4dc" stopOpacity="0.7" />
                </linearGradient>
                <linearGradient id="greenZone" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1b4d46" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#26695d" stopOpacity="0.7" />
                </linearGradient>
              </defs>

              {/* Outer Township Boundary */}
              <rect
                x="18"
                y="18"
                width="594"
                height="364"
                rx="28"
                fill="#0a3245"
                stroke="#458ea9"
                strokeWidth="1.5"
                strokeDasharray="6 4"
              />

              {/* Jogging Track Loop */}
              <rect
                x="38"
                y="38"
                width="554"
                height="324"
                rx="22"
                fill="none"
                stroke="#7ac4dc"
                strokeOpacity="0.3"
                strokeWidth="5"
                strokeDasharray="10 6"
              />

              {/* Organic Greens (Bottom-Left) */}
              <g
                onClick={() => setActiveZoneId('organic-greens')}
                className="cursor-pointer transition-opacity hover:opacity-95"
              >
                <rect
                  x="60"
                  y="225"
                  width="180"
                  height="115"
                  rx="18"
                  fill="url(#greenZone)"
                  stroke={activeZoneId === 'organic-greens' ? '#7ac4dc' : '#3d8a7b'}
                  strokeWidth={activeZoneId === 'organic-greens' ? '2.5' : '1'}
                />
                <text
                  x="150"
                  y="324"
                  textAnchor="middle"
                  fill="#a5e6d8"
                  fontSize="10"
                  fontWeight="600"
                >
                  ORGANIC GARDEN &amp; PET PARK
                </text>
              </g>

              {/* Sports Arena (Bottom-Right) */}
              <g
                onClick={() => setActiveZoneId('sports-arena')}
                className="cursor-pointer transition-opacity hover:opacity-95"
              >
                <rect
                  x="390"
                  y="225"
                  width="180"
                  height="115"
                  rx="18"
                  fill="#0e3c52"
                  stroke={activeZoneId === 'sports-arena' ? '#7ac4dc' : '#458ea9'}
                  strokeWidth={activeZoneId === 'sports-arena' ? '2.5' : '1'}
                />
                {/* Court lines */}
                <rect
                  x="412"
                  y="245"
                  width="58"
                  height="42"
                  rx="3"
                  fill="none"
                  stroke="#7ac4dc"
                  strokeOpacity="0.55"
                />
                <rect
                  x="482"
                  y="245"
                  width="64"
                  height="42"
                  rx="3"
                  fill="none"
                  stroke="#7ac4dc"
                  strokeOpacity="0.55"
                />
                <text
                  x="480"
                  y="324"
                  textAnchor="middle"
                  fill="#a5d8ea"
                  fontSize="10"
                  fontWeight="600"
                >
                  PICKLEBALL · BADMINTON · SQUASH
                </text>
              </g>

              {/* Central Aquatic Spine */}
              <g
                onClick={() => setActiveZoneId('aquatic-spine')}
                className="cursor-pointer"
              >
                <rect
                  x="245"
                  y="150"
                  width="140"
                  height="90"
                  rx="18"
                  fill="url(#poolWater)"
                  stroke={activeZoneId === 'aquatic-spine' ? '#ffffff' : '#7ac4dc'}
                  strokeWidth={activeZoneId === 'aquatic-spine' ? '2.5' : '1.2'}
                />
                <path
                  d="M262 185 Q288 176 315 185 T368 185"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
                <path
                  d="M262 204 Q288 195 315 204 T368 204"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.45"
                  strokeWidth="1.5"
                />
              </g>

              {/* Wellness Clubhouse (Bottom-Center) */}
              <g
                onClick={() => setActiveZoneId('wellness-club')}
                className="cursor-pointer"
              >
                <rect
                  x="255"
                  y="260"
                  width="120"
                  height="80"
                  rx="16"
                  fill="#124760"
                  stroke={activeZoneId === 'wellness-club' ? '#7ac4dc' : '#458ea9'}
                  strokeWidth={activeZoneId === 'wellness-club' ? '2.5' : '1.2'}
                />
                <text
                  x="315"
                  y="328"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="9.5"
                  fontWeight="600"
                >
                  WELLNESS CLUBHOUSE
                </text>
              </g>

              {/* Towers A & B (Top-Left) */}
              <g
                onClick={() => setActiveZoneId('towers-ab')}
                className="cursor-pointer"
              >
                <rect
                  x="72"
                  y="62"
                  width="92"
                  height="112"
                  rx="14"
                  fill="#16506b"
                  stroke={activeZoneId === 'towers-ab' ? '#7ac4dc' : '#458ea9'}
                  strokeWidth={activeZoneId === 'towers-ab' ? '2.5' : '1.2'}
                />
                <rect
                  x="178"
                  y="62"
                  width="82"
                  height="96"
                  rx="14"
                  fill="#16506b"
                  stroke={activeZoneId === 'towers-ab' ? '#7ac4dc' : '#458ea9'}
                  strokeWidth={activeZoneId === 'towers-ab' ? '2.5' : '1.2'}
                />
                <text x="118" y="88" textAnchor="middle" fill="#a5d8ea" fontSize="10" fontWeight="700">
                  TOWER A
                </text>
                <text x="219" y="88" textAnchor="middle" fill="#a5d8ea" fontSize="10" fontWeight="700">
                  TOWER B
                </text>
              </g>

              {/* Towers C & D (Top-Right) */}
              <g
                onClick={() => setActiveZoneId('towers-cd')}
                className="cursor-pointer"
              >
                <rect
                  x="370"
                  y="62"
                  width="82"
                  height="96"
                  rx="14"
                  fill="#16506b"
                  stroke={activeZoneId === 'towers-cd' ? '#7ac4dc' : '#458ea9'}
                  strokeWidth={activeZoneId === 'towers-cd' ? '2.5' : '1.2'}
                />
                <rect
                  x="466"
                  y="62"
                  width="92"
                  height="112"
                  rx="14"
                  fill="#16506b"
                  stroke={activeZoneId === 'towers-cd' ? '#7ac4dc' : '#458ea9'}
                  strokeWidth={activeZoneId === 'towers-cd' ? '2.5' : '1.2'}
                />
                <text x="411" y="88" textAnchor="middle" fill="#a5d8ea" fontSize="10" fontWeight="700">
                  TOWER C
                </text>
                <text x="512" y="88" textAnchor="middle" fill="#a5d8ea" fontSize="10" fontWeight="700">
                  TOWER D
                </text>
              </g>

              {/* Interactive Hotspot Pins */}
              {MASTER_ZONES.map((zone) => {
                const isSelected = zone.id === activeZoneId;
                return (
                  <g
                    key={zone.id}
                    onClick={() => setActiveZoneId(zone.id)}
                    className="cursor-pointer"
                  >
                    {isSelected && (
                      <circle
                        cx={zone.cx}
                        cy={zone.cy}
                        r="20"
                        fill="#7ac4dc"
                        fillOpacity="0.28"
                      />
                    )}
                    <circle
                      cx={zone.cx}
                      cy={zone.cy}
                      r="14"
                      fill={isSelected ? '#7ac4dc' : '#041822'}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    <text
                      x={zone.cx}
                      y={zone.cy + 3.5}
                      textAnchor="middle"
                      fill={isSelected ? '#041822' : '#ffffff'}
                      fontSize="9"
                      fontWeight="800"
                    >
                      {zone.code}
                    </text>
                  </g>
                );
              })}

              {/* North Compass */}
              <g transform="translate(572, 46)">
                <circle r="14" fill="#041822" stroke="#458ea9" strokeWidth="1" />
                <text y="3.5" textAnchor="middle" fill="#7ac4dc" fontSize="10" fontWeight="700">
                  N
                </text>
              </g>
            </svg>

            {/* Quick Zone Selector Pills */}
            <div className="mt-4 flex flex-wrap gap-2">
              {MASTER_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                    zone.id === activeZoneId
                      ? 'bg-[#7ac4dc] text-[#041822]'
                      : 'border border-white/15 bg-[#082f42] text-white/75 hover:border-[#7ac4dc]/50 hover:text-white'
                  }`}
                >
                  {zone.code} · {zone.name.split('(')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          {/* Right: Active Zone Inspector Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#458ea9]/35 bg-[#082f42] p-7 shadow-2xl sm:p-9 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#458ea9]/25 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#7ac4dc] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  {activeZone.category}
                </span>
                <span className="font-mono text-xs font-bold text-white/50">
                  ZONE {activeZone.code}
                </span>
              </div>

              <h3 className="font-serif-display mt-5 text-3xl font-semibold text-white sm:text-4xl">
                {activeZone.name}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                {activeZone.description}
              </p>

              <div className="mt-7 space-y-3 border-t border-white/10 pt-6">
                <div className="text-[11px] font-semibold tracking-[0.2em] text-[#7ac4dc] uppercase">
                  Zone Highlights
                </div>
                {activeZone.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#041822]/60 px-4 py-3 text-sm text-white/90"
                  >
                    {activeZone.id === 'aquatic-spine' ? (
                      <Waves className="h-4 w-4 shrink-0 text-[#7ac4dc]" />
                    ) : (
                      <Trees className="h-4 w-4 shrink-0 text-[#7ac4dc]" />
                    )}
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => onEnquire(`Master Layout & Unit Availability — ${activeZone.name}`)}
              className="btn-shimmer mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#458ea9] py-3.5 text-xs font-semibold tracking-wider text-white uppercase shadow-lg transition hover:bg-[#5da9c4]"
            >
              Request Masterplan PDF
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
