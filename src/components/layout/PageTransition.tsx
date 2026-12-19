import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { PAGE_TRANSITION } from '../../utils/animations';

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={PAGE_TRANSITION}
    >
      {children}
    </motion.div>
  );
}
