import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import { COLLECTIONS } from '../../data/collections';
import { FloralDivider } from '../ui/FloralDivider';
import { ScrollReveal } from '../animations/ScrollReveal';
import { cn } from '../../utils/cn';

/**
 * Interactive 5-panel expanding Squeeze Carousel inspired by Yura Dubinin (21st.dev) on desktop,
 * paired with a tactile Swiper.js carousel on mobile viewports.
 */
export function CollectionShowcase() {
  const [activeId, setActiveId] = useState<string>(COLLECTIONS[0].id);

  return (
    <section className="py-16 md:py-28 bg-[#FAF8F3]">
      <div className="vk-container">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <p className="text-micro-label text-[#151B8D] mb-3">Discover Vayana Kriti</p>
          <h2 className="text-section-editorial text-[#171932]">
            Explore Our <em className="italic font-normal text-[#151B8D]">Collections</em>
          </h2>
          <FloralDivider className="mt-5" />
        </ScrollReveal>

        {/* Desktop Expanding Squeeze Accordion Gallery */}
        <div className="hidden lg:flex gap-3 mt-14 h-[560px]">
          {COLLECTIONS.map((col) => {
            const isExpanded = activeId === col.id;
            return (
              <Link
                key={col.id}
                to={`/collections/${col.slug}`}
                onMouseEnter={() => setActiveId(col.id)}
                onFocus={() => setActiveId(col.id)}
                style={{
                  flex: isExpanded ? '2.55 1 0%' : '0.88 1 0%',
                  transition: 'flex 700ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                className="group relative overflow-hidden rounded-[2px] border border-[#D4A017]/30 bg-[#0B104F] block"
              >
                <img
                  src={col.image}
                  alt={col.name}
                  loading="lazy"
                  className={cn(
                    'w-full h-full object-cover object-top transition-transform duration-700 ease-out',
                    isExpanded ? 'scale-105' : 'scale-100 opacity-85'
                  )}
                />

                {/* Editorial gradient overlay */}
                <div
                  className={cn(
                    'absolute inset-0 transition-opacity duration-500',
                    isExpanded
                      ? 'bg-gradient-to-t from-[#0B104F]/88 via-[#0B104F]/25 to-transparent'
                      : 'bg-gradient-to-t from-[#0B104F]/92 via-[#0B104F]/45 to-[#0B104F]/15'
                  )}
                />

                {/* Collection Number */}
                <div className="absolute top-6 left-6 right-6 flex items-center justify-between text-[#FAF8F3]">
                  <span className="font-cinzel text-xs tracking-[0.22em] text-[#E4AE22]">
                    {col.number}
                  </span>
                  <span
                    className={cn(
                      'w-2 h-2 rounded-full transition-transform duration-500',
                      isExpanded ? 'scale-125' : 'scale-90 opacity-70'
                    )}
                    style={{ backgroundColor: col.accentHex }}
                  />
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-7 left-6 right-6 text-[#FAF8F3]">
                  <motion.div
                    animate={{ y: isExpanded ? 0 : 8 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h3
                      className={cn(
                        'font-cormorant leading-tight transition-all duration-500',
                        isExpanded ? 'text-4xl' : 'text-2xl'
                      )}
                    >
                      {col.name}
                    </h3>

                    {/* Gold expanding line */}
                    <div
                      className={cn(
                        'h-px bg-[#D4A017] my-3 transition-all duration-700 ease-out',
                        isExpanded ? 'w-20 opacity-100' : 'w-8 opacity-65'
                      )}
                    />

                    <p
                      className={cn(
                        'text-xs sm:text-sm text-[#FAF8F3]/80 max-w-xs transition-all duration-500',
                        isExpanded ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0 overflow-hidden'
                      )}
                    >
                      {col.subtitle}
                    </p>

                    <span
                      className={cn(
                        'mt-3 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#E4AE22] transition-all duration-500',
                        isExpanded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                      )}
                    >
                      Explore Collection
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </motion.div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile / Tablet Swiper Carousel */}
        <div className="lg:hidden mt-10 relative">
          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={16}
            slidesPerView={1.15}
            breakpoints={{
              640: { slidesPerView: 2.1, spaceBetween: 20 },
            }}
            navigation={{
              prevEl: '.vk-col-prev',
              nextEl: '.vk-col-next',
            }}
            pagination={{ clickable: true, el: '.vk-col-dots' }}
            className="pb-4"
          >
            {COLLECTIONS.map((col) => (
              <SwiperSlide key={col.id}>
                <Link
                  to={`/collections/${col.slug}`}
                  className="block relative aspect-[3/4] overflow-hidden rounded-[2px] border border-[#D4A017]/35 bg-[#0B104F]"
                >
                  <img
                    src={col.image}
                    alt={col.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B104F]/90 via-[#0B104F]/25 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="font-cinzel text-xs tracking-[0.22em] text-[#E4AE22]">
                      {col.number}
                    </span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 text-[#FAF8F3]">
                    <h3 className="font-cormorant text-3xl leading-tight">{col.name}</h3>
                    <div className="w-12 h-px bg-[#D4A017] my-2.5" />
                    <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#E4AE22]">
                      Explore Collection
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Mobile Swiper Controls */}
          <div className="flex items-center justify-between mt-5">
            <div className="vk-col-dots flex gap-2" />
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous collection"
                className="vk-col-prev w-11 h-11 rounded-full border border-[#151B8D]/25 flex items-center justify-center text-[#151B8D]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next collection"
                className="vk-col-next w-11 h-11 rounded-full border border-[#151B8D]/25 flex items-center justify-center text-[#151B8D]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
