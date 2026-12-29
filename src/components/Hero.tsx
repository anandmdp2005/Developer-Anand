import {useState} from 'react';
import {ArrowDownRight, ArrowRight, Code2, Mail, MapPin, Phone} from 'lucide-react';
import {BUSINESS_INFO} from '../data/portfolioData';
import {buildWhatsAppUrl, DEFAULT_HIRE_MESSAGE} from '../utils/whatsapp';
import {FacebookIcon, GitHubIcon, InstagramIcon} from './Icons';

export default function Hero() {
  const [portraitError, setPortraitError] = useState(false);

  const hireUrl = buildWhatsAppUrl(DEFAULT_HIRE_MESSAGE);
  const githubRequestUrl = buildWhatsAppUrl(
    'Hello Anand, I visited your portfolio website. Could you please share your GitHub profile link?',
  );
  const facebookRequestUrl = buildWhatsAppUrl(
    'Hello Anand, I visited your portfolio website. Could you please share your Facebook profile link?',
  );

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-[#050609] hero-ambient-glow border-b border-white/[0.06]"
    >
      {/* Subtle architectural dot/grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 75% 70% at 62% 45%, black 15%, transparent 80%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Headline, Description & Primary CTAs */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center rounded-md border border-[#1769FF]/60 bg-[#1769FF]/10 px-3.5 py-1.5">
              <span className="text-[11px] sm:text-xs font-semibold tracking-[0.12em] text-[#338BFF]">
                AVAILABLE FOR NEW PROJECTS
              </span>
            </div>

            <div className="space-y-2.5">
              <h1 className="font-display text-[clamp(2.45rem,5.2vw,4.35rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white text-balance">
                DEVELOPER <span className="text-[#338BFF]">ANAND</span>
              </h1>
              <p className="font-display text-sm sm:text-base font-medium tracking-[0.02em] text-[#D6DAE4]">
                Powered by :-{' '}
                <span className="font-semibold text-[#338BFF]">
                  Anand Production House Limited
                </span>
              </p>
            </div>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#A7AAB4]">
              I&apos;m Anand Raghavan, a professional website developer creating modern,
              high-performance websites that help businesses build their digital identity and grow
              online.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
              <a
                href={hireUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1769FF] hover:bg-[#338BFF] px-7 py-3.5 text-sm sm:text-base font-semibold text-white whitespace-nowrap transition-all duration-150 btn-electric-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050609]"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#101522]/75 hover:border-[#338BFF]/60 hover:bg-[#101522] px-7 py-3.5 text-sm sm:text-base font-semibold text-white whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
              >
                <span>View My Projects</span>
                <ArrowDownRight className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
              </a>
            </div>

            {/* Clean inline contact metadata */}
            <div className="pt-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-[#A7AAB4] border-t border-white/[0.07]">
              <a
                href={`tel:${BUSINESS_INFO.whatsappDigits}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneDisplay}</span>
              </a>
              <span className="hidden sm:inline text-white/20" aria-hidden="true">
                ·
              </span>
              <a
                href={`mailto:${BUSINESS_INFO.email}`}
                className="inline-flex items-center gap-2 hover:text-white transition-colors"
              >
                <Mail className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
              <span className="hidden sm:inline text-white/20" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                <span>{BUSINESS_INFO.locationShort}</span>
              </span>
            </div>
          </div>

          {/* Right Column: Developer Portrait + Blue Identity Badge + Social Rail */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
            <div className="relative flex items-center gap-4 sm:gap-5 w-full max-w-[440px]">
              {/* Portrait Frame */}
              <div className="relative flex-1">
                {/* Ambient back glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-4 rounded-[32px] bg-[#1769FF]/15 blur-2xl"
                />

                <div className="relative overflow-hidden rounded-[26px] bg-[#0B0F1A] portrait-blue-halo">
                  <div className="relative aspect-[3/4] w-full overflow-hidden">
                    {!portraitError ? (
                      <img
                        src={BUSINESS_INFO.heroPortrait}
                        alt="Anand Raghavan – Professional Website Developer in Patna"
                        referrerPolicy="no-referrer"
                        onError={() => setPortraitError(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#101522] via-[#0B0F1A] to-[#050609] p-8 text-center">
                        <Code2 className="h-12 w-12 text-[#338BFF] mb-4" aria-hidden="true" />
                        <p className="font-display text-2xl font-bold text-white">
                          {BUSINESS_INFO.ownerName}
                        </p>
                        <p className="text-sm text-[#A7AAB4] mt-1">{BUSINESS_INFO.profession}</p>
                      </div>
                    )}

                    {/* Subtle bottom vignette so portrait melts gracefully into badge */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#050609]/85 via-[#050609]/25 to-transparent"
                    />
                  </div>

                  {/* Blue Identity Badge below portrait */}
                  <div className="bg-gradient-to-r from-[#1769FF] to-[#1255D6] px-5 py-4 sm:px-6">
                    <p className="font-display text-base sm:text-lg font-bold tracking-[0.04em] text-white">
                      ANAND RAGHAVAN
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-white/90">
                      Professional Website Developer
                    </p>
                    <div className="mt-2.5 pt-2.5 border-t border-white/20 flex items-center justify-between gap-3">
                      <span className="text-xs text-white/95 font-medium tabular-nums">
                        Contact: {BUSINESS_INFO.phoneDisplay}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right-side Social Media Icons Rail */}
              <div className="flex flex-col gap-3 shrink-0" aria-label="Social media links">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Developer Anand on Instagram"
                  title="Instagram (@life_original___)"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#101522]/90 text-[#A7AAB4] hover:text-white hover:border-[#338BFF] hover:bg-[#1769FF] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
                >
                  <InstagramIcon className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href={githubRequestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Request Anand Raghavan's GitHub profile on WhatsApp"
                  title="GitHub (Request link via WhatsApp)"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#101522]/90 text-[#A7AAB4] hover:text-white hover:border-[#338BFF] hover:bg-[#1769FF] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
                >
                  <GitHubIcon className="h-5 w-5" aria-hidden="true" />
                </a>

                <a
                  href={facebookRequestUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Request Anand Raghavan's Facebook profile on WhatsApp"
                  title="Facebook (Request link via WhatsApp)"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/12 bg-[#101522]/90 text-[#A7AAB4] hover:text-white hover:border-[#338BFF] hover:bg-[#1769FF] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
                >
                  <FacebookIcon className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
