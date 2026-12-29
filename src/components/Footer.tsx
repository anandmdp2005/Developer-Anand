import type {MouseEvent} from 'react';
import {BUSINESS_INFO} from '../data/portfolioData';
import {buildWhatsAppUrl} from '../utils/whatsapp';
import {FacebookIcon, GitHubIcon, InstagramIcon} from './Icons';

const FOOTER_LINKS = [
  {label: 'Home', href: '#home'},
  {label: 'Services', href: '#services'},
  {label: 'About', href: '#about'},
  {label: 'Projects', href: '#projects'},
  {label: 'Gallery', href: '#gallery'},
  {label: 'Pricing', href: '#pricing'},
  {label: 'Contact', href: '#contact'},
] as const;

interface FooterProps {
  onOpenGallery: () => void;
  onNavigateHome: (sectionHref?: string) => void;
}

export default function Footer({onOpenGallery, onNavigateHome}: FooterProps) {
  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    if (href === '#gallery') {
      onOpenGallery();
      return;
    }
    onNavigateHome(href);
  };

  const githubRequestUrl = buildWhatsAppUrl(
    'Hello Anand, could you please share your GitHub profile link?',
  );
  const facebookRequestUrl = buildWhatsAppUrl(
    'Hello Anand, could you please share your Facebook profile link?',
  );

  return (
    <footer className="bg-[#050609] pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-3">
            <a
              href="#home"
              onClick={(e) => handleLinkClick(e, '#home')}
              className="font-display text-xl font-bold tracking-[0.04em] text-white inline-block"
            >
              {BUSINESS_INFO.brandName}
            </a>
            <p className="text-sm text-[#A7AAB4] max-w-sm leading-relaxed">
              Creating Modern Websites. Building Digital Success.
            </p>
            <div className="pt-3 flex items-center gap-3">
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                title="Instagram (@life_original___)"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0B0F1A] text-[#A7AAB4] hover:text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-all duration-150"
              >
                <InstagramIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={githubRequestUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Request GitHub profile on WhatsApp"
                title="GitHub (Request link via WhatsApp)"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0B0F1A] text-[#A7AAB4] hover:text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-all duration-150"
              >
                <GitHubIcon className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={facebookRequestUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Request Facebook profile on WhatsApp"
                title="Facebook (Request link via WhatsApp)"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0B0F1A] text-[#A7AAB4] hover:text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-all duration-150"
              >
                <FacebookIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2.5 text-sm text-[#A7AAB4]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Contact Details</h3>
            <div className="space-y-2 text-sm text-[#A7AAB4]">
              <p className="text-white font-medium">{BUSINESS_INFO.ownerName}</p>
              <p>{BUSINESS_INFO.locationShort}</p>
              <p className="tabular-nums">
                <a
                  href={`tel:${BUSINESS_INFO.whatsappDigits}`}
                  className="hover:text-[#338BFF] transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="hover:text-[#338BFF] transition-colors break-all"
                >
                  {BUSINESS_INFO.email}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#338BFF] transition-colors"
                >
                  Instagram: @{BUSINESS_INFO.instagramHandle}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A7AAB4]">
          <p>© 2026 Developer Anand. All Rights Reserved.</p>
          <p>Shastri Nagar, Patna, Bihar, India</p>
        </div>
      </div>
    </footer>
  );
}
