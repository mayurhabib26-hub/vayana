import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_CONFIG } from '../../config/brand';
import { SAREE_MEDIA } from '../../data/media';
import { ParallaxImage } from '../animations/ParallaxImage';
import { TextAnimate } from '../animations/TextReveal';
import { ScrollReveal } from '../animations/ScrollReveal';
import { EightPetalFlower } from '../ui/BrandLogo';
import { Button } from '../ui/Button';
import { LUXURY_EASE } from '../../utils/animations';

export function BrandStory() {
  return (
    <section className="py-16 md:py-28 bg-[#0B104F] text-[#FAF8F3] overflow-hidden">
      <div className="vk-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left: Editorial Textile Image with subtle parallax */}
        <div className="lg:col-span-6">
          <div className="relative p-3 border border-[#D4A017]/35 rounded-[2px]">
            <ParallaxImage
              src={SAREE_MEDIA.detailZariPinkGold}
              alt="Intricate hand-finished Banarasi brocade pallu and silk weave"
              className="aspect-[4/5] rounded-[2px]"
            />
          </div>
        </div>

        {/* Right: Story Copy */}
        <div className="lg:col-span-6">
          <ScrollReveal>
            <p className="text-micro-label text-[#E4AE22] mb-4">Our Story</p>
          </ScrollReveal>

          <TextAnimate
            text={'Threads.\nStories.\nIndia.'}
            mode="line"
            as="h2"
            stagger={0.14}
            className="text-section-editorial text-[#FAF8F3]"
          />

          <ScrollReveal delay={0.15}>
            <p className="text-base sm:text-lg text-[#FAF8F3]/85 mt-7 leading-relaxed max-w-xl">
              {BRAND_CONFIG.storyQuote}
            </p>

            {/* Thin golden thread + animated flower emblem */}
            <div className="flex items-center gap-4 my-7 max-w-sm">
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: LUXURY_EASE }}
                className="h-px flex-1 bg-[#D4A017]/80 origin-left"
              />
              <motion.div
                initial={{ opacity: 0, rotate: -25 }}
                whileInView={{ opacity: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: LUXURY_EASE }}
              >
                <EightPetalFlower size={22} />
              </motion.div>
              <span className="h-px w-10 bg-[#D4A017]/50" />
            </div>

            <p className="font-cormorant italic text-xl sm:text-2xl text-[#E4AE22] mb-8">
              {BRAND_CONFIG.tagline}
            </p>

            <Button to="/about" variant="gold" size="lg">
              Discover Our Story
              <ArrowRight className="w-4 h-4" />
            </Button>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
