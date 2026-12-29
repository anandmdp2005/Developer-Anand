import {buildWhatsAppUrl, DEFAULT_HIRE_MESSAGE} from '../utils/whatsapp';
import {WhatsAppIcon} from './Icons';

export default function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(DEFAULT_HIRE_MESSAGE);

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Anand Raghavan on WhatsApp"
      title="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-[#1769FF] hover:bg-[#338BFF] text-white h-13 w-13 sm:h-13 sm:w-auto sm:px-5 justify-center shadow-[0_12px_30px_-6px_rgba(23,105,255,0.65)] transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050609]"
    >
      <WhatsAppIcon className="h-5 w-5 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-semibold whitespace-nowrap">
        WhatsApp
      </span>
    </a>
  );
}
