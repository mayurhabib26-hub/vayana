import { ArrowRight, Copy, Heart, Instagram, Search } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { FloralDivider } from '../components/ui/FloralDivider';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { Button } from '../components/ui/Button';
import { BRAND_CONFIG } from '../config/brand';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

const ORDER_STEPS = [
  {
    step: '01',
    title: 'Discover & Shortlist',
    description:
      'Browse our digital catalogue by fabric, colour, or occasion. Tap the heart icon to save favourite drapes in your local Wishlist.',
    icon: Heart,
  },
  {
    step: '02',
    title: 'Inspect Weave & Details',
    description:
      'Open any saree page to inspect close-up zari textures with our magnification lens, check saree length, and review blouse piece details.',
    icon: Search,
  },
  {
    step: '03',
    title: 'Copy Your Enquiry',
    description:
      'Click "Order on Instagram" to generate a pre-formatted message containing the saree name, product code, price, and link—then copy it with one tap.',
    icon: Copy,
  },
  {
    step: '04',
    title: 'Confirm on Instagram DM',
    description:
      'Open our Instagram Direct Message chat, paste your enquiry, and we will personally confirm availability and delivery details with you.',
    icon: Instagram,
  },
];

export default function HowToOrder() {
  useDocumentTitle(
    'How to Order | Vayana Kriti',
    'Simple 4-step guide to ordering Vayana Kriti sarees via Instagram Direct Message.'
  );

  return (
    <PageTransition>
      <section className="py-14 sm:py-22 bg-[#FAF8F3]">
        <div className="vk-container max-w-5xl">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <p className="text-micro-label text-[#151B8D] mb-3">Personal Concierge</p>
            <h1 className="text-section-editorial text-[#171932]">
              How to <em className="italic font-normal text-[#151B8D]">Order</em>
            </h1>
            <p className="text-base text-[#62678B] mt-3 leading-relaxed">
              {BRAND_CONFIG.policies.orderingNote}
            </p>
            <FloralDivider className="mt-6" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-14">
            {ORDER_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <ScrollReveal
                  key={item.step}
                  delay={idx * 0.08}
                  className="p-7 bg-[#F7F5F0] border border-[#D4A017]/35 rounded-[2px]"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-cinzel text-sm tracking-[0.2em] text-[#D4A017]">
                      STEP {item.step}
                    </span>
                    <div className="w-10 h-10 rounded-full border border-[#151B8D]/25 flex items-center justify-center text-[#151B8D]">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>
                  <h2 className="font-cormorant text-2xl sm:text-3xl text-[#171932]">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#62678B] mt-2.5 leading-relaxed">
                    {item.description}
                  </p>
                </ScrollReveal>
              );
            })}
          </div>

          <div className="mt-14 text-center">
            <Button to="/collections" variant="primary" size="lg">
              Start Exploring Sarees
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
