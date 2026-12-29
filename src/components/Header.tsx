import {useEffect, useState, type MouseEvent} from 'react';
import {ArrowRight, Menu, X} from 'lucide-react';
import {BUSINESS_INFO, NAV_LINKS} from '../data/portfolioData';
import {buildWhatsAppUrl, DEFAULT_HIRE_MESSAGE} from '../utils/whatsapp';

interface HeaderProps {
  activePage: 'home' | 'gallery';
  onOpenGallery: () => void;
  onNavigateHome: (sectionHref?: string) => void;
}

export default function Header({activePage, onOpenGallery, onNavigateHome}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  useEffect(() => {
    if (activePage === 'gallery') {
      setActiveHref('#gallery');
    }
  }, [activePage]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);

      if (activePage !== 'home') return;

      const scrollPosition = window.scrollY + 140;
      for (let i = NAV_LINKS.length - 1; i >= 0; i--) {
        const link = NAV_LINKS[i];
        if (link.href === '#gallery') continue;
        const target = document.querySelector<HTMLElement>(link.href);
        if (target && target.offsetTop <= scrollPosition) {
          setActiveHref(link.href);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, {passive: true});
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activePage]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    setMenuOpen(false);
    if (href === '#gallery') {
      setActiveHref('#gallery');
      onOpenGallery();
      return;
    }
    setActiveHref(href);
    onNavigateHome(href);
  };

  const hireUrl = buildWhatsAppUrl(DEFAULT_HIRE_MESSAGE);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-[#050609]/92 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-[#050609]/70 backdrop-blur-sm border-b border-white/[0.04]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-5 sm:px-8 lg:px-10 h-[72px]">
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-display text-lg sm:text-[19px] font-bold tracking-[0.04em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF] rounded-sm"
        >
          {BUSINESS_INFO.brandName}
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_LINKS.map((link) => {
            const isActive =
              activePage === 'gallery' ? link.href === '#gallery' : activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF] rounded-sm ${
                  isActive ? 'text-white' : 'text-[#A7AAB4] hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-[#1769FF] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={hireUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-[#1769FF] hover:bg-[#338BFF] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-150 btn-electric-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050609]"
          >
            <span>Hire Me</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-[#101522]/80 text-white hover:border-[#1769FF]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 bg-[#050609]/98 backdrop-blur-xl border-t border-white/[0.08] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="mx-auto max-w-md px-6 py-8 flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                activePage === 'gallery' ? link.href === '#gallery' : activeHref === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1769FF]/15 text-white border border-[#1769FF]/40'
                      : 'text-[#A7AAB4] hover:text-white hover:bg-[#101522]'
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
                </a>
              );
            })}

            <div className="pt-6 mt-4 border-t border-white/[0.08] space-y-4">
              <a
                href={hireUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1769FF] hover:bg-[#338BFF] px-5 py-3.5 text-sm font-semibold text-white transition-colors btn-electric-glow"
              >
                <span>Hire Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="text-center text-xs text-[#A7AAB4] tabular-nums">
                {BUSINESS_INFO.locationShort} · {BUSINESS_INFO.phoneDisplay}
              </p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
