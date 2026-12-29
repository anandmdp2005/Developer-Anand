import {useState} from 'react';
import {ArrowRight, Code2, MapPin, UserCheck} from 'lucide-react';
import {BUSINESS_INFO} from '../data/portfolioData';
import {buildWhatsAppUrl} from '../utils/whatsapp';
import {InstagramIcon, WhatsAppIcon} from './Icons';

export default function About() {
  const [imageError, setImageError] = useState(false);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello Anand, I read your About section on Developer Anand and would like to connect regarding a website.',
  );

  return (
    <section
      id="about"
      className="relative bg-[#070A12] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left Column: Editorial Workspace Photograph */}
          <div className="lg:col-span-6 reveal-item">
            <div className="relative">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-[28px] bg-[#1769FF]/10 blur-2xl"
              />
              <div className="relative overflow-hidden rounded-[22px] border border-white/[0.1] bg-[#0B0F1A]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {!imageError ? (
                    <img
                      src={BUSINESS_INFO.aboutImage}
                      alt="Developer Anand modern dark web development workspace in Patna"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#101522] to-[#050609] p-8 text-center">
                      <Code2 className="h-10 w-10 text-[#338BFF] mb-3" aria-hidden="true" />
                      <p className="font-display text-lg font-semibold text-white">
                        {BUSINESS_INFO.brandTitle}
                      </p>
                      <p className="text-sm text-[#A7AAB4] mt-1">{BUSINESS_INFO.locationFull}</p>
                    </div>
                  )}
                </div>

                {/* Clean bottom info strip inside frame */}
                <div className="grid grid-cols-3 divide-x divide-white/[0.08] border-t border-white/[0.08] bg-[#0B0F1A] px-2 py-4 text-center">
                  <div className="px-2">
                    <p className="text-[11px] text-[#A7AAB4]">Name</p>
                    <p className="mt-1 font-display text-xs sm:text-sm font-semibold text-white truncate">
                      {BUSINESS_INFO.ownerName}
                    </p>
                  </div>
                  <div className="px-2">
                    <p className="text-[11px] text-[#A7AAB4]">Position</p>
                    <p className="mt-1 font-display text-xs sm:text-sm font-semibold text-white truncate">
                      Website Developer
                    </p>
                  </div>
                  <div className="px-2">
                    <p className="text-[11px] text-[#A7AAB4]">Location</p>
                    <p className="mt-1 font-display text-xs sm:text-sm font-semibold text-white truncate">
                      Patna, Bihar
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio Copy & Direct Actions */}
          <div className="lg:col-span-6 space-y-6 reveal-item">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] text-white">
                About Me
              </h2>
              <p className="mt-2.5 font-display text-lg sm:text-xl font-medium text-[#338BFF]">
                Building Digital Experiences That Matter.
              </p>
            </div>

            <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[#A7AAB4] max-w-xl">
              <p>
                Hello! I&apos;m <strong className="font-semibold text-white">Anand Raghavan</strong>,
                the person behind <strong className="font-semibold text-white">Developer Anand</strong>.
              </p>
              <p>
                I&apos;m a passionate website developer based in Shastri Nagar, Patna, Bihar. I
                specialize in creating modern, professional and responsive websites for businesses,
                entrepreneurs and individuals.
              </p>
              <p>
                My mission is to help businesses establish a strong online presence through
                beautiful website designs, excellent user experience and affordable website
                development solutions.
              </p>
            </div>

            {/* Clean inline identity metadata */}
            <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-[#A7AAB4]">
              <span className="inline-flex items-center gap-2 text-white">
                <UserCheck className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                <span>{BUSINESS_INFO.ownerName}</span>
              </span>
              <span className="text-white/20" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                <span>{BUSINESS_INFO.locationShort}</span>
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row sm:items-center gap-3.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#1769FF] hover:bg-[#338BFF] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-150 btn-electric-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
              >
                <WhatsAppIcon className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/15 bg-[#101522] hover:border-[#338BFF]/60 px-6 py-3 text-sm font-semibold text-white whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
              >
                <InstagramIcon className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                <span>Instagram Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
