import { motion } from 'motion/react';
import { LUXURY_EASE } from '../../utils/animations';
import { cn } from '../../utils/cn';

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  yOffset?: number;
}

/**
 * Magic UI Blur Fade inspired component for product cards and editorial blocks.
 */
export function BlurFade({
  children,
  className,
  delay = 0,
  duration = 0.65,
  yOffset = 18,
}: BlurFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration,
        delay,
        ease: LUXURY_EASE,
      }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
