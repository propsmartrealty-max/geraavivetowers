import React, { useState } from 'react';
import { Play, Image as ImageIcon, Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_VIDEOS } from '../data/aviveData';
import { useScrollReveal } from '../hooks/useScrollReveal';

interface GalleryStill {
  id: string;
  src: string;
  title: string;
  caption: string;
  category: 'Residences' | 'Wellness';
}

const GALLERY_STILLS: GalleryStill[] = [
  {
    id: 'hero-pool',
    src: '/images/hero-plunge-pool.jpg',
    title: 'Living Room to Private Plunge Pool',
    caption: 'Seamless indoor-outdoor transition with twilight city skyline views',
    category: 'Residences',
  },
  {
    id: 'wellness-spa',
    src: '/images/wellness-sanctuary.jpg',
    title: 'Half-Olympic Pool & Yoga Pavilion',
    caption: 'Travertine stone decks, timber yoga sanctuary & lush tropical greens',
    category: 'Wellness',
  },
  {
    id: 'sundeck-living',
    src: '/images/luxury-sundeck.jpg',
    title: '3 BHK Sundeck Living Suite',
    caption: 'Sunlit timber sundeck overlooking East Kharadi & rolling green hills',
    category: 'Residences',
  },
  {
    id: 'aerial-township',
    src: '/images/aerial-towers.jpg',
    title: 'Golden-Hour Township Panorama',
    caption: '1.7 million sq. ft. sustainable integrated township surrounded by canopy',
    category: 'Wellness',
  },
  {
    id: 'architecture',
    src: '/images/about-architecture.jpg',
    title: 'Contemporary Glass Facade',
    caption: 'Gera Developments architectural signature in East Kharadi',
    category: 'Residences',
  },
];

