import {BUSINESS_INFO} from '../data/portfolioData';

/**
 * Generates a properly URL-encoded WhatsApp deep link for Anand Raghavan.
 */
export function buildWhatsAppUrl(message?: string): string {
  const base = `https://wa.me/${BUSINESS_INFO.whatsappDigits}`;
  if (!message || !message.trim()) {
    return base;
  }
  return `${base}?text=${encodeURIComponent(message.trim())}`;
}

export const DEFAULT_HIRE_MESSAGE =
  'Hello Anand, I visited the Developer Anand portfolio and would like to discuss a new website project.';

export function buildContactWhatsAppMessage(payload: {
  fullName: string;
  email: string;
  phone: string;
  service: string;
  details: string;
}): string {
  return [
    'Hello Anand, I would like to start a website project.',
    '',
    `Name: ${payload.fullName}`,
    `Email: ${payload.email}`,
    `Phone: ${payload.phone}`,
    `Service Required: ${payload.service}`,
    `Project Details: ${payload.details}`,
  ].join('\n');
}

/**
 * Safely opens an external link using a temporary anchor element
 * to avoid popup blockers and keep iframe environments reliable.
 */
export function openExternalLink(url: string): void {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}
