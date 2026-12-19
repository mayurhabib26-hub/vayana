import { motion } from 'motion/react';
import { EightPetalFlower } from './BrandLogo';
import { LUXURY_EASE } from '../../utils/animations';
import { cn } from '../../utils/cn';

interface FloralDividerProps {
  className?: string;
  tone?: 'dark' | 'light';
  maxWidthClass?: string;
}

export function FloralDivider({
  className,
  tone = 'dark',
  maxWidthClass = 'max-w-[260px]',
}: FloralDividerProps) {
  const lineColor = tone === 'light' ? 'bg-[#D4A017]/60' : 'bg-[#D4A017]/70';

  return (
    <motion.div
      initial={{ opacity: 0, scaleX: 0.7 }}
      whileInView={{ opacity: 1, scaleX: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.8, ease: LUXURY_EASE }}
      className={cn('flex items-center justify-center gap-3 w-full mx-auto', maxWidthClass, className)}
    >
      <span className={cn('h-px flex-1 origin-right', lineColor)} />
      <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
      <EightPetalFlower size={22} />
      <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />
      <span className={cn('h-px flex-1 origin-left', lineColor)} />
    </motion.div>
  );
}
