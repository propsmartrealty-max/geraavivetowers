import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Maximize2,
  ArrowUpRight,
  Sparkles,
  Sun,
  Waves,
  Eye,
  Compass,
  Image as ImageIcon,
  X,
} from 'lucide-react';
import { SITE_CONTENT, UNIT_PLANS, UnitPlan } from '../data/aviveData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface RoomHotspot {
  id: string;
  label: string;
  dimensions: string;
  note: string;
  x: number;
  y: number;
  w: number;
  h: number;
  fill: string;
}

const getRoomsForPlan = (plan: UnitPlan): RoomHotspot[] => {
  const isPool = plan.hasPlungePool;
  const is45 = plan.id.includes('4.5');
  const is35 = plan.id.includes('3.5');

  return [
    {
      id: 'living',
      label: 'Grand Living & Dining',
      dimensions: is45 ? "24'6\" × 15'2\"" : is35 ? "21'0\" × 13'8\"" : "18'6\" × 12'4\"",
      note: isPool
        ? 'Seamless floor-to-ceiling slider opening directly onto your private plunge pool'
        : 'Double-glazed panoramic doors opening onto the sunlit sundeck',
      x: 24,
      y: 24,
      w: 165,
      h: 112,
      fill: '#f5f0e6',
    },
    {
      id: 'kitchen',
      label: 'Chef Kitchen & Dry Utility',
      dimensions: is45 ? "13'4\" × 10'0\"" : "11'6\" × 9'2\"",
      note: 'Ergonomic L-shaped counter with dedicated utility balcony',
      x: 24,
      y: 142,
      w: 98,
      h: 72,
      fill: '#eae4d7',
    },
    {
      id: 'master',
      label: 'Master Wellness Suite',
      dimensions: is45 ? "16'8\" × 13'6\"" : "14'6\" × 12'0\"",
      note: 'Walk-in wardrobe alcove, en-suite spa bath & deck access',
      x: 196,
      y: 24,
      w: 118,
      h: 88,
      fill: '#e6dfd1',
    },
    {
      id: 'bed2',
      label: is45 ? 'Suite Bedroom 2' : 'Bedroom 2',
      dimensions: "12'6\" × 11'0\"",
      note: 'Corner ventilation with acoustic laminated glazing',
      x: 128,
      y: 142,
      w: 92,
      h: 72,
      fill: '#ede7da',
    },
    {
      id: 'bed3',
      label: is45 ? 'Suite Bedroom 3 & 4' : is35 ? 'Bedroom 3 + Study' : 'Bedroom 3',
      dimensions: is45 ? "14'0\" × 11'6\"" : "12'0\" × 10'6\"",
      note:
        is35 || is45
          ? 'Flexible wellness study / guest suite with natural daylight'
          : 'Generous guest / children suite',
      x: 226,
      y: 118,
      w: 88,
      h: 96,
      fill: '#e2ebe6',
    },
    {
      id: 'outdoor',
      label: isPool ? 'Private Plunge Pool & Deck' : 'Expansive Sundeck',
      dimensions: isPool ? "22'0\" × 8'6\"" : "18'0\" × 6'8\"",
      note: isPool
        ? 'Temperature-balanced private infinity plunge pool with glass balustrade'
        : 'Timber-toned private sky deck overlooking township greens',
      x: 322,
      y: 24,
      w: 74,
      h: 190,
      fill: isPool ? '#c8e9f5' : '#dcebd9',
    },
  ];
};

