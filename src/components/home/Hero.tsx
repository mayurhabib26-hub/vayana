import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { BotanicalAccent } from '../ui/BotanicalAccent';
import { BRAND_CONFIG } from '../../config/brand';
import { SAREE_MEDIA } from '../../data/media';
import { LUXURY_EASE } from '../../utils/animations';
import { getInstagramDmTarget } from '../../utils/instagram';

interface HeroSlide {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  image: string;
  productSlug: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-01',
    number: '01',
    title: 'Royal Indigo Silk',
    subtitle: 'Neelambari — Antique Gold Zari Border',
    image: SAREE_MEDIA.sareeNeelambari,
    productSlug: 'neelambari-royal-blue-silk',
  },
  {
    id: 'slide-02',
    number: '02',
    title: 'Rani Pink Festive Saree',
    subtitle: 'Gulabi — Handwoven Banarasi Brocade',
    image: SAREE_MEDIA.sareeGulabi,
    productSlug: 'gulabi-rani-pink-banarasi',
  },
  {
    id: 'slide-03',
    number: '03',
    title: 'Peacock Teal Traditional Saree',
    subtitle: 'Mayuri — Luminous Heritage Silk',
    image: SAREE_MEDIA.sareeMayuri,
    productSlug: 'mayuri-peacock-teal-silk',
  },
];

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const { profileUrl } = getInstagramDmTarget();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const textParallaxY = useTransform(scrollYProgress, [0, 1], ['0%', '-4%']);
  const threadProgress = useTransform(scrollYProgress, [0, 0.7], [0.78, 1]);

  const currentSlide = HERO_SLIDES[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === HERO_SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      ref={heroRef}
      className="relative bg-[#FAF8F3] overflow-hidden border-b border-[#D4A017]/35"
    >
      {/* Delicate botanical illustration in upper-left */}
      <BotanicalAccent className="absolute -top-2 -left-2 w-40 sm:w-52 h-auto z-10 opacity-80" />

      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[auto] lg:min-h-[calc(100vh-82px)]">
        {/* LEFT SIDE: 43% (5 cols on 12-col grid, finely tuned with padding) */}
        <motion.div
          style={{ y: textParallaxY }}
          className="lg:col-span-5 relative z-20 flex flex-col justify-center px-5 sm:px-10 lg:pl-[max(3rem,6vw)] lg:pr-10 pt-14 pb-12 lg:py-20 order-2 lg:order-1"
        >
          {/* Gold line + Official Brand Statement */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: LUXURY_EASE }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="w-8 h-px bg-[#D4A017]" />
            <span className="text-micro-label text-[#151B8D]">
              {BRAND_CONFIG.statement}
            </span>
          </motion.div>

          {/* Masked Line-by-Line Hero Heading */}
          <h1 className="text-hero-editorial text-[#151B8D]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.22, ease: LUXURY_EASE }}
              >
                Every Thread
              </motion.span>
            </span>
            <span className="block overflow-hidden mt-1">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: '0%' }}
                transition={{ duration: 0.9, delay: 0.34, ease: LUXURY_EASE }}
              >
                Tells <em className="italic font-normal text-[#151B8D]">a Story.</em>
              </motion.span>
            </span>
          </h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.48, ease: LUXURY_EASE }}
            className="text-base sm:text-[17px] text-[#62678B] max-w-md mt-6 leading-relaxed"
          >
            Discover the beauty of Indian sarees through rich colours, intricate
            details and timeless drapes.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.62, ease: LUXURY_EASE }}
            className="flex flex-wrap items-center gap-4 mt-8"
          >
            <Button to="/collections" variant="primary" size="lg">
              Explore Collections
              <ArrowRight className="w-4 h-4" />
            </Button>

            <Button
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="lg"
            >
              Shop on Instagram
              <ArrowUpRight className="w-4 h-4 text-[#D4A017]" />
            </Button>
          </motion.div>

          {/* Official Tagline below CTAs */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.78, ease: LUXURY_EASE }}
            className="font-cormorant italic text-lg sm:text-xl text-[#151B8D]/85 mt-9 tracking-wide"
          >
            {BRAND_CONFIG.tagline}
          </motion.p>
        </motion.div>

        {/* RIGHT SIDE: 57% (7 cols) extending to right viewport edge */}
        <div className="lg:col-span-7 relative min-h-[460px] sm:min-h-[560px] lg:min-h-full order-1 lg:order-2 overflow-hidden bg-[#F2EBDD]">
          <motion.div
            initial={{ scale: 1.08 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.25, ease: LUXURY_EASE }}
            style={{ y: imageParallaxY }}
            className="w-full h-full relative"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: LUXURY_EASE }}
                className="w-full h-full min-h-[460px] sm:min-h-[560px] lg:min-h-[calc(100vh-82px)] relative"
              >
                <img
                  src={currentSlide.image}
                  alt={`${currentSlide.title} — ${currentSlide.subtitle}`}
                  loading="eager"
                  className="w-full h-full object-cover object-top absolute inset-0"
                />
                {/* Subtle editorial vignette for caption legibility */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B104F]/65 via-transparent to-transparent pointer-events-none" />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Editorial Slide Overlay Controls */}
          <div className="absolute bottom-5 left-5 right-5 sm:bottom-8 sm:left-8 sm:right-8 z-20 flex items-end justify-between gap-4">
            <div className="text-[#FAF8F3]">
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#E4AE22]">
                {currentSlide.number} — 03
              </p>
              <p className="font-cormorant text-2xl sm:text-3xl leading-tight mt-0.5">
                {currentSlide.title}
              </p>
              <p className="text-xs text-[#FAF8F3]/80 hidden sm:block mt-0.5">
                {currentSlide.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous editorial slide"
                className="w-11 h-11 rounded-full bg-[#FAF8F3]/90 hover:bg-[#FAF8F3] text-[#151B8D] border border-[#D4A017]/50 flex items-center justify-center transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next editorial slide"
                className="w-11 h-11 rounded-full bg-[#FAF8F3]/90 hover:bg-[#FAF8F3] text-[#151B8D] border border-[#D4A017]/50 flex items-center justify-center transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Signature Golden SVG Thread curving from near headline to saree border */}
      <svg
        viewBox="0 0 1440 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden lg:block pointer-events-none absolute inset-0 w-full h-full z-20"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <motion.path
          d="M 415 245 C 540 275, 595 435, 765 445 C 895 452, 955 510, 1020 585"
          stroke="#D4A017"
          strokeWidth="1.4"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 0.78, opacity: 0.9 }}
          style={{ pathLength: threadProgress }}
          transition={{ duration: 1.35, delay: 0.4, ease: LUXURY_EASE }}
        />
        <motion.circle
          cx="1020"
          cy="585"
          r="3.5"
          fill="#D4A017"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: 1.4 }}
        />
      </svg>
    </section>
  );
}
