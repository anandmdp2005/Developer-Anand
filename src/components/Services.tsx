import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Gauge,
  LayoutTemplate,
  RefreshCw,
  Scissors,
  ShoppingBag,
  Smartphone,
  UserSquare2,
  Wrench,
} from 'lucide-react';
import {SERVICES, type ServiceItem} from '../data/portfolioData';
import {buildWhatsAppUrl} from '../utils/whatsapp';

const SERVICE_ICON_MAP = {
  Building2,
  UserSquare2,
  ShoppingBag,
  LayoutTemplate,
  Scissors,
  Smartphone,
  RefreshCw,
  Briefcase,
  Wrench,
  Gauge,
} as const;

export default function Services() {
  const handleServiceMessage = (service: ServiceItem) =>
    buildWhatsAppUrl(
      `Hello Anand, I am interested in your "${service.title}" service. Please share details and timeline.`,
    );

  return (
    <section
      id="services"
      className="relative bg-[#050609] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] section-subtle-glow"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading */}
        <div className="max-w-2xl mb-12 sm:mb-14 reveal-item">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] text-white text-balance">
            Professional Services
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#A7AAB4]">
            Creative Digital Solutions for Your Business.
          </p>
        </div>

        {/* 10 Service Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICON_MAP[service.iconName];
            return (
              <a
                key={service.id}
                href={handleServiceMessage(service)}
                target="_blank"
                rel="noopener noreferrer"
                style={{transitionDelay: `${(idx % 5) * 45}ms`}}
                className="reveal-item group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0F1A]/90 p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#1769FF]/60 hover:bg-[#101522] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1769FF]/12 text-[#338BFF] border border-[#1769FF]/25 transition-colors duration-200 group-hover:bg-[#1769FF] group-hover:text-white group-hover:border-[#1769FF]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-medium text-[#A7AAB4]/70 tabular-nums">
                      {service.index}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-semibold text-white leading-snug group-hover:text-[#338BFF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A7AAB4]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-medium text-[#A7AAB4] group-hover:text-white transition-colors">
                  <span>Inquire on WhatsApp</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#338BFF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