export const InteractiveFloorPlans: React.FC<{ onEnquire: (title: string) => void }> = ({
  onEnquire,
}) => {
  const [activeCategory, setActiveCategory] = useState<'plunge-pool' | 'sundeck'>('plunge-pool');
  const [selectedPlanId, setSelectedPlanId] = useState<string>('3bhk-pool');
  const [activeRoomId, setActiveRoomId] = useState<string>('outdoor');
  const [viewMode, setViewMode] = useState<'official' | 'zoned' | 'blueprint'>('official');
  const [zoomSrc, setZoomSrc] = useState<string | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  useEffect(() => {
    if (!zoomSrc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomSrc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomSrc]);

  const filteredPlans = UNIT_PLANS.filter((p) => p.category === activeCategory);
  const selectedPlan = filteredPlans.find((p) => p.id === selectedPlanId) ?? filteredPlans[0];
  const rooms = getRoomsForPlan(selectedPlan);
  const activeRoom = rooms.find((r) => r.id === activeRoomId) ?? rooms[rooms.length - 1];

  const handleCategorySwitch = (cat: 'plunge-pool' | 'sundeck') => {
    setActiveCategory(cat);
    const first = UNIT_PLANS.find((p) => p.category === cat);
    if (first) setSelectedPlanId(first.id);
    setActiveRoomId('outdoor');
  };

  return (
    <section
      id="Configuration"
      ref={ref}
      className={`reveal-section bg-[#f7f9f4] py-20 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#458ea9] uppercase">
            <Maximize2 className="h-3.5 w-3.5" />
            Original 3D Unit Plans &amp; Spatial Flow
          </span>
          <h2 className="font-serif-display mt-2 text-4xl font-semibold text-[#082f42] sm:text-5xl">
            Unit Plans
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#082f42]/70">
            Explore the original Gera 3D isometric floor plans, switch to interactive room
            dimensions, or browse all 8 official unit layouts below.
          </p>

          {/* Category Switcher */}
          <div className="mt-8 inline-flex rounded-full border border-[#458ea9]/25 bg-white p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => handleCategorySwitch('plunge-pool')}
              className={`rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider uppercase transition sm:text-sm ${
                activeCategory === 'plunge-pool'
                  ? 'bg-[#082f42] text-white shadow'
                  : 'text-[#082f42]/70 hover:text-[#082f42]'
              }`}
            >
              Plunge Pool Residences
            </button>
            <button
              type="button"
              onClick={() => handleCategorySwitch('sundeck')}
              className={`rounded-full px-6 py-2.5 text-xs font-semibold tracking-wider uppercase transition sm:text-sm ${
                activeCategory === 'sundeck'
                  ? 'bg-[#082f42] text-white shadow'
                  : 'text-[#082f42]/70 hover:text-[#082f42]'
              }`}
            >
              Sundeck Residences
            </button>
          </div>
        </div>

        {/* Unit Selector Cards */}
        <div
          className={`mt-10 grid gap-4 ${
            filteredPlans.length === 2 ? 'mx-auto max-w-3xl md:grid-cols-2' : 'md:grid-cols-3'
          }`}
        >
          {filteredPlans.map((plan) => {
            const isSelected = plan.id === selectedPlan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlanId(plan.id)}
                className={`group rounded-2xl border p-5 text-left transition duration-300 ${
                  isSelected
                    ? 'border-[#082f42] bg-[#082f42] text-white shadow-xl'
                    : 'border-[#458ea9]/25 bg-white text-[#082f42] hover:border-[#458ea9] hover:shadow-md'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold tracking-wider uppercase ${
                      isSelected ? 'bg-[#458ea9] text-white' : 'bg-[#dceef6] text-[#082f42]'
                    }`}
                  >
                    {plan.highlight}
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      isSelected ? 'text-[#7ac4dc]' : 'text-[#458ea9]'
                    }`}
                  >
                    {plan.area}
                  </span>
                </div>
                <div className="font-serif-display mt-3 text-xl font-semibold">{plan.title}</div>
                <div
                  className={`mt-1 text-xs ${
                    isSelected ? 'text-white/75' : 'text-[#082f42]/65'
                  }`}
                >
                  {plan.bedrooms}
                </div>
              </button>
            );
          })}
        </div>

        {/* Floor Plan Viewer */}
        <div className="mt-8 grid items-stretch gap-8 rounded-3xl border border-[#458ea9]/25 bg-white p-5 shadow-xl sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#082f42]">
                <Compass className="h-4 w-4 text-[#458ea9]" />
                <span>{selectedPlan.title}</span>
                <span className="text-[#458ea9]">· {selectedPlan.area}</span>
              </div>

              <div className="inline-flex rounded-full border border-[#458ea9]/25 bg-[#f7f9f4] p-1 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setViewMode('official')}
                  className={`flex items-center gap-1 rounded-full px-3 py-1 transition ${
                    viewMode === 'official' ? 'bg-[#082f42] text-white' : 'text-[#082f42]/70'
                  }`}
                >
                  <ImageIcon className="h-3 w-3" />
                  Official 3D Plan
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('zoned')}
                  className={`flex items-center gap-1 rounded-full px-3 py-1 transition ${
                    viewMode === 'zoned' ? 'bg-[#082f42] text-white' : 'text-[#082f42]/70'
                  }`}
                >
                  <Eye className="h-3 w-3" />
                  Zone View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('blueprint')}
                  className={`rounded-full px-3 py-1 transition ${
                    viewMode === 'blueprint' ? 'bg-[#458ea9] text-white' : 'text-[#082f42]/70'
                  }`}
                >
                  CAD Blueprint
                </button>
              </div>
            </div>

            {viewMode === 'official' ? (
              <div className="group relative overflow-hidden rounded-2xl border border-[#458ea9]/25 bg-[#f7f9f4]">
                <img
                  src={selectedPlan.officialImage}
                  alt={`Official 3D Floor Plan for ${selectedPlan.title}`}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-contain bg-white transition duration-500 group-hover:scale-[1.02]"
                />
                <button
                  type="button"
                  onClick={() => setZoomSrc(selectedPlan.officialImage)}
                  className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#082f42]/90 px-4 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-sm transition hover:bg-[#458ea9]"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Zoom 3D Plan
                </button>
              </div>
            ) : (
              <div
                className={`relative overflow-hidden rounded-2xl border p-4 transition-colors duration-300 ${
                  viewMode === 'blueprint'
                    ? 'border-[#458ea9]/50 bg-[#062433]'
                    : 'border-[#458ea9]/25 bg-[#eef5f8]'
                }`}
              >
                <svg
                  viewBox="0 0 420 240"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label={`Architectural floor plan for ${selectedPlan.title}`}
                >
                  <rect
                    x="16"
                    y="16"
                    width="388"
                    height="208"
                    rx="6"
                    fill={viewMode === 'blueprint' ? '#082f42' : '#ffffff'}
                    stroke={viewMode === 'blueprint' ? '#7ac4dc' : '#082f42'}
                    strokeWidth="3"
                  />
                  {rooms.map((room) => {
                    const isActive = room.id === activeRoomId;
                    const fillColor =
                      viewMode === 'blueprint'
                        ? isActive
                          ? '#175775'
                          : '#0c3b52'
                        : room.fill;

                    return (
                      <g
                        key={room.id}
                        onClick={() => setActiveRoomId(room.id)}
                        onMouseEnter={() => setActiveRoomId(room.id)}
                        className="cursor-pointer transition-all"
                      >
                        <rect
                          x={room.x}
                          y={room.y}
                          width={room.w}
                          height={room.h}
                          rx="3"
                          fill={fillColor}
                          stroke={
                            isActive
                              ? '#458ea9'
                              : viewMode === 'blueprint'
                              ? '#458ea9'
                              : '#082f42'
                          }
                          strokeWidth={isActive ? '2.5' : '1'}
                          strokeOpacity={isActive ? '1' : '0.45'}
                        />
                        <text
                          x={room.x + room.w / 2}
                          y={room.y + room.h / 2 - 4}
                          textAnchor="middle"
                          fill={viewMode === 'blueprint' ? '#ffffff' : '#082f42'}
                          fontSize="7.5"
                          fontWeight="700"
                        >
                          {room.label.split('&')[0].trim()}
                        </text>
                        <text
                          x={room.x + room.w / 2}
                          y={room.y + room.h / 2 + 8}
                          textAnchor="middle"
                          fill={viewMode === 'blueprint' ? '#7ac4dc' : '#458ea9'}
                          fontSize="6.8"
                          fontWeight="600"
                        >
                          {room.dimensions}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            )}
          </div>

          {/* Right: Selected Space Inspector */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-[#dceef6] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-[#082f42] uppercase">
                {selectedPlan.hasPlungePool ? (
                  <Waves className="h-3.5 w-3.5 text-[#458ea9]" />
                ) : (
                  <Sun className="h-3.5 w-3.5 text-[#458ea9]" />
                )}
                Selected Space Inspector
              </div>

              <h3 className="font-serif-display mt-4 text-3xl font-semibold text-[#082f42]">
                {activeRoom.label}
              </h3>

              <div className="mt-2 inline-block rounded-lg bg-[#f7f9f4] px-3 py-1.5 font-mono text-sm font-bold text-[#458ea9]">
                {activeRoom.dimensions}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#082f42]/80">{activeRoom.note}</p>

              <div className="mt-6">
                <div className="mb-2 text-[11px] font-semibold tracking-wider text-[#082f42]/55 uppercase">
                  Inspect Rooms
                </div>
                <div className="flex flex-wrap gap-2">
                  {rooms.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setActiveRoomId(r.id)}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                        r.id === activeRoomId
                          ? 'bg-[#082f42] text-white'
                          : 'bg-[#f7f9f4] text-[#082f42]/75 hover:bg-[#dceef6]'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-[#458ea9]/15 pt-5">
              <button
                type="button"
                onClick={() => onEnquire(`Download Architectural Plan — ${selectedPlan.title}`)}
                className="btn-shimmer flex w-full items-center justify-center gap-2 rounded-full bg-[#458ea9] py-3.5 text-xs font-semibold tracking-wider text-white uppercase shadow-lg shadow-[#458ea9]/25 transition hover:bg-[#082f42]"
              >
                <Sparkles className="h-4 w-4" />
                Download Full Dimension Plan
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* All 8 Official 3D Floor Plans Strip */}
        <div className="mt-10">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xs font-semibold tracking-[0.22em] text-[#458ea9] uppercase">
              All 8 Official 3D Floor Plan Renders (gera.in)
            </h3>
            <span className="text-xs text-[#082f42]/60">Click any plan to enlarge</span>
          </div>
          <div className="no-scrollbar flex gap-4 overflow-x-auto pb-2">
            {SITE_CONTENT.officialFloorPlanGallery.map((fp) => (
              <button
                key={fp.id}
                type="button"
                onClick={() => setZoomSrc(fp.src)}
                className="group relative w-56 shrink-0 overflow-hidden rounded-2xl border border-[#458ea9]/20 bg-white p-2 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <img
                  src={fp.src}
                  alt={fp.label}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full rounded-xl object-cover"
                />
                <div className="mt-2 px-1 text-xs font-semibold text-[#082f42]">{fp.label}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floor Plan Zoom Modal (Portal above sticky header) */}
      {zoomSrc &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#041822]/92 p-4 backdrop-blur-md"
            onClick={() => setZoomSrc(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Official 3D Floor Plan Zoom"
          >
            <button
              type="button"
              onClick={() => setZoomSrc(null)}
              aria-label="Close floor plan zoom"
              className="fixed top-5 right-5 z-[80] rounded-full bg-white/15 p-2.5 text-white shadow-lg transition hover:bg-[#458ea9]"
            >
              <X className="h-6 w-6" />
            </button>
            <div
              className="max-w-5xl overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={zoomSrc}
                alt="Official Gera's Avive Towers 3D Floor Plan Full View"
                className="max-h-[85vh] w-auto object-contain"
              />
            </div>
          </div>,
          document.body
        )}
    </section>
  );
};
