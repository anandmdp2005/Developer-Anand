import {useCallback, useEffect, useRef, useState, type TouchEvent} from 'react';
import {ArrowLeft, ChevronLeft, ChevronRight, Expand, ImagePlus, X} from 'lucide-react';
import {GALLERY_PHOTOS, type GalleryPhoto} from '../data/galleryData';

interface GalleryProps {
  onBackHome?: () => void;
}

export default function Gallery({onBackHome}: GalleryProps) {
  const [loadedMap, setLoadedMap] = useState<Record<string, boolean>>({});
  const [brokenMap, setBrokenMap] = useState<Record<string, boolean>>({});
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const [selectedEmptySlot, setSelectedEmptySlot] = useState<GalleryPhoto | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  // Valid viewable photos for smooth prev/next cycling inside the lightbox
  const viewablePhotos = GALLERY_PHOTOS.filter((photo) => photo.src && !brokenMap[photo.id]);

  const activePhoto =
    activePhotoIndex !== null && viewablePhotos[activePhotoIndex]
      ? viewablePhotos[activePhotoIndex]
      : null;

  const openPhoto = (photo: GalleryPhoto) => {
    const idx = viewablePhotos.findIndex((item) => item.id === photo.id);
    if (idx !== -1) {
      setSelectedEmptySlot(null);
      setActivePhotoIndex(idx);
    }
  };

  const closeLightbox = useCallback(() => {
    setActivePhotoIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null || viewablePhotos.length === 0) return null;
      return (prev - 1 + viewablePhotos.length) % viewablePhotos.length;
    });
  }, [viewablePhotos.length]);

  const showNext = useCallback(() => {
    setActivePhotoIndex((prev) => {
      if (prev === null || viewablePhotos.length === 0) return null;
      return (prev + 1) % viewablePhotos.length;
    });
  }, [viewablePhotos.length]);

  useEffect(() => {
    if (activePhotoIndex === null && !selectedEmptySlot) {
      document.body.style.overflow = '';
      return;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
        setSelectedEmptySlot(null);
      } else if (activePhotoIndex !== null && event.key === 'ArrowLeft') {
        showPrev();
      } else if (activePhotoIndex !== null && event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activePhotoIndex, selectedEmptySlot, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) > 45) {
      if (deltaX > 0) {
        showPrev();
      } else {
        showNext();
      }
    }
  };

  return (
    <section
      id="gallery"
      className="relative bg-[#050609] py-20 sm:py-24 lg:py-28 border-b border-white/[0.06] section-subtle-glow"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {onBackHome && (
          <div className="mb-8">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-[#0B0F1A] hover:border-[#1769FF]/60 hover:bg-[#101522] px-4 py-2 text-sm font-medium text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
            >
              <ArrowLeft className="h-4 w-4 text-[#338BFF]" aria-hidden="true" />
              <span>Back to Home</span>
            </button>
          </div>
        )}

        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="max-w-2xl">
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.02em] text-white text-balance">
              My Photo Gallery
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#A7AAB4]">
              A Collection of My Moments, Memories &amp; Experiences.
            </p>
          </div>
          <p className="text-xs sm:text-sm text-[#A7AAB4] tabular-nums">
            {viewablePhotos.length} photos · {GALLERY_PHOTOS.length} total slots
          </p>
        </div>

        {/* Responsive Grid: 2 cols mobile/tablet, 3 cols desktop, 4 cols xl */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {GALLERY_PHOTOS.map((photo, idx) => {
            const hasImage = Boolean(photo.src) && !brokenMap[photo.id];
            const isLoaded = Boolean(loadedMap[photo.id]);

            if (!hasImage) {
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedEmptySlot(photo)}
                  style={{transitionDelay: `${(idx % 4) * 45}ms`}}
                  className="group relative flex aspect-[3/4] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#0B0F1A]/70 p-4 text-center transition-all duration-200 hover:-translate-y-1 hover:border-[#1769FF]/70 hover:bg-[#101522] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1769FF]/12 text-[#338BFF] border border-[#1769FF]/25 mb-3 transition-colors group-hover:bg-[#1769FF] group-hover:text-white">
                    <ImagePlus className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-sm font-semibold text-white">
                    Photo Slot {photo.slotLabel}
                  </span>
                  <span className="mt-1 text-xs text-[#A7AAB4] leading-snug">
                    Ready for your image
                  </span>
                </button>
              );
            }

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => openPhoto(photo)}
                style={{transitionDelay: `${(idx % 4) * 45}ms`}}
                aria-label={`View photo: ${photo.caption}`}
                className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0F1A] text-left transition-all duration-200 hover:-translate-y-1 hover:border-[#1769FF]/70 hover:shadow-[0_18px_40px_-16px_rgba(23,105,255,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
              >
                {/* Loading shimmer before image finishes decoding */}
                {!isLoaded && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-br from-[#0B0F1A] via-[#131B2E] to-[#0B0F1A]"
                  />
                )}

                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onLoad={() => setLoadedMap((prev) => ({...prev, [photo.id]: true}))}
                  onError={() => setBrokenMap((prev) => ({...prev, [photo.id]: true}))}
                  className={`h-full w-full object-cover object-top transition-all duration-500 group-hover:scale-[1.06] ${
                    isLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                />

                {/* Subtle hover overlay with caption & expand icon */}
                <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#050609]/90 via-[#050609]/15 to-transparent p-4 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <div className="flex justify-end">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#050609]/70 border border-white/15 text-white backdrop-blur-sm">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div>
                    <p className="font-display text-sm sm:text-base font-semibold text-white">
                      {photo.caption}
                    </p>
                    <p className="text-xs text-[#338BFF] mt-0.5">Tap to view full screen</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Concise local-asset management tip */}
        <p className="mt-8 text-center text-xs text-[#A7AAB4]/85">
          To add or replace photos permanently, save them inside{' '}
          <code className="rounded bg-[#101522] px-1.5 py-0.5 text-[#D6DAE4]">
            /public/assets/aistudio/
          </code>{' '}
          and update{' '}
          <code className="rounded bg-[#101522] px-1.5 py-0.5 text-[#D6DAE4]">
            src/data/galleryData.ts
          </code>
          .
        </p>
      </div>

      {/* Full-Screen High-Resolution Lightbox */}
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
          {/* Top Bar: Counter + Close */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute inset-x-0 top-0 flex items-center justify-between px-4 sm:px-8 py-4 z-20"
          >
            <span className="text-sm font-medium text-white/90 tabular-nums">
              {activePhotoIndex + 1} / {viewablePhotos.length}
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#101522]/90 text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Previous Button */}
          {viewablePhotos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-[#101522]/85 text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          {/* High-Quality Photo Frame */}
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
            <p className="mt-1 text-center text-xs text-[#A7AAB4] sm:hidden">
              Swipe left or right to browse photos
            </p>
          </div>

          {/* Next Button */}
          {viewablePhotos.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-white/20 bg-[#101522]/85 text-white hover:bg-[#1769FF] hover:border-[#1769FF] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#338BFF]"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>
      )}

      {/* Helpful info dialog when clicking an empty replaceable slot */}
      {selectedEmptySlot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Photo Slot ${selectedEmptySlot.slotLabel}`}
          onClick={() => setSelectedEmptySlot(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0B0F1A] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Photo Slot {selectedEmptySlot.slotLabel}
                </h3>
                <p className="mt-1 text-sm text-[#A7AAB4]">
                  This slot is kept open for your own personal photograph.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEmptySlot(null)}
                aria-label="Close slot guide"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 text-white hover:bg-[#1769FF] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <ol className="space-y-2 text-sm text-[#D6DAE4] list-decimal list-inside leading-relaxed">
              <li>
                Add your image file inside{' '}
                <code className="rounded bg-[#050609] px-1.5 py-0.5 text-xs text-[#338BFF]">
                  /public/assets/aistudio/
                </code>
                .
              </li>
              <li>
                Open{' '}
                <code className="rounded bg-[#050609] px-1.5 py-0.5 text-xs text-[#338BFF]">
                  src/data/galleryData.ts
                </code>
                .
              </li>
              <li>
                Set <code className="text-[#338BFF]">src</code> for{' '}
                <strong>{selectedEmptySlot.id}</strong> and update its caption.
              </li>
            </ol>
            <button
              type="button"
              onClick={() => setSelectedEmptySlot(null)}
              className="w-full rounded-xl bg-[#1769FF] hover:bg-[#338BFF] py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Got It
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
