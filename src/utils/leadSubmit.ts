import { SITE_CONTENT } from '../data/aviveData';

export interface LeadPayload {
  name: string;
  email: string;
  phone: string;
  context: string;
  honeypot?: string;
}

export interface LeadSubmitResult {
  ok: boolean;
  deliveredVia: 'api' | 'fallback';
  mailtoUrl: string;
  whatsappUrl: string;
}

const sanitize = (value: string, maxLen = 140): string =>
  value.replace(/[<>]/g, '').trim().slice(0, maxLen);

export const buildWhatsAppUrl = (message: string): string => {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONTENT.contact.phoneRaw}?text=${encoded}`;
};

export const buildMailtoUrl = (payload: {
  name: string;
  email: string;
  phone: string;
  context: string;
}): string => {
  const subject = encodeURIComponent(
    `Gera's Avive Towers Enquiry — ${payload.context}`
  );
  const body = encodeURIComponent(
    `Name: ${payload.name}\nEmail: ${payload.email}\nPhone: +91 ${payload.phone}\nInterest: ${payload.context}\nSource: ${window.location.href}`
  );
  return `mailto:${SITE_CONTENT.contact.email}?subject=${subject}&body=${body}`;
};

export async function submitLeadToEmail(
  raw: LeadPayload
): Promise<LeadSubmitResult> {
  // Silent anti-spam honeypot check
  if (raw.honeypot && raw.honeypot.trim().length > 0) {
    return {
      ok: true,
      deliveredVia: 'api',
      mailtoUrl: '#',
      whatsappUrl: buildWhatsAppUrl('Hi, I am interested in Gera’s Avive Towers, East Kharadi.'),
    };
  }

  const name = sanitize(raw.name, 80);
  const email = sanitize(raw.email, 120);
  const phone = raw.phone.replace(/\D/g, '').slice(0, 10);
  const context = sanitize(raw.context, 140);

  if (!name || phone.length !== 10 || !email.includes('@')) {
    throw new Error('Please enter a valid name, email, and 10-digit mobile number.');
  }

  const mailtoUrl = buildMailtoUrl({ name, email, phone, context });
  const whatsappUrl = buildWhatsAppUrl(
    `Hi, I am ${name} (+91 ${phone}). I am interested in ${context} at Gera's Avive Towers, East Kharadi.`
  );

  try {
    const res = await fetch(
      `https://formsubmit.co/ajax/${SITE_CONTENT.contact.email}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          phone: `+91 ${phone}`,
          enquiry_context: context,
          project: "Gera's Avive Towers, East Kharadi",
          source_url: window.location.href,
          _subject: `New Lead: ${name} (+91 ${phone}) — ${context}`,
          _template: 'table',
          _captcha: 'false',
        }),
      }
    );

    if (res.ok) {
      return { ok: true, deliveredVia: 'api', mailtoUrl, whatsappUrl };
    }
  } catch {
    // Network or sandbox block: fall through to fallback state so no lead is lost
  }

  return { ok: true, deliveredVia: 'fallback', mailtoUrl, whatsappUrl };
}
