import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, SearchCheck, X } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import { Lens } from './Lens';
import { LUXURY_EASE } from '../../utils/animations';
import { cn } from '../../utils/cn';

interface ProductGalleryProps {
  images: string[];
  imageLabels?: string[];
  productName: string;
}

/**
 * 21st.dev Ruixen UI Product Image Card inspired gallery with vertical thumbnail rail,
 * Magic UI Lens fabric magnification, mobile Swiper, and full-screen lightbox.
 */
export function ProductGallery({
  images,
  imageLabels = [],
  productName,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setSelectedIndex(0);
  }, [images]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setSelectedIndex((prev) => (prev + 1) % images.length);
      if (e.key === 'ArrowLeft') setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, images.length]);

  const currentImage = images[selectedIndex] || images[0];
  const currentLabel = imageLabels[selectedIndex] || `View ${selectedIndex + 1}`;

  return (
    <div className="space-y-4">
      {/* Desktop Layout: Vertical Thumbnail Strip + Main Lens Image */}
      <div className="hidden md:grid grid-cols-12 gap-4">
        {/* Vertical Thumbnails */}
        <div className="col-span-2 flex flex-col gap-3">
          {images.map((img, idx) => {
            const active = selectedIndex === idx;
            return (
              <button
                key={`${productName}-thumb-${idx}`}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                aria-label={imageLabels[idx] || `View angle ${idx + 1}`}
                className={cn(
                  'relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border transition-all duration-300 text-left',
                  active
                    ? 'border-[#151B8D] ring-1 ring-[#D4A017]'
                    : 'border-[#D4A017]/25 opacity-65 hover:opacity-100'
                )}
              >
                <img
                  src={img}
                  alt={imageLabels[idx] || `${productName} angle ${idx + 1}`}
                  className="w-full h-full object-cover object-top"
                />
              </button>
            );
          })}
        </div>

        {/* Main Gallery Image with Magic UI Lens */}
        <div className="col-span-10 relative">
          <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[2px] border border-[#D4A017]/30 bg-[#F2EBDD]">
            <Lens zoomFactor={2.05} lensSize={170} className="w-full h-full cursor-zoom-in">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentImage}
                  src={currentImage}
                  alt={`${productName} — ${currentLabel}`}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="w-full h-full object-cover object-top"
                />
              </AnimatePresence>
            </Lens>

            {/* Caption Pill + Magnify Hint + Fullscreen Trigger */}
            <div className="absolute top-4 left-4 z-30 px-3 py-1.5 bg-[#FAF8F3]/92 border border-[#D4A017]/35 text-[10px] uppercase tracking-[0.18em] text-[#171932]">
              {currentLabel}
            </div>

            <div className="absolute bottom-4 left-4 z-30 hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FAF8F3]/90 border border-[#D4A017]/30 text-[10px] uppercase tracking-[0.14em] text-[#62678B]">
              <SearchCheck className="w-3.5 h-3.5 text-[#151B8D]" />
              Hover to inspect weave & zari
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Open full-screen gallery"
              className="absolute bottom-4 right-4 z-30 w-10 h-10 rounded-full bg-[#FAF8F3]/92 hover:bg-[#FAF8F3] border border-[#D4A017]/45 text-[#151B8D] flex items-center justify-center transition-colors shadow-sm"
            >
              <Expand className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Swipe Gallery */}
      <div className="md:hidden relative">
        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={12}
          onSlideChange={(swiper) => setSelectedIndex(swiper.activeIndex)}
          className="rounded-[2px] border border-[#D4A017]/30 bg-[#F2EBDD]"
        >
          {images.map((img, idx) => (
            <SwiperSlide key={`${productName}-mob-${idx}`}>
              <div className="relative aspect-[3/4]">
                <img
                  src={img}
                  alt={`${productName} — ${imageLabels[idx] || `View ${idx + 1}`}`}
                  className="w-full h-full object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIndex(idx);
                    setLightboxOpen(true);
                  }}
                  aria-label="Open full-screen photo"
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#FAF8F3]/90 border border-[#D4A017]/45 text-[#151B8D] flex items-center justify-center"
                >
                  <Expand className="w-4 h-4" />
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Full-Screen Gallery Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="fixed inset-0 z-[110] bg-[#0B104F]/95 flex flex-col items-center justify-center p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${productName} Full-Screen Gallery`}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen gallery"
              className="absolute top-4 right-4 w-11 h-11 rounded-full border border-[#D4A017]/50 text-[#FAF8F3] hover:bg-[#151B8D] flex items-center justify-center"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative max-w-2xl w-full max-h-[82vh] aspect-[3/4] overflow-hidden rounded-[2px] border border-[#D4A017]/40">
              <img
                src={currentImage}
                alt={`${productName} — ${currentLabel}`}
                className="w-full h-full object-contain bg-[#0B104F]"
              />
            </div>

            <div className="mt-4 flex items-center gap-6 text-[#FAF8F3]">
              <button
                type="button"
                onClick={() => setSelectedIndex((prev) => (prev - 1 + images.length) % images.length)}
                aria-label="Previous photo"
                className="w-11 h-11 rounded-full border border-[#D4A017]/40 flex items-center justify-center hover:border-[#D4A017]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-xs uppercase tracking-[0.2em]">
                {currentLabel} ({selectedIndex + 1} / {images.length})
              </span>
              <button
                type="button"
                onClick={() => setSelectedIndex((prev) => (prev + 1) % images.length)}
                aria-label="Next photo"
                className="w-11 h-11 rounded-full border border-[#D4A017]/40 flex items-center justify-center hover:border-[#D4A017]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
