import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { OCCASIONS } from '../../data/occasions';
import { ScrollReveal } from '../animations/ScrollReveal';
import { FloralDivider } from '../ui/FloralDivider';
import type { OccasionItem } from '../../types/product';

function OccasionTile({ item, className }: { item: OccasionItem; className?: string }) {
  return (
    <Link
      to={`/collections?occasion=${encodeURIComponent(item.filterKey)}`}
      className={`group relative overflow-hidden rounded-[2px] border border-[#D4A017]/35 block bg-[#0B104F] ${className ?? ''}`}
    >
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B104F]/85 via-[#0B104F]/20 to-transparent" />

      <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7 text-[#FAF8F3] flex items-end justify-between gap-4">
        <div className="transition-transform duration-500 ease-out group-hover:-translate-y-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#E4AE22]">
            Curated Edit
          </p>
          <h3 className="font-cormorant text-2xl sm:text-3xl lg:text-[34px] leading-tight mt-1">
            {item.title}
          </h3>
          <p className="text-xs sm:text-sm text-[#FAF8F3]/80 mt-1">{item.subtitle}</p>
          <span
            aria-hidden="true"
            className="block h-[1px] bg-[#D4A017] mt-3 w-0 group-hover:w-24 transition-all duration-500 ease-out"
          />
        </div>

        <span className="w-10 h-10 rounded-full border border-[#D4A017]/60 bg-[#FAF8F3]/10 backdrop-blur-[2px] flex items-center justify-center shrink-0 text-[#E4AE22] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
          <ArrowUpRight className="w-4 h-4" />
        </span>
      </div>
    </Link>
  );
}

/**
 * Magic UI Bento Grid inspired editorial composition on Warm Champagne (#F2EBDD).
 * Desktop: 1 tall left portrait, 2 stacked centre landscapes, 1 tall right portrait.
 */
export function OccasionGrid() {
  const wedding = OCCASIONS.find((o) => o.layout === 'tall-left')!;
  const festive = OCCASIONS.find((o) => o.layout === 'landscape-top')!;
  const everyday = OCCASIONS.find((o) => o.layout === 'landscape-bottom')!;
  const evening = OCCASIONS.find((o) => o.layout === 'tall-right')!;

  return (
    <section className="py-16 md:py-28 bg-[#F2EBDD]">
      <div className="vk-container">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <p className="text-micro-label text-[#151B8D] mb-3">Shop By Occasion</p>
          <h2 className="text-section-editorial text-[#171932]">
            A Drape for <em className="italic font-normal text-[#151B8D]">Every Occasion</em>
          </h2>
          <FloralDivider className="mt-5" />
        </ScrollReveal>

        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 lg:h-[620px]">
          {/* Left tall portrait */}
          <OccasionTile
            item={wedding}
            className="lg:col-span-4 aspect-[3/4] lg:aspect-auto lg:h-full"
          />

          {/* Centre 2 stacked landscape tiles */}
          <div className="lg:col-span-4 grid grid-rows-2 gap-4 sm:gap-5">
            <OccasionTile item={festive} className="aspect-[16/11] lg:aspect-auto lg:h-full" />
            <OccasionTile item={everyday} className="aspect-[16/11] lg:aspect-auto lg:h-full" />
          </div>

          {/* Right tall portrait */}
          <OccasionTile
            item={evening}
            className="lg:col-span-4 aspect-[3/4] lg:aspect-auto lg:h-full"
          />
        </div>
      </div>
    </section>
  );
}
