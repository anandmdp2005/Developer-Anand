import {
  IndianRupee,
  MessageCircle,
  MessageSquare,
  Palette,
  Smartphone,
  Sparkles,
  TrendingUp,
  Zap,
} from 'lucide-react';
import {WHY_CHOOSE_ITEMS} from '../data/portfolioData';

const WHY_ICON_MAP = {
  Palette,
  IndianRupee,
  Smartphone,
  Sparkles,
  Zap,
  MessageSquare,
  MessageCircle,
  TrendingUp,
} as const;

export default function WhyChoose() {
  return (
    <section className="relative bg-[#050609] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] section-subtle-glow">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl mb-12 sm:mb-14 reveal-item">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] text-white">
            Why Work With Me?
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#A7AAB4]">
            Direct collaboration, clean engineering, and pricing built for real businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = WHY_ICON_MAP[item.iconName];
            return (
              <div
                key={item.id}
                style={{transitionDelay: `${(idx % 4) * 45}ms`}}
                className="reveal-item group rounded-2xl border border-white/[0.08] bg-[#0B0F1A]/90 p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#1769FF]/50 hover:bg-[#101522]"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#1769FF]/12 text-[#338BFF] border border-[#1769FF]/25 transition-colors duration-200 group-hover:bg-[#1769FF] group-hover:text-white group-hover:border-[#1769FF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-display text-base font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A7AAB4]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
