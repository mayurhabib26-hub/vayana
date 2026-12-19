import type { Transition, Variants } from 'motion/react';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const LUXURY_TRANSITION: Transition = {
  duration: 0.8,
  ease: LUXURY_EASE,
};

export const PAGE_TRANSITION: Transition = {
  duration: 0.45,
  ease: LUXURY_EASE,
};

export const sectionRevealVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: LUXURY_EASE,
    },
  },
};

export const staggerGridVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

export const fadeUpCardVariants: Variants = {
  hidden: { opacity: 0, y: 24, filter: 'blur(6px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: LUXURY_EASE,
    },
  },
};

export const modalBackdropVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.28, ease: LUXURY_EASE } },
  exit: { opacity: 0, transition: { duration: 0.22, ease: LUXURY_EASE } },
};

export const modalPanelVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.38, ease: LUXURY_EASE } },
  exit: { opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.24, ease: LUXURY_EASE } },
};
