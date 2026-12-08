import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Compass,
  Layers,
  Sparkles,
  ArrowUpRight,
  Maximize2,
  X,
  Image as ImageIcon,
  Map,
} from 'lucide-react';
import { SITE_CONTENT } from '../data/aviveData';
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
    id: 'towers-234',
    code: 'T2–T4',
    name: 'Tower 2, 3 & 4 (Phase I Launch)',
    category: 'MAHA RERA: PR1261012500289',
    description:
      'High-rise residential towers under "Own The Blue" (Gera\'s Garden in The Sky Phase I), offering 3, 3.5 & 4.5 BHK Sundeck and Private Plunge Pool residences.',
    highlights: ['Tower 2, 3 & 4 Active Phase', '3 Future Development Towers', 'East Entry/Exit Axis'],
    cx: 215,
    cy: 120,
  },
  {
    id: 'clubhouse',
    code: 'CH',
    name: 'Central Wellness Clubhouse (#30)',
    category: 'Indoor Wellness & Leisure',
    description:
      'Multi-level central clubhouse featuring Indoor Badminton Court, Pilates Studio, Dance / Zumba Room, Mini Theatre, Squash Court, Library & Work Pods.',
    highlights: ['Indoor Badminton & Squash', 'Pilates & Zumba Studios', 'Mini Theatre & Library'],
    cx: 315,
    cy: 245,
  },
  {
    id: 'aquatics-detox',
    code: 'AQ',
    name: 'Water Cascade, Lily Pond & Detox Garden',
    category: 'Hydro & Mindfulness Zones',
    description:
      'Biophilic water courts, Water Cascade (#25), Lily Pond (#8), Detox Garden (#22), Meditation Zone (#23), and Sensory Garden (#24).',
    highlights: ['Water Cascade & Lily Pond', 'Detox & Sensory Gardens', 'Yoga & Meditation Zones'],
    cx: 315,
    cy: 165,
  },
  {
    id: 'sports-courts',
    code: 'SP',
    name: 'Tennis, Pickleball & Skating Precinct',
    category: 'Active Outdoor Sports',
    description:
      'Dedicated outdoor courts for Tennis (#3), Cricket Practice (#4), Pickleball (#29), Skating Court (#31), and Pedestrian & Cycling Track (#39).',
    highlights: ['Tennis & Pickleball Courts', 'Cricket Practice & Skating', 'Pedestrian & Cycling Track'],
    cx: 475,
    cy: 270,
  },
];

