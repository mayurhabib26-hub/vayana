import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Eye, Heart } from 'lucide-react';
import type { Product } from '../../types/product';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice } from '../../utils/formatPrice';
import { LUXURY_EASE } from '../../utils/animations';
import { cn } from '../../utils/cn';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { isWishlisted, toggleWishlist, openQuickView } = useWishlist();
  const [hovered, setHovered] = useState(false);

  const saved = isWishlisted(product.id);
  const primaryImage = product.images[0];
  const detailImage = product.images[1] || product.images[0];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.08, 0.48),
        ease: LUXURY_EASE,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative flex flex-col"
    >
      {/* 3:4 Portrait Image Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2EBDD] rounded-[2px]">
        <Link
          to={`/product/${product.slug}`}
          className="block w-full h-full relative"
          aria-label={`View ${product.name} ${product.color} ${product.fabric} saree`}
        >
          {/* Main image */}
          <img
            src={primaryImage}
            alt={`${product.name} — ${product.color} ${product.fabric} Saree`}
            loading="lazy"
            className={cn(
              'w-full h-full object-cover object-top transition-all duration-[650ms] ease-out',
              hovered ? 'scale-105' : 'scale-100',
              hovered && detailImage !== primaryImage ? 'opacity-0' : 'opacity-100'
            )}
          />

          {/* Secondary fabric detail image crossfades on hover */}
          {detailImage !== primaryImage && (
            <img
              src={detailImage}
              alt={`${product.name} fabric close-up`}
              loading="lazy"
              className={cn(
                'absolute inset-0 w-full h-full object-cover object-center transition-all duration-[650ms] ease-out',
                hovered ? 'opacity-100 scale-105' : 'opacity-0 scale-100'
              )}
            />
          )}
        </Link>

        {/* Wishlist Heart */}
        <motion.button
          type="button"
          whileTap={{ scale: 0.84 }}
          animate={saved ? { scale: [1, 1.22, 1] } : { scale: 1 }}
          transition={{ duration: 0.35, ease: LUXURY_EASE }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.id, product.name);
          }}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#FAF8F3]/90 backdrop-blur-[2px] border border-[#D4A017]/30 flex items-center justify-center text-[#171932] hover:border-[#151B8D] transition-colors"
        >
          <Heart
            className={cn(
              'w-4 h-4 transition-colors duration-300',
              saved ? 'fill-[#C2185B] text-[#C2185B]' : 'text-[#171932]'
            )}
          />
        </motion.button>

        {/* New arrival subtle badge */}
        {product.isNewArrival && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1 bg-[#FAF8F3]/92 border border-[#D4A017]/40 text-[10px] uppercase tracking-[0.18em] text-[#151B8D] font-medium">
            New
          </span>
        )}

        {/* Quick View slide-up bar (accessible on touch & desktop) */}
        <div
          className={cn(
            'absolute inset-x-3 bottom-3 z-10 transition-all duration-300',
            'md:opacity-0 md:translate-y-2 md:group-hover:opacity-100 md:group-hover:translate-y-0',
            'opacity-100 translate-y-0'
          )}
        >
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              openQuickView(product);
            }}
            className="w-full py-2.5 px-3 min-h-[40px] bg-[#FAF8F3]/95 hover:bg-[#151B8D] text-[#171932] hover:text-[#FAF8F3] border border-[#D4A017]/45 text-[11px] uppercase tracking-[0.18em] font-medium inline-flex items-center justify-center gap-2 transition-colors rounded-[2px]"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick View
          </button>
        </div>
      </div>

      {/* Minimal editorial product metadata */}
      <div className="pt-3.5 pb-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#62678B]">
            {product.productCode}
          </span>
          <span className="text-[11px] text-[#62678B]">{product.fabric}</span>
        </div>

        <Link to={`/product/${product.slug}`} className="inline-block mt-1 group/title">
          <h3 className="font-cormorant text-[22px] sm:text-[25px] leading-snug text-[#171932] group-hover:text-[#151B8D] transition-colors">
            {product.name}
          </h3>
          <span
            aria-hidden="true"
            className="block h-[1px] bg-[#D4A017] transition-all duration-500 ease-out w-0 group-hover:w-full"
          />
        </Link>

        <div className="flex items-center justify-between gap-2 mt-1">
          <p className="text-xs sm:text-sm text-[#62678B]">
            {product.color} {product.fabric}
          </p>
          <p className="text-sm sm:text-base font-medium text-[#171932]">
            {formatPrice(product.price)}
          </p>
        </div>
      </div>
    </motion.article>
  );
}
