import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { LUXURY_EASE } from '../../utils/animations';
import { cn } from '../../utils/cn';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  className,
  delay = 0,
  yOffset = 40,
}: ScrollRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.8,
        delay,
        ease: LUXURY_EASE,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