export const GallerySection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stills' | 'videos'>('stills');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const nextSlide = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx + 1) % GALLERY_STILLS.length);
  };

  const prevSlide = () => {
    if (lightboxIdx === null) return;
    setLightboxIdx((lightboxIdx - 1 + GALLERY_STILLS.length) % GALLERY_STILLS.length);
  };

  return (
    <section
      id="secgallery"
      ref={ref}
      className={`reveal-section bg-[#f7f9f4] py-20 lg:py-28 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h3 className="text-xs font-semibold tracking-[0.26em] text-[#458ea9] uppercase">
              Gallery
            </h3>
            <h4 className="font-serif-display mt-2 text-4xl font-semibold text-[#082f42] sm:text-5xl">
              Embrace the <span className="italic text-[#458ea9]">Rhythm of Life</span>
            </h4>
          </div>

          {/* Interactive Gallery Mode Tabs */}
          <div className="inline-flex rounded-full border border-[#458ea9]/25 bg-white p-1.5 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveTab('stills')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                activeTab === 'stills'
                  ? 'bg-[#082f42] text-white shadow'
                  : 'text-[#082f42]/75 hover:text-[#082f42]'
              }`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Curated Stills
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('videos')}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                activeTab === 'videos'
                  ? 'bg-[#082f42] text-white shadow'
                  : 'text-[#082f42]/75 hover:text-[#082f42]'
              }`}
            >
              <Play className="h-3.5 w-3.5" />
              Video Walkthroughs
            </button>
          </div>
        </div>

        {activeTab === 'stills' ? (
          <div className="mt-12 grid gap-6 md:grid-cols-12">
            {/* Featured Large Card */}
            <button
              type="button"
              onClick={() => setLightboxIdx(0)}
              className="group relative overflow-hidden rounded-3xl text-left shadow-xl md:col-span-7"
            >
              <img
                src={GALLERY_STILLS[0].src}
                alt={GALLERY_STILLS[0].title}
                className="h-[340px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[430px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041822]/90 via-[#041822]/20 to-transparent" />
              <div className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition group-hover:bg-[#458ea9]">
                <Maximize2 className="h-4 w-4" />
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="rounded-full bg-[#458ea9] px-3 py-1 text-[10px] font-semibold tracking-wider uppercase">
                  {GALLERY_STILLS[0].category}
                </span>
                <h5 className="font-serif-display mt-2 text-2xl font-semibold sm:text-3xl">
                  {GALLERY_STILLS[0].title}
                </h5>
                <p className="mt-1 text-xs text-white/80">{GALLERY_STILLS[0].caption}</p>
              </div>
            </button>

            {/* Right Bento Stack */}
            <div className="grid gap-6 md:col-span-5">
              {GALLERY_STILLS.slice(1, 3).map((still, idx) => (
                <button
                  key={still.id}
                  type="button"
                  onClick={() => setLightboxIdx(idx + 1)}
                  className="group relative overflow-hidden rounded-3xl text-left shadow-lg"
                >
                  <img
                    src={still.src}
                    alt={still.title}
                    className="h-[202px] w-full object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#041822]/85 via-transparent to-transparent" />
                  <div className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition group-hover:bg-[#458ea9]">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </div>
                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <div className="text-[10px] font-semibold tracking-wider text-[#7ac4dc] uppercase">
                      {still.category}
                    </div>
                    <h5 className="font-serif-display text-xl font-semibold">{still.title}</h5>
                  </div>
                </button>
              ))}
            </div>

            {/* Bottom 2-Column Strip */}
            {GALLERY_STILLS.slice(3).map((still, idx) => (
              <button
                key={still.id}
                type="button"
                onClick={() => setLightboxIdx(idx + 3)}
                className="group relative overflow-hidden rounded-3xl text-left shadow-lg md:col-span-6"
              >
                <img
                  src={still.src}
                  alt={still.title}
                  className="h-[240px] w-full object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#041822]/85 via-transparent to-transparent" />
                <div className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md transition group-hover:bg-[#458ea9]">
                  <Maximize2 className="h-4 w-4" />
                </div>
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <div className="text-[10px] font-semibold tracking-wider text-[#7ac4dc] uppercase">
                    {still.category}
                  </div>
                  <h5 className="font-serif-display text-2xl font-semibold">{still.title}</h5>
                  <p className="mt-0.5 text-xs text-white/75">{still.caption}</p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {GALLERY_VIDEOS.map((video) => (
              <div
                key={video.id}
                className="overflow-hidden rounded-3xl border border-[#458ea9]/20 bg-[#082f42] shadow-xl"
              >
                <div className="aspect-video w-full">
                  <iframe
                    src={video.embedUrl}
                    title={video.title}
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
                <div className="px-6 py-4 text-sm font-medium text-white/90">{video.title}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041822]/92 p-4 backdrop-blur-md"
          onClick={() => setLightboxIdx(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setLightboxIdx(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 rounded-full bg-white/10 p-2.5 text-white transition hover:bg-[#458ea9]"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
            aria-label="Previous image"
            className="absolute left-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-[#458ea9]"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="max-w-5xl overflow-hidden rounded-3xl border border-white/15 bg-[#082f42] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_STILLS[lightboxIdx].src}
              alt={GALLERY_STILLS[lightboxIdx].title}
              className="max-h-[75vh] w-full object-contain bg-black"
            />
            <div className="flex items-center justify-between px-6 py-4 text-white">
              <div>
                <h5 className="font-serif-display text-2xl font-semibold">
                  {GALLERY_STILLS[lightboxIdx].title}
                </h5>
                <p className="text-xs text-white/75">{GALLERY_STILLS[lightboxIdx].caption}</p>
              </div>
              <span className="font-mono text-xs text-[#7ac4dc]">
                {lightboxIdx + 1} / {GALLERY_STILLS.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            aria-label="Next image"
            className="absolute right-4 rounded-full bg-white/10 p-3 text-white transition hover:bg-[#458ea9]"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </section>
  );
};
