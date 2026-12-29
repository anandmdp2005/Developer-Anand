import {ArrowRight, Check} from 'lucide-react';
import {PRICING_PACKAGES} from '../data/portfolioData';
import {buildWhatsAppUrl} from '../utils/whatsapp';

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative bg-[#070A12] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="max-w-2xl mx-auto text-center mb-14 reveal-item">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] text-white text-balance">
            Simple &amp; Transparent Pricing
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#A7AAB4]">
            Choose the perfect website package for your business.
          </p>
        </div>

        {/* 4 Exact Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-stretch">
          {PRICING_PACKAGES.map((pkg, idx) => {
            const isPopular = Boolean(pkg.popular);
            const whatsappUrl = buildWhatsAppUrl(pkg.whatsappMessage);

            return (
              <div
                key={pkg.id}
                style={{transitionDelay: `${idx * 55}ms`}}
                className={`reveal-item relative flex flex-col rounded-2xl p-7 transition-all duration-200 hover:-translate-y-1 ${
                  isPopular
                    ? 'bg-gradient-to-b from-[#101A33] to-[#0B1020] border border-[#1769FF] shadow-[0_22px_50px_-20px_rgba(23,105,255,0.45)]'
                    : 'bg-[#0B0F1A] border border-white/[0.09] hover:border-[#1769FF]/50'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="inline-block rounded-md bg-[#1769FF] px-3.5 py-1 text-[11px] font-bold tracking-[0.1em] text-white whitespace-nowrap shadow-md">
                      MOST POPULAR
                    </span>
                  </div>
                )}

                <div className="pb-6 border-b border-white/[0.08]">
                  <p className="text-xs font-semibold tracking-[0.1em] text-[#338BFF]">
                    {pkg.code}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-white tracking-tight">
                    {pkg.name}
                  </h3>
                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-bold text-white tabular-nums tracking-tight">
                      {pkg.price}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-[#A7AAB4] leading-relaxed">
                    {pkg.description}
                  </p>
                </div>

                {/* Features List */}
                <ul className="mt-6 flex-1 space-y-3 text-sm text-[#D6DAE4]">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#338BFF] mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Direct WhatsApp CTA */}
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF] ${
                    isPopular
                      ? 'bg-[#1769FF] hover:bg-[#338BFF] text-white btn-electric-glow'
                      : 'border border-white/15 bg-[#101522] text-white hover:bg-[#1769FF] hover:border-[#1769FF]'
                  }`}
                >
                  <span>{pkg.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-xs sm:text-sm text-[#A7AAB4]">
          Every package button opens WhatsApp directly with your chosen package pre-filled so we can
          discuss requirements right away.
        </p>
      </div>
    </section>
  );
}
