import { motion } from 'motion/react';
import { LUXURY_EASE } from '../../utils/animations';
import { cn } from '../../utils/cn';

interface TextAnimateProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  delay?: number;
  stagger?: number;
  mode?: 'word' | 'line';
}

/**
 * Magic UI Text Animate inspired word-by-word masked reveal.
 */
export function TextAnimate({
  text,
  as: Tag = 'h2',
  className,
  delay = 0,
  stagger = 0.08,
  mode = 'word',
}: TextAnimateProps) {
  const segments = mode === 'line' ? text.split('\n') : text.split(' ');

  return (
    <Tag className={cn('overflow-hidden', className)}>
      {segments.map((segment, index) => (
        <span
          key={`${segment}-${index}`}
          className={cn('inline-block overflow-hidden align-bottom', mode === 'line' ? 'block' : 'mr-[0.26em]')}
        >
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            whileInView={{ y: '0%', opacity: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.75,
              delay: delay + index * stagger,
              ease: LUXURY_EASE,
            }}
          >
            {segment}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
