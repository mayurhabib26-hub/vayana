import { cn } from '../../utils/cn';

interface BrandLogoProps {
  variant?: 'monogram' | 'wordmark' | 'full';
  tone?: 'dark' | 'light';
  className?: string;
}

export const LOOM_THREAD_COLORS = [
  '#E4AE22', // Golden Yellow
  '#E87524', // Saffron Orange
  '#C2185B', // Rani Pink
  '#79358C', // Weave Purple
  '#137C9E', // Textile Blue
  '#007F79', // Peacock Teal
] as const;

/**
 * Clean vector reconstruction of the official Vayana Kriti VK monogram & wordmark,
 * preserving the royal indigo serif V & K, 6 vertical loom threads, horizontal golden
 * shuttle weave, and eight-petal flower emblem.
 */
export function VKMonogram({
  tone = 'dark',
  className,
}: {
  tone?: 'dark' | 'light';
  className?: string;
}) {
  const letterColor = tone === 'light' ? '#FAF8F3' : '#151B8D';
  const rodColor = tone === 'light' ? '#D4A017' : '#3E2723';
  const goldColor = '#D4A017';

  return (
    <svg
      viewBox="0 0 180 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('select-none', className)}
      aria-label="Vayana Kriti Monogram"
    >
      {/* Subtle circular compass arc */}
      <path
        d="M 42 78 A 54 54 0 0 0 132 82"
        stroke={letterColor}
        strokeOpacity="0.22"
        strokeWidth="0.9"
      />

      {/* Left Royal Serif V */}
      <path
        d="M 24 24 H 46 V 27 C 41 28 40 30 42 36 L 59 84 L 74 35 C 76 29 74 28 69 27 V 24 H 85 V 27 C 81 28 79 31 77 37 L 58 96 H 53 L 31 36 C 28 29 27 28 24 27 V 24 Z"
        fill={letterColor}
      />

      {/* Right Royal Serif K */}
      <path
        d="M 97 24 H 116 V 27 C 112 28 111 30 111 36 V 58 L 136 33 C 140 29 139 27 134 27 V 24 H 154 V 27 C 148 28 145 30 140 35 L 118 57 L 146 88 C 150 92 153 93 158 93 V 96 H 134 V 93 C 138 93 139 91 135 86 L 111 60 V 86 C 111 91 112 93 116 93 V 96 H 97 V 93 C 101 93 102 91 102 86 V 36 C 102 30 101 28 97 27 V 24 Z"
        fill={letterColor}
      />

      {/* Loom Rod */}
      <line x1="72" y1="12" x2="112" y2="12" stroke={rodColor} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="71" cy="12" r="2.6" fill={rodColor} />
      <circle cx="113" cy="12" r="2.6" fill={rodColor} />

      {/* 6 Vertical Loom Threads */}
      {LOOM_THREAD_COLORS.map((color, idx) => {
        const x = 80 + idx * 4.8;
        return (
          <g key={color}>
            <line x1={x} y1="9" x2={x} y2="104" stroke={color} strokeWidth="2.1" strokeLinecap="round" />
            <circle cx={x} cy="12" r="1.4" fill={color} />
          </g>
        );
      })}

      {/* Golden Horizontal Weaving Thread & Shuttle */}
      <path
        d="M 60 52 C 60 39 74 42 78 58 H 106 C 117 69 130 82 146 70"
        stroke={goldColor}
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      {/* Interwoven weft bars */}
      <line x1="77" y1="63" x2="107" y2="63" stroke={goldColor} strokeWidth="2.1" strokeLinecap="round" />
      <line x1="77" y1="69" x2="107" y2="69" stroke={goldColor} strokeWidth="2.1" strokeLinecap="round" />
      <line x1="77" y1="75" x2="107" y2="75" stroke={goldColor} strokeWidth="2.1" strokeLinecap="round" />

      {/* Alternating warp weave highlights over gold weft */}
      <rect x="79.1" y="56.5" width="1.9" height="3" fill={LOOM_THREAD_COLORS[0]} />
      <rect x="88.7" y="56.5" width="1.9" height="3" fill={LOOM_THREAD_COLORS[2]} />
      <rect x="98.3" y="56.5" width="1.9" height="3" fill={LOOM_THREAD_COLORS[4]} />
      <rect x="83.9" y="61.5" width="1.9" height="3" fill={LOOM_THREAD_COLORS[1]} />
      <rect x="93.5" y="61.5" width="1.9" height="3" fill={LOOM_THREAD_COLORS[3]} />
      <rect x="103.1" y="61.5" width="1.9" height="3" fill={LOOM_THREAD_COLORS[5]} />
      <rect x="79.1" y="67.5" width="1.9" height="3" fill={LOOM_THREAD_COLORS[0]} />
      <rect x="88.7" y="67.5" width="1.9" height="3" fill={LOOM_THREAD_COLORS[2]} />
      <rect x="98.3" y="67.5" width="1.9" height="3" fill={LOOM_THREAD_COLORS[4]} />

      {/* Golden Weaving Shuttle */}
      <g transform="translate(145, 70) rotate(-32)">
        <path
          d="M 0 0 C 7 -7 16 -7 23 0 C 16 7 7 7 0 0 Z"
          fill={goldColor}
        />
        <ellipse cx="11.5" cy="0" rx="4.5" ry="1.9" fill={tone === 'light' ? '#0B104F' : '#FAF8F3'} />
      </g>
    </svg>
  );
}

