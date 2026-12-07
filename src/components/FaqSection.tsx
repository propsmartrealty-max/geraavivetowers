import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { SITE_CONTENT } from '../data/aviveData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const { ref, isVisible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id="faq"
      ref={ref}
      className={`reveal-section bg-[#f7f9f4] py-20 lg:py-24 ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.26em] text-[#458ea9] uppercase">
            <HelpCircle className="h-4 w-4" />
            Frequently Asked Questions
          </div>
          <h2 className="font-serif-display mt-2 text-4xl font-semibold text-[#082f42] sm:text-5xl">
            Gera&apos;s Avive Towers · East Kharadi
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {SITE_CONTENT.faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.q}
                className="overflow-hidden rounded-2xl border border-[#458ea9]/25 bg-white shadow-sm transition hover:border-[#458ea9]/55"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-serif-display text-xl font-semibold text-[#082f42] sm:text-2xl">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#458ea9] transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#458ea9]/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#082f42]/80">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
