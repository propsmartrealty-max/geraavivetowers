import React from 'react';
import {
  Sparkles,
  Droplets,
  Dumbbell,
  Coffee,
  Sprout,
  Footprints,
  Activity,
  Waves,
  Music,
  Film,
  LayoutGrid,
  BookOpen,
  Feather,
  Target,
  CircleDot,
  Smile,
  PawPrint,
  Baby,
} from 'lucide-react';
import { AmenityItem } from '../data/aviveData';

export const AviveCrestLogo: React.FC<{ light?: boolean }> = ({ light = true }) => (
  <div className="group flex items-center select-none">
    <img
      src={light ? '/images/official/logo.webp' : '/images/official/logo-b.webp'}
      alt="Gera's Avive Towers Official Logo"
      className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03] sm:h-11"
    />
  </div>
);

export const ReraQrCode: React.FC<{ size?: number }> = ({ size = 64 }) => (
  <img
    src="/images/official/qr.webp"
    alt="MahaRERA QR Code PR1261012500289"
    width={size}
    height={size}
    className="rounded-lg bg-white p-1 shadow-sm"
    style={{ width: size, height: size }}
  />
);

export const FloorPlanBlueprint: React.FC<{ hasPlungePool: boolean; unitId: string }> = ({
  hasPlungePool,
  unitId,
}) => {
  const isLarge = unitId.includes('4.5') || unitId.includes('3.5');

  return (
    <div className="relative h-56 w-full overflow-hidden rounded-xl bg-[#eef5f8] p-3">
      {/* Subtle architectural grid & blurred preview */}
      <div className="h-full w-full blur-[2.5px] opacity-85 transition duration-500 group-hover:blur-[1.5px]">
        <svg
          viewBox="0 0 320 200"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          {/* Outer apartment slab */}
          <rect
            x="16"
            y="16"
            width="288"
            height="168"
            rx="4"
            fill="#faf8f3"
            stroke="#082f42"
            strokeWidth="2.5"
          />
          {/* Living & Dining */}
          <rect
            x="24"
            y="24"
            width="124"
            height="92"
            fill="#f2ede4"
            stroke="#458ea9"
            strokeWidth="1.2"
          />
          {/* Master Suite */}
          <rect
            x="154"
            y="24"
            width="84"
            height="72"
            fill="#eae3d5"
            stroke="#082f42"
            strokeWidth="1.2"
          />
          {/* Bedroom 2 */}
          <rect
            x="24"
            y="122"
            width="76"
            height="54"
            fill="#eae3d5"
            stroke="#082f42"
            strokeWidth="1.2"
          />
          {/* Bedroom 3 */}
          <rect
            x="106"
            y="122"
            width="76"
            height="54"
            fill="#eae3d5"
            stroke="#082f42"
            strokeWidth="1.2"
          />
          {/* Extra Suite for 3.5 / 4.5 BHK */}
          {isLarge ? (
            <rect
              x="188"
              y="122"
              width="50"
              height="54"
              fill="#e3ece8"
              stroke="#082f42"
              strokeWidth="1.2"
            />
          ) : (
            <rect
              x="188"
              y="122"
              width="50"
              height="54"
              fill="#f5f1e8"
              stroke="#458ea9"
              strokeWidth="1"
            />
          )}

          {/* Private Plunge Pool OR Sundeck Zone */}
          {hasPlungePool ? (
            <g>
              <rect
                x="244"
                y="24"
                width="52"
                height="152"
                rx="3"
                fill="#c7e8f3"
                stroke="#082f42"
                strokeWidth="1.4"
              />
              <rect
                x="251"
                y="34"
                width="38"
                height="96"
                rx="4"
                fill="#458ea9"
                fillOpacity="0.82"
              />
              <path
                d="M256 54C264 49 276 59 284 54M256 76C264 71 276 81 284 76M256 98C264 93 276 103 284 98"
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeOpacity="0.7"
              />
            </g>
          ) : (
            <g>
              <rect
                x="244"
                y="24"
                width="52"
                height="152"
                rx="3"
                fill="#dce8d5"
                stroke="#458ea9"
                strokeWidth="1.4"
                strokeDasharray="4 3"
              />
              <line x1="252" y1="36" x2="288" y2="36" stroke="#6c8b74" strokeWidth="2" />
              <line x1="252" y1="48" x2="288" y2="48" stroke="#6c8b74" strokeWidth="2" />
              <line x1="252" y1="60" x2="288" y2="60" stroke="#6c8b74" strokeWidth="2" />
            </g>
          )}
        </svg>
      </div>

      {/* Subtle blueprint watermark */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#082f42]/30 via-transparent to-transparent" />
    </div>
  );
};

export const AmenityIcon: React.FC<{ iconKey: AmenityItem['iconKey'] }> = ({ iconKey }) => {
  const props = { className: 'h-7 w-7 text-[#458ea9]', strokeWidth: 1.65 };

  switch (iconKey) {
    case 'yoga':
      return <Sparkles {...props} />;
    case 'spa':
      return <Droplets {...props} />;
    case 'gym':
      return <Dumbbell {...props} />;
    case 'cafe':
      return <Coffee {...props} />;
    case 'garden':
      return <Sprout {...props} />;
    case 'jogging':
      return <Footprints {...props} />;
    case 'pilates':
      return <Activity {...props} />;
    case 'pool':
      return <Waves {...props} />;
    case 'zumba':
      return <Music {...props} />;
    case 'theatre':
      return <Film {...props} />;
    case 'flexispace':
      return <LayoutGrid {...props} />;
    case 'library':
      return <BookOpen {...props} />;
    case 'badminton':
      return <Feather {...props} />;
    case 'squash':
      return <Target {...props} />;
    case 'pickleball':
      return <CircleDot {...props} />;
    case 'kids':
      return <Smile {...props} />;
    case 'pet':
      return <PawPrint {...props} />;
    case 'creche':
      return <Baby {...props} />;
    default:
      return <Sparkles {...props} />;
  }
};
