import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { cn } from '../../utils/cn';

/**
 * Signature golden thread connecting sections along the homepage.
 * Progressively draws itself as the user scrolls past the transition band.
 */
export function GoldThreadConnector({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 88%', 'end 35%'],
  });
  const pathLength = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  return (
    <div ref={ref} className={cn('relative w-full h-16 md:h-24 overflow-hidden pointer-events-none', className)} aria-hidden="true">
      <svg
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
        className="w-full h-full"
        fill="none"
      >
        <motion.path
          d="M 120 0 C 260 65, 480 20, 600 50 C 720 80, 940 35, 1080 100"
          stroke="#D4A017"
          strokeWidth="1.25"
          strokeLinecap="round"
          style={{ pathLength }}
        />
        <motion.circle
          cx="600"
          cy="50"
          r="3.2"
          fill="#D4A017"
          style={{ opacity: pathLength }}
        />
      </svg>
    </div>
  );
}
