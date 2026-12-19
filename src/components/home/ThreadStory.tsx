import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { LOOM_THREAD_COLORS } from '../ui/BrandLogo';
import { SAREE_MEDIA } from '../../data/media';

/**
 * Signature Sticky Scroll Storytelling: "From Thread to Tradition".
 * Renders a progressive scroll-linked weave & clip-path reveal on desktop,
 * and a clean static editorial layout on mobile or when reduced-motion is enabled.
 */
export function ThreadStory() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Stage 1: Vertical warp threads
  const warpLength = useTransform(smoothProgress, [0, 0.25], [0, 1]);
  // Stage 2: Golden horizontal weft + "It Begins with a Thread."
  const weftLength = useTransform(smoothProgress, [0.18, 0.45], [0, 1]);
  const stage2Opacity = useTransform(smoothProgress, [0.18, 0.3, 0.48, 0.6], [0, 1, 1, 0]);
  const stage2Y = useTransform(smoothProgress, [0.18, 0.3], [24, 0]);

  // Stage 3 & 4: Fabric reveal via scroll-linked clip-path & scale
  const insetPercent = useTransform(smoothProgress, [0.4, 0.78], [32, 0]);
  const clipPath = useTransform(insetPercent, (v) => `inset(${v}% ${v * 0.8}% ${v}% ${v * 0.8}% round 2px)`);
  const fabricOpacity = useTransform(smoothProgress, [0.38, 0.5], [0, 1]);
  const fabricScale = useTransform(smoothProgress, [0.4, 0.88], [1.14, 1]);

  const stage4Opacity = useTransform(smoothProgress, [0.66, 0.82], [0, 1]);
  const stage4Y = useTransform(smoothProgress, [0.66, 0.82], [28, 0]);

  if (prefersReducedMotion) {
    return (
      <section className="py-16 md:py-24 bg-[#FAF8F3] border-y border-[#D4A017]/30">
        <div className="vk-container grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="text-micro-label text-[#151B8D] mb-3">From Thread to Tradition</p>
            <h2 className="text-section-editorial text-[#171932]">
              It Begins with a Thread. <br />
              <em className="italic font-normal text-[#151B8D]">And Becomes a Story.</em>
            </h2>
            <p className="text-base text-[#62678B] mt-5 leading-relaxed max-w-md">
              A celebration of the colours, textures and traditions that make every drape special.
            </p>
          </div>
          <div className="aspect-[4/3] overflow-hidden rounded-[2px] border border-[#D4A017]/40">
            <img
              src={SAREE_MEDIA.storyBrocadeWide}
              alt="Close-up of woven Banarasi gold zari brocade fabric"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="From Thread to Tradition"
      className="bg-[#FAF8F3] border-y border-[#D4A017]/30"
    >
      {/* Mobile Simplified Editorial Layout */}
      <div className="md:hidden py-14 px-5">
        <div className="flex justify-center gap-3 mb-7" aria-hidden="true">
          {LOOM_THREAD_COLORS.map((color) => (
            <span
              key={color}
              className="w-[2.5px] h-14 rounded-full"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
        <div className="text-center mb-8">
          <p className="text-micro-label text-[#151B8D] mb-2">From Thread to Tradition</p>
          <h2 className="font-cormorant text-4xl text-[#171932] leading-tight">
            It Begins with a Thread. <br />
            <em className="italic text-[#151B8D]">And Becomes a Story.</em>
          </h2>
          <p className="text-sm text-[#62678B] mt-3 max-w-sm mx-auto leading-relaxed">
            A celebration of the colours, textures and traditions that make every drape special.
          </p>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-[2px] border border-[#D4A017]/40">
          <img
            src={SAREE_MEDIA.storyBrocadeWide}
            alt="Woven rani pink and gold zari saree fabric"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Desktop Controlled Sticky Scroll Sequence */}
      <div ref={containerRef} className="hidden md:block relative h-[220vh]">
        <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center bg-[#FAF8F3]">
          {/* Stage 1 & 2: Six vertical coloured threads + horizontal golden weave */}
          <svg
            viewBox="0 0 800 500"
            className="absolute inset-0 w-full h-full max-w-3xl mx-auto pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            {LOOM_THREAD_COLORS.map((color, idx) => {
              const x = 350 + idx * 20;
              return (
                <motion.line
                  key={color}
                  x1={x}
                  y1="40"
                  x2={x}
                  y2="460"
                  stroke={color}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{ pathLength: warpLength }}
                />
              );
            })}

            {/* Golden horizontal shuttle thread */}
            <motion.path
              d="M 140 250 C 230 205, 290 250, 345 250 H 460 C 520 250, 580 295, 660 250"
              stroke="#D4A017"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: weftLength }}
            />
          </svg>

          {/* Stage 2 Heading */}
          <motion.div
            style={{ opacity: stage2Opacity, y: stage2Y }}
            className="relative z-10 text-center px-6 pointer-events-none"
          >
            <p className="text-micro-label text-[#D4A017] mb-3">From Thread to Tradition</p>
            <h2 className="text-section-editorial text-[#151B8D] bg-[#FAF8F3]/90 px-6 py-3">
              It Begins with <em className="italic font-normal">a Thread.</em>
            </h2>
          </motion.div>

          {/* Stage 3 & 4: Expanding close-up woven saree fabric */}
          <motion.div
            style={{ clipPath, opacity: fabricOpacity }}
            className="absolute inset-0 z-20 overflow-hidden"
          >
            <motion.img
              src={SAREE_MEDIA.storyBrocadeWide}
              alt="Macro close-up of woven Banarasi gold zari and silk threads"
              style={{ scale: fabricScale }}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#0B104F]/48" />

            <motion.div
              style={{ opacity: stage4Opacity, y: stage4Y }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 text-[#FAF8F3]"
            >
              <p className="text-micro-label text-[#E4AE22] mb-3">Vayana Kriti Craft</p>
              <h2 className="text-section-editorial max-w-3xl">
                And Becomes <em className="italic font-normal text-[#E4AE22]">a Story.</em>
              </h2>
              <p className="text-base sm:text-lg text-[#FAF8F3]/90 max-w-lg mt-5 leading-relaxed">
                A celebration of the colours, textures and traditions that make every drape special.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
