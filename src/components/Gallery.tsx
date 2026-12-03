import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/gallery';
import { ResilientImage } from './ResilientImage';

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = (index: number, button: HTMLButtonElement) => {
    triggerRef.current = button;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length,
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length,
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const activePhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  // Desktop 5-slot masonry layout using our high-resolution photos; all 6 photos accessible inside the lightbox
  const [pourPhoto, terracePhoto, cappuccinoPhoto, croissantPhoto, coldBrewPhoto] =
    GALLERY_PHOTOS;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="max-w-[1240px] mx-auto px-5 lg:px-8 py-10 lg:py-16"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-2 lg:gap-6 mb-6 lg:mb-10">
        <div className="flex flex-col gap-1.5 lg:gap-2">
          <span className="font-label text-[11px] lg:text-[12px] leading-[16px] font-semibold text-secondary uppercase tracking-widest">
            Inside the Café
          </span>
          <h2
            id="gallery-heading"
            className="font-headline text-[26px] leading-[32px] lg:text-[36px] lg:leading-[44px] tracking-[-0.15px] lg:tracking-[-0.25px] font-medium text-primary"
          >
            Moments in Warm Light
          </h2>
        </div>
        <p className="font-body text-[14px] lg:text-[15px] leading-[24px] text-on-surface-variant">
          Cedar, steam, and sunlit corners. Select any photo to view full screen.
        </p>
      </div>

      {/* Desktop Asymmetric Masonry Grid */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-5 items-stretch">
        <button
          type="button"
          onClick={(e) => openLightbox(0, e.currentTarget)}
          aria-label={`Open photo: ${pourPhoto.caption}`}
          className="group relative lg:col-span-4 rounded-md overflow-hidden border border-outline-variant bg-surface-container text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
        >
          <ResilientImage
            src={pourPhoto.src}
            alt={pourPhoto.alt}
            className="w-full h-full min-h-[380px] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-primary/80 via-primary/35 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-center justify-between gap-2 text-on-primary">
            <span className="font-body text-[13px]">{pourPhoto.locationNote}</span>
            <Expand className="w-4 h-4 shrink-0" aria-hidden="true" />
          </span>
        </button>

        <div className="lg:col-span-5 flex flex-col gap-5">
          <button
            type="button"
            onClick={(e) => openLightbox(1, e.currentTarget)}
            aria-label={`Open photo: ${terracePhoto.caption}`}
            className="group relative rounded-md overflow-hidden border border-outline-variant bg-surface-container flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
          >
            <ResilientImage
              src={terracePhoto.src}
              alt={terracePhoto.alt}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-primary/80 via-primary/35 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-center justify-between gap-2 text-on-primary">
              <span className="font-body text-[13px]">{terracePhoto.locationNote}</span>
              <Expand className="w-4 h-4 shrink-0" aria-hidden="true" />
            </span>
          </button>

          <div className="grid grid-cols-2 gap-5">
            <button
              type="button"
              onClick={(e) => openLightbox(2, e.currentTarget)}
              aria-label={`Open photo: ${cappuccinoPhoto.caption}`}
              className="group relative rounded-md overflow-hidden border border-outline-variant bg-surface-container aspect-[4/3] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
            >
              <ResilientImage
                src={cappuccinoPhoto.src}
                alt={cappuccinoPhoto.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-primary/80 via-primary/35 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-center justify-between gap-2 text-on-primary">
                <span className="font-body text-[12px]">{cappuccinoPhoto.locationNote}</span>
                <Expand className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </span>
            </button>

            <button
              type="button"
              onClick={(e) => openLightbox(3, e.currentTarget)}
              aria-label={`Open photo: ${croissantPhoto.caption}`}
              className="group relative rounded-md overflow-hidden border border-outline-variant bg-surface-container aspect-[4/3] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
            >
              <ResilientImage
                src={croissantPhoto.src}
                alt={croissantPhoto.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-primary/80 via-primary/35 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-center justify-between gap-2 text-on-primary">
                <span className="font-body text-[12px]">{croissantPhoto.locationNote}</span>
                <Expand className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={(e) => openLightbox(4, e.currentTarget)}
          aria-label={`Open photo: ${coldBrewPhoto.caption}`}
          className="group relative lg:col-span-3 rounded-md overflow-hidden border border-outline-variant bg-surface-container text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tertiary"
        >
          <ResilientImage
            src={coldBrewPhoto.src}
            alt={coldBrewPhoto.alt}
            className="w-full h-full min-h-[380px] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-primary/80 via-primary/35 to-transparent opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-200 flex items-center justify-between gap-2 text-on-primary">
            <span className="font-body text-[13px]">{coldBrewPhoto.locationNote}</span>
            <Expand className="w-4 h-4 shrink-0" aria-hidden="true" />
          </span>
        </button>
      </div>

      {/* Mobile Compact Masonry Grid */}
      <div className="grid grid-cols-2 gap-3 lg:hidden">
        <button
          type="button"
          onClick={(e) => openLightbox(0, e.currentTarget)}
          aria-label={`Open photo: ${pourPhoto.caption}`}
          className="rounded-md overflow-hidden border border-outline-variant bg-surface-container aspect-[3/4] focus-visible:outline-2 focus-visible:outline-tertiary"
        >
          <ResilientImage
            src={pourPhoto.src}
            alt={pourPhoto.alt}
            className="w-full h-full object-cover"
          />
        </button>
        <button
          type="button"
          onClick={(e) => openLightbox(4, e.currentTarget)}
          aria-label={`Open photo: ${coldBrewPhoto.caption}`}
          className="rounded-md overflow-hidden border border-outline-variant bg-surface-container aspect-[3/4] focus-visible:outline-2 focus-visible:outline-tertiary"
        >
          <ResilientImage
            src={coldBrewPhoto.src}
            alt={coldBrewPhoto.alt}
            className="w-full h-full object-cover"
          />
        </button>
        <button
          type="button"
          onClick={(e) => openLightbox(1, e.currentTarget)}
          aria-label={`Open photo: ${terracePhoto.caption}`}
          className="col-span-2 rounded-md overflow-hidden border border-outline-variant bg-surface-container aspect-[16/9] focus-visible:outline-2 focus-visible:outline-tertiary"
        >
          <ResilientImage
            src={terracePhoto.src}
            alt={terracePhoto.alt}
            className="w-full h-full object-cover"
          />
        </button>
        <button
          type="button"
          onClick={(e) => openLightbox(2, e.currentTarget)}
          aria-label={`Open photo: ${cappuccinoPhoto.caption}`}
          className="rounded-md overflow-hidden border border-outline-variant bg-surface-container aspect-[4/3] focus-visible:outline-2 focus-visible:outline-tertiary"
        >
          <ResilientImage
            src={cappuccinoPhoto.src}
            alt={cappuccinoPhoto.alt}
            className="w-full h-full object-cover"
          />
        </button>
        <button
          type="button"
          onClick={(e) => openLightbox(3, e.currentTarget)}
          aria-label={`Open photo: ${croissantPhoto.caption}`}
          className="rounded-md overflow-hidden border border-outline-variant bg-surface-container aspect-[4/3] focus-visible:outline-2 focus-visible:outline-tertiary"
        >
          <ResilientImage
            src={croissantPhoto.src}
            alt={croissantPhoto.alt}
            className="w-full h-full object-cover"
          />
        </button>
      </div>

      {/* Fullscreen Lightbox */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery photo viewer"
          className="fixed inset-0 z-50 bg-primary/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6 lg:p-8 text-on-primary"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between gap-4 max-w-[1240px] w-full mx-auto">
            <span className="font-label text-[13px] text-on-primary-container tabular-nums">
              {activeIndex + 1} / {GALLERY_PHOTOS.length} · {activePhoto.locationNote}
            </span>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeLightbox}
              aria-label="Close gallery lightbox"
              className="inline-flex items-center justify-center w-11 h-11 rounded border border-primary-container bg-primary-container/60 text-on-primary hover:bg-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-tertiary"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Center Image + Side Controls */}
          <div
            className="relative flex-1 flex items-center justify-center gap-3 sm:gap-6 max-w-[1240px] w-full mx-auto my-4 min-h-0"
            onClick={(e) => {
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <button
              type="button"
              onClick={showPrev}
              aria-label="Previous photo"
              className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-primary-container bg-primary/80 text-on-primary hover:bg-primary-container transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-tertiary"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="max-h-full max-w-4xl flex items-center justify-center overflow-hidden rounded-md border border-primary-container bg-primary">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                loading="eager"
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>

            <button
              type="button"
              onClick={showNext}
              aria-label="Next photo"
              className="inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-primary-container bg-primary/80 text-on-primary hover:bg-primary-container transition-colors duration-150 shrink-0 focus-visible:outline-2 focus-visible:outline-tertiary"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption */}
          <div className="max-w-[1240px] w-full mx-auto text-center">
            <p className="font-body text-[14px] sm:text-[15px] text-on-primary-container text-pretty">
              {activePhoto.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
