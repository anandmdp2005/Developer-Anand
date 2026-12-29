import {useCallback, useEffect, useRef, useState, type TouchEvent} from 'react';
import {ArrowRight, ChevronLeft, ChevronRight, Expand, X} from 'lucide-react';
import {GALLERY_PHOTOS, type GalleryPhoto} from '../data/galleryData';

interface GalleryStripProps {
  onOpenFullGallery: () => void;
}

export default function GalleryStrip({onOpenFullGallery}: GalleryStripProps) {
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const photos = GALLERY_PHOTOS.filter((photo) => photo.src && !brokenMap[photo.id]);
  const activePhoto =
    activePhotoIndex !== null && photos[activePhotoIndex] ? photos[activePhotoIndex] : null;

  const openPhoto = (photo: GalleryPhoto) => {
    const idx = photos.findIndex((item) => item.id === photo.id);
    if (idx !== -1) {
      setActivePhotoIndex(idx);
    }
  };

  const closeLightbox = useCallback(() => setActivePhotoIndex(null), []);

  const showPrev = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null || photos.length === 0) return null;
      return (prev + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (activePhotoIndex === null) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      else if (event.key === 'ArrowLeft') showPrev();
      else if (event.key === 'ArrowRight') showNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activePhotoIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) showPrev();
      else showNext();
    }
  };

  if (photos.length === 0) return null;

  // Duplicate list once so the horizontal marquee loops seamlessly without a gap
  const loopPhotos = [...photos, ...photos];

  return (
    <section
      aria-label="Scrolling photo gallery preview"
      className="relative overflow-hidden bg-[#050609] py-16 sm:py-20 border-b border-white/[0.06] section-subtle-glow"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 mb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-white">
            My Photo Gallery
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#A7AAB4]">
            A Collection of My Moments, Memories &amp; Experiences.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenFullGallery}
          className="inline-flex items-center justify-center gap-2 self-start sm:self-auto rounded-xl border border-[#1769FF]/60 bg-[#1769FF]/12 hover:bg-[#1769FF] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
        >
          <span>Open Full Gallery</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Horizontal Auto-Scrolling Marquee */}
      <div className="gallery-marquee-wrapper relative w-full overflow-hidden">
        {/* Soft left & right fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#050609] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#050609] to-transparent"
        />

        <div className="gallery-marquee-track gap-4 sm:gap-5 px-2">
          {loopPhotos.map((photo, index) => (
            <button
              key={`${photo.id}-${index}`}
              type="button"
              onClick={() => openPhoto(photo)}
              aria-label={`View photo: ${photo.caption}`}
              className="group relative shrink-0 w-[195px] sm:w-[235px] md:w-[260px] aspect-[3/4] overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0F1A] text-left transition-all duration-200 hover:border-[#1769FF]/75 hover:shadow-[0_16px_36px_-14px_rgba(23,105,255,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setBrokenMap((prev) => ({...prev, [photo.id]: true}))}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.06]"
              />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#050609]/88 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                <div className="flex justify-end">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#050609]/70 border border-white/15 text-white">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <p className="font-display text-sm font-semibold text-white truncate">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Full-Screen Lightbox Viewer */}
      {activePhoto && activePhotoIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.caption}
          onClick={closeLightbox}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 backdrop-blur-md p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 top-0 flex items-center justify-between px-4 sm:px-8 py-4 z-20"
          >
            <span className="text-sm font-medium text-white/90 tabular-nums">
              {activePhotoIndex + 1} / {photos.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#101522]/90 text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-[#101522]/85 text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[82vh] max-w-[92vw] flex-col items-center justify-center"
          >
            <img
              key={activePhoto.id}
              src={activePhoto.src}
              alt={activePhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[76vh] w-auto max-w-full rounded-xl object-contain shadow-2xl border border-white/10"
            />
            {activePhoto.caption && (
              <p className="mt-4 text-center font-display text-base sm:text-lg font-semibold text-white">
                {activePhoto.caption}
              </p>
            )}
          </div>

          {photos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-[#101522]/85 text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>
      )}
    </section>
  );
}
