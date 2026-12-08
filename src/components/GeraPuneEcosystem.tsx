import React, { useState } from 'react';
import { Building2, Sparkles, MapPin, ArrowUpRight, CheckCircle2, Compass } from 'lucide-react';
import { SITE_CONTENT } from '../data/aviveData';
import { useScrollReveal } from '../hooks/useScrollReveal';

type EcosystemPillar =
  | 'All'
  | 'WellnessCentric™'
  | 'ChildCentric®'
  | 'Luxury'
  | 'Commercial & IT';

const PILLARS: EcosystemPillar[] = [
  'All',
  'WellnessCentric™',
  'ChildCentric®',
  'Luxury',
  'Commercial & IT',
];

export const GeraPuneEcosystem: React.FC<{ onEnquire: (title: string) => void }> = ({
  onEnquire,
}) => {
  const [activePillar, setActivePillar] = useState<EcosystemPillar>('All');
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  const projects =
    activePillar === 'All'
      ? SITE_CONTENT.puneEcosystem.projects
      : SITE_CONTENT.puneEcosystem.projects.filter((p) => p.pillar === activePillar);

  return (
    <section
      id="gera-pune-ecosystem"
      ref={ref}
      className={`reveal-section bg-[#082f42] py-20 text-white lg:py-24 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#7ac4dc] uppercase">
              <Building2 className="h-4 w-4" />
              {SITE_CONTENT.puneEcosystem.kicker}
            </div>
            <h2 className="font-serif-display mt-2 text-4xl font-semibold text-white sm:text-5xl">
              {SITE_CONTENT.puneEcosystem.heading}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75 sm:text-base">
              {SITE_CONTENT.puneEcosystem.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PILLARS.map((pillar) => (
              <button
                key={pillar}
                type="button"
                onClick={() => setActivePillar(pillar)}
                className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wider uppercase transition ${
                  activePillar === pillar
                    ? 'bg-[#7ac4dc] text-[#041822] shadow-lg'
                    : 'border border-white/15 bg-[#0a3245] text-white/80 hover:border-[#7ac4dc]/50 hover:text-white'
                }`}
              >
                {pillar}
              </button>
            ))}
          </div>
        </div>

        {/* Pune Micro-Market Corridors Bar */}
        <div className="mt-8 flex flex-wrap items-center gap-2 rounded-2xl border border-white/10 bg-[#041822]/55 px-4 py-3 text-xs">
          <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider text-[#7ac4dc] uppercase">
            <Compass className="h-3.5 w-3.5" />
            Pune Micro-Markets:
          </span>
          {SITE_CONTENT.puneEcosystem.corridors.map((corridor) => (
            <span
              key={corridor}
              className="rounded-full border border-white/10 bg-[#0a3245] px-3 py-1 text-[11px] text-white/85"
            >
              {corridor}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              style={{ transitionDelay: `${Math.min(idx, 5) * 60}ms` }}
              className={`group flex flex-col justify-between rounded-3xl border p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                project.isCurrent
                  ? 'border-[#7ac4dc] bg-gradient-to-br from-[#0e435c] to-[#082f42] shadow-xl'
                  : 'border-white/15 bg-[#0a3245] hover:border-[#7ac4dc]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#041822]/75 px-3 py-1 text-[10px] font-semibold tracking-wider text-[#7ac4dc] uppercase">
                    <Sparkles className="h-3 w-3" />
                    {project.pillar}
                  </span>
                  {project.isCurrent && (
                    <span className="rounded-full bg-[#7ac4dc] px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-[#041822] uppercase">
                      Flagship Launch
                    </span>
                  )}
                </div>

                <h3 className="font-serif-display mt-4 text-2xl font-semibold text-white">
                  {project.name}
                </h3>

                <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[#a5d8ea]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{project.location}</span>
                </div>

                <div className="mt-2 font-mono text-[11px] font-semibold text-white/65">
                  {project.scale}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-white/80">
                  {project.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {project.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-center gap-2 text-xs text-white/85"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#7ac4dc]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  onEnquire(`Gera Pune Portfolio — ${project.name}`)
                }
                className="btn-shimmer mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#7ac4dc]/40 bg-[#041822]/60 py-2.5 text-xs font-semibold tracking-wider text-[#7ac4dc] uppercase transition hover:bg-[#7ac4dc] hover:text-[#041822]"
              >
                Explore {project.name.replace('Gera’s ', '')}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
