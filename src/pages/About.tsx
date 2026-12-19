import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { BRAND_CONFIG } from '../config/brand';
import { SAREE_MEDIA } from '../data/media';
import { ParallaxImage } from '../components/animations/ParallaxImage';
import { TextAnimate } from '../components/animations/TextReveal';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { FloralDivider } from '../components/ui/FloralDivider';
import { EightPetalFlower, LOOM_THREAD_COLORS } from '../components/ui/BrandLogo';
import { Button } from '../components/ui/Button';
import { getInstagramDmTarget } from '../utils/instagram';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const PILLARS = [
  {
    word: 'Exploring.',
    text: 'Discovering expressive weaves, vibrant palettes, and tactile textures across timeless Indian saree traditions.',
    color: '#151B8D',
  },
  {
    word: 'Celebrating.',
    text: 'Honouring every occasion—from quiet sunlit mornings in cotton to radiant evenings in zari and silk.',
    color: '#C2185B',
  },
  {
    word: 'Preserving.',
    text: 'Keeping the grace, storytelling, and enduring beauty of the six-yard drape alive for contemporary wardrobes.',
    color: '#D4A017',
  },
];

export default function About() {
  useDocumentTitle(
    'Our Story — Threads • Stories • India | Vayana Kriti',
    BRAND_CONFIG.storyQuote
  );
  const { profileUrl } = getInstagramDmTarget();

  return (
    <PageTransition>
      {/* Midnight Indigo Hero Banner */}
      <section className="py-16 sm:py-24 bg-[#0B104F] text-[#FAF8F3] overflow-hidden">
        <div className="vk-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-micro-label text-[#E4AE22] mb-4">Our Story</p>
            <TextAnimate
              text={'Threads.\nStories.\nIndia.'}
              mode="line"
              as="h1"
              stagger={0.14}
              className="text-hero-editorial text-[#FAF8F3]"
            />
            <p className="text-base sm:text-lg text-[#FAF8F3]/85 mt-8 leading-relaxed max-w-xl">
              {BRAND_CONFIG.storyQuote}
            </p>
            <p className="font-cormorant italic text-2xl text-[#E4AE22] mt-6">
              {BRAND_CONFIG.tagline}
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="p-3 border border-[#D4A017]/35 rounded-[2px]">
              <ParallaxImage
                src={SAREE_MEDIA.detailZariPinkGold}
                alt="Hand-finished Banarasi brocade weave and golden zari tassels"
                className="aspect-[4/5]"
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Three Pillars on Silk Ivory */}
      <section className="py-16 sm:py-24 bg-[#FAF8F3]">
        <div className="vk-container">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <p className="text-micro-label text-[#151B8D] mb-2">Brand Philosophy</p>
            <h2 className="text-section-editorial text-[#171932]">
              The Spirit of <em className="italic font-normal text-[#151B8D]">Vayana Kriti</em>
            </h2>
            <FloralDivider className="mt-5" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14">
            {PILLARS.map((pillar, idx) => (
              <ScrollReveal
                key={pillar.word}
                delay={idx * 0.1}
                className="p-7 bg-[#F7F5F0] border border-[#D4A017]/35 rounded-[2px]"
              >
                <span
                  className="inline-block w-8 h-[2px] mb-5"
                  style={{ backgroundColor: pillar.color }}
                />
                <h3 className="font-cormorant italic text-3xl text-[#151B8D]">{pillar.word}</h3>
                <p className="text-sm text-[#62678B] mt-3 leading-relaxed">{pillar.text}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Threads & Colours Visual Study */}
      <section className="py-16 sm:py-24 bg-[#F2EBDD] border-t border-[#D4A017]/30">
        <div className="vk-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden rounded-[2px] border border-[#D4A017]/40">
              <img
                src={SAREE_MEDIA.storyBrocadeWide}
                alt="Rich zari weave and silk brocade texture"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="flex items-center gap-2 mb-4">
              <EightPetalFlower size={20} />
              <span className="text-micro-label text-[#151B8D]">The Palette</span>
            </div>
            <h2 className="text-section-editorial text-[#171932]">
              Six Threads of <em className="italic font-normal text-[#151B8D]">Colour</em>
            </h2>
            <p className="text-base text-[#62678B] mt-4 leading-relaxed">
              Our signature emblem brings together royal indigo, antique gold, and six vibrant
              warp threads—golden yellow, saffron orange, rani pink, weave purple, textile blue,
              and peacock teal—bound by a golden shuttle.
            </p>

            <div className="flex items-center gap-3 mt-6">
              {LOOM_THREAD_COLORS.map((hex) => (
                <span
                  key={hex}
                  className="w-7 h-7 rounded-full border border-[#171932]/15"
                  style={{ backgroundColor: hex }}
                  title={hex}
                />
              ))}
            </div>

            <div className="flex flex-wrap gap-4 mt-8">
              <Button to="/collections" variant="primary" size="lg">
                Explore Sarees
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                Visit Instagram
                <ArrowUpRight className="w-4 h-4 text-[#D4A017]" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
