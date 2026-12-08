import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  PhoneCall,
  Sparkles,
  MessageCircle,
  Loader2,
  Mail,
} from 'lucide-react';
import { RERA_NUMBER, SITE_CONTENT } from '../data/aviveData';
import {
  submitLeadToEmail,
  buildWhatsAppUrl,
  LeadSubmitResult,
} from '../utils/leadSubmit';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  contextTitle?: string;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  onClose,
  contextTitle = 'Enquire Form',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<LeadSubmitResult | null>(null);

  useEffect(() => {
    if (isOpen) {
      setResult(null);
      setError(null);
      setSubmitting(false);
    }
  }, [isOpen, contextTitle]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);

    try {
      const res = await submitLeadToEmail({
        name,
        email,
        phone,
        context: contextTitle,
        honeypot,
      });
      setResult(res);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit enquiry. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const quickWhatsApp = buildWhatsAppUrl(
    `Hi, I am interested in ${contextTitle} at Gera's Avive Towers, East Kharadi.`
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041822]/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div
        className="relative w-full max-w-md overflow-hidden rounded-2xl border border-[#458ea9]/30 bg-white shadow-2xl animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#082f42] px-6 py-5 text-white">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry modal"
            className="absolute top-4 right-4 rounded-full p-1.5 text-white/70 transition hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-[#7ac4dc] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            Gera&apos;s Avive Towers · East Kharadi
          </div>
          <h3 id="enquiry-modal-title" className="font-serif-display mt-1 text-2xl font-semibold">
            {contextTitle}
          </h3>
          <p className="mt-1 text-xs text-white/75">
            3, 3.5 &amp; 4.5 BHK Private Plunge Pool &amp; Sundeck Residences
          </p>
        </div>

        <div className="p-6">
          {result ? (
            <div className="py-4 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#458ea9]" />
              <h4 className="font-serif-display mt-3 text-2xl font-semibold text-[#082f42]">
                Thank You, {name}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#082f42]/75">
                {result.deliveredVia === 'api'
                  ? `Your enquiry has been sent to ${SITE_CONTENT.contact.email}. Our specialist will connect with you shortly.`
                  : `Your enquiry is ready. You can connect immediately via WhatsApp or Email below.`}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <a
                  href={result.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1f8a5b] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#176e48]"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Now
                </a>
                <a
                  href={SITE_CONTENT.contact.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#458ea9] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#082f42]"
                >
                  <PhoneCall className="h-4 w-4" />
                  Call Now
                </a>
              </div>

              {result.deliveredVia === 'fallback' && (
                <a
                  href={result.mailtoUrl}
                  className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#458ea9] underline"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Send via Email App ({SITE_CONTENT.contact.email})
                </a>
              )}

              <button
                type="button"
                onClick={onClose}
                className="mt-5 w-full rounded-full bg-[#082f42] py-3 text-sm font-semibold text-white transition hover:bg-[#458ea9]"
              >
                Back to Avive Towers
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Anti-bot honeypot */}
              <input
                type="text"
                name="_gotcha"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                className="hidden"
                aria-hidden="true"
              />

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#082f42]/75 uppercase">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-[#458ea9]/35 bg-[#f7f9f4] px-4 py-3 text-sm text-[#082f42] outline-none transition focus:border-[#458ea9] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#082f42]/75 uppercase">
                  Your Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  className="w-full rounded-xl border border-[#458ea9]/35 bg-[#f7f9f4] px-4 py-3 text-sm text-[#082f42] outline-none transition focus:border-[#458ea9] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold tracking-wider text-[#082f42]/75 uppercase">
                  Mobile Number
                </label>
                <div className="flex items-center overflow-hidden rounded-xl border border-[#458ea9]/35 bg-[#f7f9f4] focus-within:border-[#458ea9] focus-within:bg-white">
                  <span className="border-r border-[#458ea9]/25 px-3.5 py-3 text-sm font-semibold text-[#082f42]">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter your 10-digit number"
                    className="w-full bg-transparent px-3.5 py-3 text-sm text-[#082f42] outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#458ea9] py-3.5 text-sm font-semibold tracking-wide text-white shadow-lg shadow-[#458ea9]/25 transition hover:bg-[#082f42] disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending Enquiry...
                  </>
                ) : (
                  <>
                    <PhoneCall className="h-4 w-4" />
                    Submit Enquiry
                  </>
                )}
              </button>

              {/* Direct Call & WhatsApp Bar */}
              <div className="grid grid-cols-2 gap-2.5 border-t border-[#458ea9]/15 pt-3">
                <a
                  href={SITE_CONTENT.contact.telHref}
                  aria-label="Call Us"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#082f42]/20 bg-[#f7f9f4] py-2 text-xs font-semibold text-[#082f42] transition hover:bg-[#082f42] hover:text-white"
                >
                  <PhoneCall className="h-3.5 w-3.5 text-[#458ea9]" />
                  Call Now
                </a>
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#1f8a5b]/30 bg-[#eef9f3] py-2 text-xs font-semibold text-[#176e48] transition hover:bg-[#1f8a5b] hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              </div>

              <p className="text-center text-[11px] text-[#082f42]/55">
                MahaRERA Registration No.: {RERA_NUMBER}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
