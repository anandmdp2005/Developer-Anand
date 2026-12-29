import {useCallback, useEffect, useState} from 'react';
import About from './components/About';
import Contact from './components/Contact';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import GalleryStrip from './components/GalleryStrip';
import Header from './components/Header';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import Projects from './components/Projects';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';
import {useScrollReveal} from './hooks/useScrollReveal';

export default function App() {
  const [activePage, setActivePage] = useState<'home' | 'gallery'>(() =>
    typeof window !== 'undefined' && window.location.hash === '#gallery' ? 'gallery' : 'home',
  );

  useScrollReveal(activePage);

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#gallery') {
        setActivePage('gallery');
        window.scrollTo({top: 0, behavior: 'auto'});
      } else {
        setActivePage('home');
      }
    };
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openGallery = useCallback(() => {
    setActivePage('gallery');
    if (window.location.hash !== '#gallery') {
      window.history.pushState(null, '', '#gallery');
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const navigateHome = useCallback(
    (sectionHref?: string) => {
      const targetHash = sectionHref && sectionHref.startsWith('#') ? sectionHref : '#home';
      const wasGallery = activePage === 'gallery';

      setActivePage('home');
      window.history.pushState(null, '', targetHash);

      if (targetHash === '#home') {
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }

      const scrollToTarget = () => {
        const el = document.querySelector<HTMLElement>(targetHash);
        if (el) {
          el.scrollIntoView({behavior: 'smooth', block: 'start'});
        }
      };

      if (wasGallery) {
        window.setTimeout(scrollToTarget, 60);
      } else {
        scrollToTarget();
      }
    },
    [activePage],
  );

  return (
    <div className="min-h-screen bg-[#050609] text-white flex flex-col">
      <Header
        activePage={activePage}
        onOpenGallery={openGallery}
        onNavigateHome={navigateHome}
      />
      <main className="flex-1">
        {activePage === 'gallery' ? (
          <Gallery onBackHome={() => navigateHome('#home')} />
        ) : (
          <>
            <Hero />
            <Services />
            <About />
            <Projects />
            <Pricing />
            <WhyChoose />
            <Contact />
            <GalleryStrip onOpenFullGallery={openGallery} />
          </>
        )}
      </main>
      <Footer onOpenGallery={openGallery} onNavigateHome={navigateHome} />
      <FloatingWhatsApp />
    </div>
  );
}
