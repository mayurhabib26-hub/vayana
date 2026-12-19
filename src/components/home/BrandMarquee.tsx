import { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { EightPetalFlower } from '../ui/BrandLogo';
import { cn } from '../../utils/cn';

const MARQUEE_PHRASES = [
  'THREADS • STORIES • INDIA',
  'EXPLORING • CELEBRATING • PRESERVING',
  'THE VAYANA KRITI COLLECTION',
  'TIMELESS INDIAN DRAPES',
];

/**
 * Slim Royal Indigo Magic UI-inspired marquee with custom floral separators & pause controls.
 */
export function BrandMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section
      aria-label="Vayana Kriti signature statements"
      className="relative bg-[#151B8D] text-[#FAF8F3] border-y border-[#D4A017]/65 h-[60px] sm:h-[64px] flex items-center overflow-hidden"
    >
      <div
        className="group flex overflow-hidden [--duration:36s] [--gap:2.5rem] w-full pr-14"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {[0, 1].map((dup) => (
          <div
            key={dup}
            aria-hidden={dup === 1}
            style={{ animationPlayState: paused ? 'paused' : 'running' }}
            className={cn(
              'flex shrink-0 items-center justify-around gap-[var(--gap)] animate-vk-marquee',
              'motion-reduce:animate-none'
            )}
          >
            {MARQUEE_PHRASES.map((phrase) => (
              <div key={`${dup}-${phrase}`} className="flex items-center gap-8 sm:gap-10 shrink-0">
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.24em] font-medium whitespace-nowrap">
                  {phrase}
                </span>
                <EightPetalFlower size={18} className="shrink-0" />
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* Accessible Pause / Play Control */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Resume marquee animation' : 'Pause marquee animation'}
        className="absolute right-3 sm:right-5 z-10 w-9 h-9 rounded-full bg-[#0B104F]/90 border border-[#D4A017]/50 text-[#FAF8F3] hover:text-[#E4AE22] flex items-center justify-center transition-colors"
      >
        {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
      </button>
    </section>
  );
}