/**
 * Eight-petal multicoloured flower emblem inspired by the Vayana Kriti logo.
 */
export function EightPetalFlower({
  size = 24,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const petalColors = [
    '#C2185B', // Top - Rani Pink
    '#E87524', // Top Right - Saffron
    '#E4AE22', // Right - Gold
    '#007F79', // Bottom Right - Peacock Teal
    '#137C9E', // Bottom - Textile Blue
    '#151B8D', // Bottom Left - Royal Indigo
    '#79358C', // Left - Weave Purple
    '#D4A017', // Top Left - Thread Gold
  ];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {petalColors.map((color, index) => (
        <g key={color} transform={`rotate(${index * 45} 20 20)`}>
          <path
            d="M 20 3 C 22.8 8.5 22.8 14 20 17.2 C 17.2 14 17.2 8.5 20 3 Z"
            fill={color}
          />
        </g>
      ))}
      <circle cx="20" cy="20" r="2.6" fill="#D4A017" />
      <circle cx="20" cy="20" r="1.1" fill="#FAF8F3" />
    </svg>
  );
}

export function BrandLogo({ variant = 'wordmark', tone = 'dark', className }: BrandLogoProps) {
  const textColor = tone === 'light' ? 'text-[#FAF8F3]' : 'text-[#151B8D]';
  const subTextColor = tone === 'light' ? 'text-[#FAF8F3]/85' : 'text-[#151B8D]/85';

  if (variant === 'monogram') {
    return <VKMonogram tone={tone} className={cn('h-11 w-auto', className)} />;
  }

  return (
    <div className={cn('inline-flex flex-col items-center text-center select-none', className)}>
      <VKMonogram tone={tone} className={variant === 'full' ? 'h-20 w-auto mb-1' : 'h-10 w-auto'} />
      <span
        className={cn(
          'font-cinzel tracking-[0.14em] uppercase font-semibold leading-none',
          variant === 'full' ? 'text-2xl sm:text-3xl mt-1' : 'text-sm sm:text-base mt-0.5',
          textColor
        )}
      >
        Vayana Kriti
      </span>
      {variant === 'full' && (
        <>
          <div className="flex items-center gap-3 my-2.5 w-full max-w-[260px]">
            <span className="h-px flex-1 bg-[#D4A017]/75" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
            <EightPetalFlower size={22} />
            <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
            <span className="h-px flex-1 bg-[#D4A017]/75" />
          </div>
          <span className={cn('text-[11px] uppercase tracking-[0.26em] font-medium', subTextColor)}>
            Threads • Stories • India
          </span>
          <span className={cn('font-cormorant italic text-sm mt-1', subTextColor)}>
            Exploring. Celebrating. Preserving.
          </span>
        </>
      )}
    </div>
  );
}
