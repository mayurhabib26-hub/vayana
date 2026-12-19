import { useState, type MouseEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { LUXURY_EASE } from '../../utils/animations';
import { cn } from '../../utils/cn';

interface LensProps {
  children: ReactNode;
  zoomFactor?: number;
  lensSize?: number;
  className?: string;
}

/**
 * Magic UI Lens inspired interactive fabric magnifier for inspecting zari & textile weaves.
 */
export function Lens({
  children,
  zoomFactor = 2.0,
  lensSize = 160,
  className,
}: LensProps) {
  const [isHovering, setIsHovering] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onMouseMove={handleMouseMove}
      className={cn('relative overflow-hidden select-none', className)}
    >
      {children}

      <AnimatePresence>
        {isHovering && (
          <motion.div
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.2, ease: LUXURY_EASE }}
            style={{
              position: 'absolute',
              inset: 0,
              pointerEvents: 'none',
              maskImage: `radial-gradient(circle ${lensSize / 2}px at ${mousePos.x}px ${mousePos.y}px, black 98%, transparent 100%)`,
              WebkitMaskImage: `radial-gradient(circle ${lensSize / 2}px at ${mousePos.x}px ${mousePos.y}px, black 98%, transparent 100%)`,
              transformOrigin: `${mousePos.x}px ${mousePos.y}px`,
            }}
            className="hidden md:block z-20"
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                transform: `scale(${zoomFactor})`,
                transformOrigin: `${mousePos.x}px ${mousePos.y}px`,
              }}
            >
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle gold lens ring indicator on desktop */}
      {isHovering && (
        <div
          aria-hidden="true"
          style={{
            width: lensSize,
            height: lensSize,
            left: mousePos.x - lensSize / 2,
            top: mousePos.y - lensSize / 2,
          }}
          className="hidden md:block pointer-events-none absolute z-30 rounded-full border border-[#D4A017]/80 shadow-[0_0_24px_rgba(11,16,79,0.2)]"
        />
      )}
    </div>
  );
}
