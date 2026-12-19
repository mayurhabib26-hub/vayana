import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { cn } from '../../utils/cn';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'lazy' | 'eager';
}

/**
 * Subtle -5% to 5% vertical parallax image container.
 */
export function ParallaxImage({
  src,
  alt,
  className,
  imgClassName,
  loading = 'lazy',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div ref={containerRef} className={cn('overflow-hidden relative', className)}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        style={{ y }}
        className={cn('w-full h-[112%] -top-[6%] relative object-cover', imgClassName)}
      />
    </div>
  );
}
