import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Pause, Play } from 'lucide-react';
import { INSTAGRAM_GALLERY_POSTS, type GalleryPost } from '../../data/gallery';
import { ScrollReveal } from '../animations/ScrollReveal';
import { FloralDivider } from '../ui/FloralDivider';
import { Button } from '../ui/Button';
import { getInstagramDmTarget } from '../../utils/instagram';
import { cn } from '../../utils/cn';

function GalleryTile({ post }: { post: GalleryPost }) {
  return (
    <Link
      to={`/product/${post.productSlug}`}
      className={cn(
        'group relative shrink-0 overflow-hidden rounded-[2px] border border-[#D4A017]/30 bg-[#F2EBDD] block',
        post.aspect === 'portrait'
          ? 'w-[220px] sm:w-[260px] aspect-[3/4]'
          : 'w-[240px] sm:w-[280px] aspect-square'
      )}
    >
      <img
        src={post.image}
        alt={post.caption}
        loading="lazy"
        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* Soft Royal Indigo overlay on hover */}
      <div className="absolute inset-0 bg-[#151B8D]/65 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col items-center justify-center p-5 text-center text-[#FAF8F3]">
        <div className="w-10 h-10 rounded-full border border-[#D4A017] flex items-center justify-center mb-3">
          <Instagram className="w-4 h-4 text-[#FAF8F3]" />
        </div>
        <p className="text-xs leading-relaxed line-clamp-3">{post.caption}</p>
        <span className="mt-3 text-[10px] uppercase tracking-[0.2em] text-[#E4AE22]">
          View Saree
        </span>
      </div>
    </Link>
  );
}

export function InstagramGallery() {
  const [paused, setPaused] = useState(false);
  const { profileUrl } = getInstagramDmTarget();

  const rowOne = INSTAGRAM_GALLERY_POSTS.slice(0, 5);
  const rowTwo = INSTAGRAM_GALLERY_POSTS.slice(5, 10);

  return (
    <section className="py-16 md:py-28 bg-[#FAF8F3] overflow-hidden">
      <div className="vk-container">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <p className="text-micro-label text-[#151B8D] mb-3">@vayanakriti</p>
          <h2 className="text-section-editorial text-[#171932]">
            The Vayana Kriti <em className="italic font-normal text-[#151B8D]">Diaries</em>
          </h2>
          <p className="text-base text-[#62678B] mt-3">
            Discover our latest drapes, styling inspiration and everyday celebrations.
          </p>
          <FloralDivider className="mt-5" />
        </ScrollReveal>
      </div>

      {/* Two subtly offset editorial rows using Magic UI Marquee pattern */}
      <div
        className="mt-12 space-y-5"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Row 1 */}
        <div className="flex overflow-hidden [--duration:46s] [--gap:1.25rem]">
          {[0, 1].map((dup) => (
            <div
              key={`r1-${dup}`}
              aria-hidden={dup === 1}
              style={{ animationPlayState: paused ? 'paused' : 'running' }}
              className="flex shrink-0 items-center gap-5 animate-vk-marquee motion-reduce:animate-none pr-5"
            >
              {rowOne.map((post) => (
                <GalleryTile key={`r1-${dup}-${post.id}`} post={post} />
              ))}
            </div>
          ))}
        </div>

        {/* Row 2 (hidden on smallest phones for clean density, visible sm+) */}
        <div className="hidden sm:flex overflow-hidden [--duration:52s] [--gap:1.25rem]">
          {[0, 1].map((dup) => (
            <div
              key={`r2-${dup}`}
              aria-hidden={dup === 1}
              style={{ animationPlayState: paused ? 'paused' : 'running' }}
              className="flex shrink-0 items-center gap-5 animate-vk-marquee-reverse motion-reduce:animate-none pr-5"
            >
              {rowTwo.map((post) => (
                <GalleryTile key={`r2-${dup}-${post.id}`} post={post} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Controls & Follow CTA */}
      <div className="vk-container mt-10 flex flex-wrap items-center justify-center gap-4">
        <Button
          href={profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="primary"
          size="lg"
        >
          Follow Us on Instagram
          <ArrowUpRight className="w-4 h-4 text-[#E4AE22]" />
        </Button>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Resume gallery stream' : 'Pause gallery stream'}
          className="inline-flex items-center gap-2 px-4 py-3 min-h-[46px] border border-[#151B8D]/25 text-xs uppercase tracking-[0.16em] text-[#171932] hover:border-[#151B8D] rounded-[2px] transition-colors"
        >
          {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>
    </section>
  );
}