export const MasterLayoutSection: React.FC<{ onEnquire: (title: string) => void }> = ({
  onEnquire,
}) => {
  const [viewMode, setViewMode] = useState<'official' | 'interactive'>('official');
  const [activeZoneId, setActiveZoneId] = useState<string>('towers-234');
  const [zoomOpen, setZoomOpen] = useState(false);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const activeZone = MASTER_ZONES.find((z) => z.id === activeZoneId) ?? MASTER_ZONES[0];

  useEffect(() => {
    if (!zoomOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomOpen]);

  return (
    <section
      id="master-layout"
      ref={ref}
      className={`reveal-section relative overflow-hidden bg-[#041822] py-20 text-white lg:py-28 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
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
              {SITE_CONTENT.masterPlan.towersLabel}
            </div>
            <h2 className="font-serif-display mt-2 text-4xl font-semibold text-white sm:text-5xl">
              Official <span className="italic text-[#7ac4dc]">Master Layout</span>
            </h2>
          </div>

          {/* Toggle between Official Site Plan Image & Interactive Zone Map */}
          <div className="inline-flex rounded-full border border-white/15 bg-[#082f42] p-1.5">
            <button
              type="button"
              onClick={() => setViewMode('official')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                viewMode === 'official'
                  ? 'bg-[#7ac4dc] text-[#041822]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Official Site Plan
            </button>
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                viewMode === 'interactive'
                  ? 'bg-[#7ac4dc] text-[#041822]'
                  : 'text-white/75 hover:text-white'
              }`}
            >
              <Map className="h-3.5 w-3.5" />
              Interactive Zones
            </button>
          </div>
        </div>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Left: Official Master Plan Render OR Interactive Zone Map */}
          <div className="relative overflow-hidden rounded-3xl border border-[#458ea9]/35 bg-[#072636] p-4 shadow-2xl sm:p-6 lg:col-span-7">
            {viewMode === 'official' ? (
              <div className="group relative overflow-hidden rounded-2xl bg-white">
                <img
                  src={SITE_CONTENT.masterPlan.image}
                  alt="Official Gera's Avive Towers Master Layout Plan showing Tower 2, 3, 4, Clubhouse and 40+ amenities"
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                />
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full bg-[#041822]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-[#458ea9]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Zoom Master Plan
                </button>
              </div>
            ) : (
              <>
                <div className="mb-3 flex items-center justify-between text-[11px] font-medium tracking-wider text-[#a5d8ea] uppercase">
                  <span>Sector R-22 · East Kharadi Township</span>
                  <span className="flex items-center gap-1.5">
                    <Compass className="h-3.5 w-3.5 text-[#7ac4dc]" />
                    Click hotspots
                  </span>
                </div>

                <svg
                  viewBox="0 0 630 360"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="Interactive Master Layout Zones of Gera's Avive Towers"
                >
                  <rect
                    x="18"
                    y="18"
                    width="594"
                    height="324"
                    rx="24"
                    fill="#0a3245"
                    stroke="#458ea9"
                    strokeWidth="1.5"
                    strokeDasharray="6 4"
                  />
                  <rect
                    x="60"
                    y="55"
                    width="510"
                    height="250"
                    rx="18"
                    fill="#0e3c52"
                    stroke="#458ea9"
                    strokeOpacity="0.45"
                  />
                  {MASTER_ZONES.map((zone) => {
                    const isSelected = zone.id === activeZoneId;
                    return (
                      <g
                        key={zone.id}
                        onClick={() => setActiveZoneId(zone.id)}
                        className="cursor-pointer"
                      >
                        {isSelected && (
                          <circle cx={zone.cx} cy={zone.cy} r="28" fill="#7ac4dc" fillOpacity="0.25" />
                        )}
                        <circle
                          cx={zone.cx}
                          cy={zone.cy}
                          r="18"
                          fill={isSelected ? '#7ac4dc' : '#041822'}
                          stroke="#ffffff"
                          strokeWidth="2"
                        />
                        <text
                          x={zone.cx}
                          y={zone.cy + 4}
                          textAnchor="middle"
                          fill={isSelected ? '#041822' : '#ffffff'}
                          fontSize="10"
                          fontWeight="800"
                        >
                          {zone.code}
                        </text>
                      </g>
                    );
                  })}
                </svg>

                <div className="mt-4 flex flex-wrap gap-2">
                  {MASTER_ZONES.map((zone) => (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => setActiveZoneId(zone.id)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                        zone.id === activeZoneId
                          ? 'bg-[#7ac4dc] text-[#041822]'
                          : 'border border-white/15 bg-[#082f42] text-white/75 hover:text-white'
                      }`}
                    >
                      {zone.code} · {zone.name.split('(')[0].trim()}
                    </button>
                  ))}
                </div>
              </>
            )}

            <p className="mt-4 text-xs leading-relaxed text-white/70">
              {SITE_CONTENT.masterPlan.note}
            </p>
          </div>

          {/* Right: 40-Zone Official Master Plan Index & Zone Inspector */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#458ea9]/35 bg-[#082f42] p-6 shadow-2xl sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#458ea9]/25 px-3.5 py-1 text-xs font-semibold tracking-wider text-[#7ac4dc] uppercase">
                  <Sparkles className="h-3.5 w-3.5" />
                  {viewMode === 'official' ? '40+ Master Plan Zones' : activeZone.category}
                </span>
              </div>

              <h3 className="font-serif-display mt-4 text-2xl font-semibold text-white sm:text-3xl">
                {viewMode === 'official'
                  ? 'Master Plan Amenity Directory'
                  : activeZone.name}
              </h3>

              {viewMode === 'official' ? (
                <div className="mt-4 grid max-h-[310px] grid-cols-2 gap-x-3 gap-y-1.5 overflow-y-auto pr-2 text-xs text-white/85">
                  {SITE_CONTENT.masterPlan.amenitiesIndex.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-lg bg-[#041822]/55 px-2.5 py-1.5"
                    >
                      <span className="font-mono text-[10px] font-bold text-[#7ac4dc]">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {activeZone.description}
                  </p>
                  <div className="mt-5 space-y-2.5">
                    {activeZone.highlights.map((h) => (
                      <div
                        key={h}
                        className="rounded-xl border border-white/10 bg-[#041822]/60 px-4 py-2.5 text-sm text-white/90"
                      >
                        {h}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => onEnquire('Download Official Master Plan PDF')}
              className="btn-shimmer mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-[#458ea9] py-3.5 text-xs font-semibold tracking-wider text-white uppercase shadow-lg transition hover:bg-[#5da9c4]"
            >
              Download High-Res Masterplan
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Master Plan Lightbox (Portal above sticky header) */}
      {zoomOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#041822]/92 p-4 backdrop-blur-md"
            onClick={() => setZoomOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Official Master Plan Zoom"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close master plan zoom"
              className="fixed top-5 right-5 z-[80] rounded-full bg-white/15 p-2.5 text-white shadow-lg transition hover:bg-[#458ea9]"
            >
              <X className="h-6 w-6" />
            </button>
            <div
              className="relative max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={SITE_CONTENT.masterPlan.image}
                alt="Official Gera's Avive Towers Master Plan Full View"
                className="max-h-[85vh] w-auto object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
