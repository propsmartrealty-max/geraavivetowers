import React from 'react';
import { Sparkles, TrendingUp, ShieldCheck, ArrowUpRight, MapPin } from 'lucide-react';
import { SITE_CONTENT } from '../data/aviveData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const AviveKharadiGuide: React.FC<{ onEnquire: (title: string) => void }> = ({
  onEnquire,
}) => {
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const plan = SITE_CONTENT.aviveContentPlan;

  const icons = [Sparkles, TrendingUp, ShieldCheck];

  return (
    <section
      id="avive-east-kharadi-guide"
      ref={ref}
      className={`reveal-section bg-white py-20 lg:py-24 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#458ea9] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            {plan.kicker}
          </div>
          <h2 className="font-serif-display mt-2 text-3xl font-semibold text-[#082f42] sm:text-5xl">
            {plan.heading}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#082f42]/80 sm:text-base">
            {plan.intro}
          </p>
        </div>

        {/* 3-Pillar Editorial Guide */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {plan.pillars.map((pillar, idx) => {
            const Icon = icons[idx] ?? Sparkles;
            return (
              <article
                key={pillar.title}
                className="rounded-3xl border border-[#458ea9]/20 bg-[#f7f9f4] p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#458ea9]/50 hover:shadow-lg"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#082f42] text-[#7ac4dc]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-serif-display mt-5 text-2xl font-semibold text-[#082f42]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#082f42]/75">
                  {pillar.description}
                </p>
              </article>
            );
          })}
        </div>

        {/* Buyer Comparison Matrix */}
        <div className="mt-14 overflow-hidden rounded-3xl border border-[#458ea9]/25 bg-[#f7f9f4] shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-[#458ea9]/15 bg-[#082f42] px-6 py-5 text-white sm:flex-row sm:items-center">
            <div>
              <h3 className="font-serif-display text-2xl font-semibold">
                Gera&apos;s Avive Towers East Kharadi — Residence Comparison Guide
              </h3>
              <p className="mt-0.5 text-xs text-white/70">
                Compare Sundeck &amp; Private Plunge Pool configurations by carpet area &amp; buyer profile
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEnquire('Request Complete Avive Towers Cost Sheet')}
              className="btn-shimmer inline-flex items-center gap-2 rounded-full bg-[#458ea9] px-5 py-2.5 text-xs font-semibold tracking-wider text-white uppercase transition hover:bg-[#5da9c4]"
            >
              Get Cost Sheet
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead>
                <tr className="bg-[#dceef6] text-xs font-bold tracking-wider text-[#082f42] uppercase">
                  <th className="px-6 py-4">Configuration</th>
                  <th className="px-6 py-4">Carpet Area</th>
                  <th className="px-6 py-4">Signature Outdoor Feature</th>
                  <th className="px-6 py-4">Ideal For</th>
                  <th className="px-6 py-4 text-right">Pricing / Cost Sheet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#458ea9]/15 bg-white">
                {plan.comparisonRows.map((row) => (
                  <tr key={row.typology} className="transition hover:bg-[#f7f9f4]">
                    <td className="px-6 py-4 font-semibold text-[#082f42]">{row.typology}</td>
                    <td className="px-6 py-4 font-mono text-xs font-semibold text-[#458ea9]">
                      {row.area}
                    </td>
                    <td className="px-6 py-4 text-[#082f42]/80">{row.outdoor}</td>
                    <td className="px-6 py-4 text-[#082f42]/80">{row.idealFor}</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => onEnquire(`${row.typology} (${row.area}) — Cost Sheet`)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#458ea9] px-3.5 py-1.5 text-xs font-semibold text-[#458ea9] transition hover:bg-[#458ea9] hover:text-white"
                      >
                        {row.priceBand}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* East Kharadi Social & Transit Infrastructure */}
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {plan.socialInfra.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-[#458ea9]/20 bg-[#f7f9f4] p-5"
            >
              <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#458ea9] uppercase">
                <MapPin className="h-3.5 w-3.5" />
                {group.category}
              </div>
              <ul className="mt-3 space-y-1.5 text-sm text-[#082f42]/85">
                {group.places.map((place) => (
                  <li key={place} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#458ea9]" />
                    <span>{place}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
