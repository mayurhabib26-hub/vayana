import { motion } from 'motion/react';
import { LUXURY_EASE } from '../../utils/animations';
import { cn } from '../../utils/cn';

/**
 * Delicate botanical floral vine inspired by the upper-right motif on the Vayana Kriti card.
 */
export function BotanicalAccent({
  className,
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <motion.svg
      initial={{ opacity: 0 }}
      animate={{ opacity: 0.82 }}
      transition={{ duration: 1.1, delay: 0.3, ease: LUXURY_EASE }}
      viewBox="0 0 180 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('pointer-events-none select-none', flip && '-scale-x-100', className)}
      aria-hidden="true"
    >
      {/* Main delicate stem */}
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: LUXURY_EASE }}
        d="M 8 10 C 44 26, 86 50, 146 98"
        stroke="#4F6B56"
        strokeOpacity="0.45"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, delay: 0.15, ease: LUXURY_EASE }}
        d="M 52 34 C 72 22, 92 18, 118 22"
        stroke="#4F6B56"
        strokeOpacity="0.4"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.1, delay: 0.25, ease: LUXURY_EASE }}
        d="M 84 52 C 74 72, 74 90, 88 108"
        stroke="#4F6B56"
        strokeOpacity="0.4"
        strokeWidth="1"
        strokeLinecap="round"
      />

      {/* Leaves */}
      <path d="M 38 25 C 44 13, 55 15, 50 28 C 44 29, 40 28, 38 25 Z" fill="#5D7B63" fillOpacity="0.32" />
      <path d="M 70 43 C 80 33, 90 36, 83 47 C 77 48, 72 46, 70 43 Z" fill="#5D7B63" fillOpacity="0.35" />
      <path d="M 102 63 C 114 55, 122 60, 113 70 C 107 70, 104 67, 102 63 Z" fill="#5D7B63" fillOpacity="0.3" />
      <path d="M 81 74 C 69 78, 69 89, 80 86 C 84 82, 83 78, 81 74 Z" fill="#5D7B63" fillOpacity="0.28" />

      {/* Dusty Rose / Rani Pink flower buds */}
      <circle cx="122" cy="22" r="4.5" fill="#C2185B" fillOpacity="0.32" />
      <circle cx="122" cy="22" r="2.2" fill="#D4A017" fillOpacity="0.55" />
      <circle cx="149" cy="100" r="5" fill="#C2185B" fillOpacity="0.36" />
      <circle cx="149" cy="100" r="2.3" fill="#D4A017" fillOpacity="0.6" />
      <circle cx="90" cy="111" r="4" fill="#E87524" fillOpacity="0.34" />
    </motion.svg>
  );
}

/**
 * Corner diamond embroidery ornament inspired by top-left of the Vayana Kriti card.
 */
export function EmbroideryCorner({ className }: { className?: string }) {
  const jewelColors = ['#D4A017', '#C2185B', '#007F79', '#151B8D', '#E87524'];
  return (
    <svg
      viewBox="0 0 110 110"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('pointer-events-none select-none', className)}
      aria-hidden="true"
    >
      {/* Top horizontal diamond chain */}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 14 + i * 20;
        return (
          <g key={`h-${i}`} transform={`translate(${x}, 14)`}>
            <path d="M 0 -5 L 5 0 L 0 5 L -5 0 Z" stroke="#D4A017" strokeWidth="0.9" fill="none" />
            <circle cx="0" cy="0" r="1.7" fill={jewelColors[i % jewelColors.length]} />
          </g>
        );
      })}
      {/* Left vertical diamond chain */}
      {[1, 2, 3, 4].map((i) => {
        const y = 14 + i * 20;
        return (
          <g key={`v-${i}`} transform={`translate(14, ${y})`}>
            <path d="M 0 -5 L 5 0 L 0 5 L -5 0 Z" stroke="#D4A017" strokeWidth="0.9" fill="none" />
            <circle cx="0" cy="0" r="1.7" fill={jewelColors[(i + 1) % jewelColors.length]} />
          </g>
        );
      })}
    </svg>
  );
}
