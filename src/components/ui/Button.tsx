import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { cn } from '../../utils/cn';
import { LUXURY_EASE } from '../../utils/animations';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'gold' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
  onClick?: (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  magnetic?: boolean;
  ariaLabel?: string;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  to,
  href,
  target,
  rel,
  onClick,
  type = 'button',
  disabled = false,
  className,
  magnetic = true,
  ariaLabel,
}: ButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!magnetic || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    // Maximum 3px magnetic movement on desktop as specified
    setOffset({ x: relX * 6, y: relY * 6 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses = {
    primary:
      'bg-[#151B8D] text-[#FAF8F3] border border-[#151B8D] hover:bg-[#0B104F] hover:border-[#0B104F]',
    secondary:
      'bg-transparent text-[#151B8D] border border-[#151B8D]/55 hover:border-[#151B8D] relative group',
    gold:
      'bg-[#D4A017] text-[#0B104F] border border-[#D4A017] hover:bg-[#E4AE22]',
    ghost:
      'bg-transparent text-[#FAF8F3] border border-[#FAF8F3]/45 hover:border-[#D4A017] hover:text-[#FAF8F3]',
  }[variant];

  const sizeClasses = {
    sm: 'px-4 py-2.5 text-[11px] min-h-[40px]',
    md: 'px-6 py-3.5 text-xs min-h-[44px]',
    lg: 'px-8 py-4 text-xs min-h-[48px]',
  }[size];

  const baseClass = cn(
    'inline-flex items-center justify-center gap-2.5 uppercase tracking-[0.18em] font-medium rounded-[2px] transition-colors duration-300 select-none focus-visible:outline-2 focus-visible:outline-[#D4A017]',
    variantClasses,
    sizeClasses,
    disabled && 'opacity-50 pointer-events-none',
    className
  );

  const innerContent = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2.5">{children}</span>
      {variant === 'secondary' && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#D4A017] transition-all duration-500 ease-out group-hover:w-full"
        />
      )}
    </>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      whileHover={disabled ? undefined : { y: -2 }}
      transition={{ duration: 0.25, ease: LUXURY_EASE }}
      className="inline-block"
    >
      {to ? (
        <Link to={to} onClick={onClick} className={baseClass} aria-label={ariaLabel}>
          {innerContent}
        </Link>
      ) : href ? (
        <a
          href={href}
          target={target}
          rel={rel}
          onClick={onClick}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          disabled={disabled}
          onClick={onClick}
          className={baseClass}
          aria-label={ariaLabel}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
