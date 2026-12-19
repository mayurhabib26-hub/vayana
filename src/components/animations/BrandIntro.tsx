import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { LOOM_THREAD_COLORS } from '../ui/BrandLogo';
import { LUXURY_EASE } from '../../utils/animations';

const INTRO_SESSION_KEY = 'vk_intro_seen_v1';

/**
 * Minimal Silk Ivory brand introduction on first session visit (1.35s total).
 * Sequence:
 * 1. Six colourful vertical threads appear sequentially
 * 2. Golden weaving thread travels horizontally between them
 * 3. Thin woven details appear
 * 4. Royal blue V & K fade into position
 * 5. Vayana Kriti wordmark appears beneath
 * 6. Smooth reveal to homepage
 */
export function BrandIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!visible) return;
    if (prefersReducedMotion) {
      setVisible(false);
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
      return;
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      } catch {
        // Ignore storage errors
      }
    }, 1450);

    return () => window.clearTimeout(timer);
  }, [visible, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="brand-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: LUXURY_EASE } }}
          className="fixed inset-0 z-[120] bg-[#FAF8F3] flex flex-col items-center justify-center px-6 select-none"
          aria-hidden="true"
        >
          <div className="w-[210px] sm:w-[240px]">
            <svg viewBox="0 0 180 120" fill="none" className="w-full h-auto">
              {/* Loom Rod */}
              <motion.line
                x1="72"
                y1="12"
                x2="112"
                y2="12"
                stroke="#3E2723"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
              />

              {/* 1. Six colourful vertical threads appearing one by one */}
              {LOOM_THREAD_COLORS.map((color, idx) => {
                const x = 80 + idx * 4.8;
                return (
                  <motion.line
                    key={color}
                    x1={x}
                    y1="10"
                    x2={x}
                    y2="104"
                    stroke={color}
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ duration: 0.32, delay: 0.06 * idx, ease: LUXURY_EASE }}
                  />
                );
              })}

              {/* 2. Golden thread travelling horizontally */}
              <motion.path
                d="M 60 52 C 60 39 74 42 78 58 H 106 C 117 69 130 82 146 70"
                stroke="#D4A017"
                strokeWidth="2.3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.35, ease: LUXURY_EASE }}
              />

              {/* 3. Thin woven horizontal bars & shuttle */}
              {[63, 69, 75].map((yPos, i) => (
                <motion.line
                  key={yPos}
                  x1="77"
                  y1={yPos}
                  x2="107"
                  y2={yPos}
                  stroke="#D4A017"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.22, delay: 0.52 + i * 0.05, ease: LUXURY_EASE }}
                />
              ))}

              <motion.g
                transform="translate(145, 70) rotate(-32)"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, delay: 0.62, ease: LUXURY_EASE }}
              >
                <path d="M 0 0 C 7 -7 16 -7 23 0 C 16 7 7 7 0 0 Z" fill="#D4A017" />
                <ellipse cx="11.5" cy="0" rx="4.5" ry="1.9" fill="#FAF8F3" />
              </motion.g>

              {/* 4. Royal Indigo V and K fade into position */}
              <motion.path
                d="M 24 24 H 46 V 27 C 41 28 40 30 42 36 L 59 84 L 74 35 C 76 29 74 28 69 27 V 24 H 85 V 27 C 81 28 79 31 77 37 L 58 96 H 53 L 31 36 C 28 29 27 28 24 27 V 24 Z"
                fill="#151B8D"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.68, ease: LUXURY_EASE }}
              />
              <motion.path
                d="M 97 24 H 116 V 27 C 112 28 111 30 111 36 V 58 L 136 33 C 140 29 139 27 134 27 V 24 H 154 V 27 C 148 28 145 30 140 35 L 118 57 L 146 88 C 150 92 153 93 158 93 V 96 H 134 V 93 C 138 93 139 91 135 86 L 111 60 V 86 C 111 91 112 93 116 93 V 96 H 97 V 93 C 101 93 102 91 102 86 V 36 C 102 30 101 28 97 27 V 24 Z"
                fill="#151B8D"
                initial={{ opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: 0.68, ease: LUXURY_EASE }}
              />
            </svg>
          </div>

          {/* 5. Vayana Kriti wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.85, ease: LUXURY_EASE }}
            className="text-center mt-2"
          >
            <p className="font-cinzel text-xl sm:text-2xl tracking-[0.22em] text-[#151B8D] uppercase font-semibold">
              Vayana Kriti
            </p>
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#62678B] mt-1.5">
              Threads • Stories • India
            </p>
          </motion.div>

          <button
            type="button"
            onClick={() => {
              setVisible(false);
              try {
                window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
              } catch {
                // Ignore
              }
            }}
            className="mt-8 text-[11px] uppercase tracking-[0.2em] text-[#62678B] hover:text-[#151B8D] transition-colors"
          >
            Enter
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
