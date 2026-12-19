import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../../hooks/useWishlist';
import { PRODUCTS } from '../../data/products';
import { formatPrice } from '../../utils/formatPrice';
import { LUXURY_EASE, modalBackdropVariants } from '../../utils/animations';
import { EightPetalFlower } from './BrandLogo';

const SUGGESTED_TERMS = ['Royal Blue', 'Banarasi', 'Organza', 'Cotton', 'Wedding', 'Gold'];

export function SearchOverlay() {
  const { isSearchOpen, closeSearch } = useWishlist();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isSearchOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', handleKey);
    const t = window.setTimeout(() => inputRef.current?.focus(), 80);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.clearTimeout(t);
    };
  }, [isSearchOpen, closeSearch]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.productCode.toLowerCase().includes(trimmed) ||
        p.fabric.toLowerCase().includes(trimmed) ||
        p.color.toLowerCase().includes(trimmed) ||
        p.collection.toLowerCase().includes(trimmed) ||
        p.occasion.some((o) => o.toLowerCase().includes(trimmed))
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-[85] flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="Search Vayana Kriti Catalogue"
        >
          <motion.div
            variants={modalBackdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={closeSearch}
            className="fixed inset-0 bg-[#0B104F]/60 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.38, ease: LUXURY_EASE }}
            className="relative z-10 bg-[#FAF8F3] border-b border-[#D4A017]/60 shadow-xl max-h-[88vh] overflow-y-auto"
          >
            <div className="vk-container py-6 sm:py-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#151B8D]/20 pb-4">
                <div className="flex items-center gap-3 flex-1">
                  <Search className="w-5 h-5 text-[#151B8D] shrink-0" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search sarees by name, fabric, colour or code (e.g. Banarasi, Neelambari)..."
                    className="w-full bg-transparent text-base sm:text-lg text-[#171932] placeholder:text-[#62678B]/70 focus:outline-none font-sans"
                  />
                </div>
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs uppercase tracking-[0.16em] text-[#62678B] hover:text-[#151B8D] px-2 py-1"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="w-10 h-10 flex items-center justify-center text-[#171932] hover:text-[#151B8D]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Suggested search chips */}
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#62678B] mr-1">
                  Explore:
                </span>
                {SUGGESTED_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="text-xs px-3 py-1.5 border border-[#D4A017]/40 bg-[#F2EBDD]/60 text-[#171932] hover:border-[#151B8D] hover:text-[#151B8D] transition-colors rounded-[2px]"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Results */}
              <div className="mt-7">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-micro-label text-[#62678B]">
                    {query.trim()
                      ? `${results.length} ${results.length === 1 ? 'Saree' : 'Sarees'} Found`
                      : 'Curated Highlights'}
                  </p>
                  <Link
                    to={query.trim() ? `/collections?q=${encodeURIComponent(query.trim())}` : '/collections'}
                    onClick={closeSearch}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#151B8D] hover:text-[#0B104F]"
                  >
                    View Full Catalogue <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                {results.length === 0 ? (
                  <div className="py-10 text-center border border-[#D4A017]/25 bg-[#F7F5F0]">
                    <EightPetalFlower size={28} className="mx-auto mb-3" />
                    <p className="font-cormorant text-2xl text-[#171932]">
                      No drapes matched “{query}”
                    </p>
                    <p className="text-sm text-[#62678B] mt-1">
                      Try searching for Silk, Banarasi, Cotton, Organza, or Royal Blue.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-5">
                    {results.slice(0, 8).map((product) => (
                      <Link
                        key={product.id}
                        to={`/product/${product.slug}`}
                        onClick={closeSearch}
                        className="group block"
                      >
                        <div className="aspect-[3/4] overflow-hidden bg-[#F2EBDD] rounded-[2px] border border-[#D4A017]/20">
                          <img
                            src={product.images[0]}
                            alt={`${product.name} — ${product.color} ${product.fabric} Saree`}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="mt-2.5">
                          <p className="font-cormorant text-lg text-[#171932] group-hover:text-[#151B8D] transition-colors leading-tight">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#62678B] mt-0.5">
                            {product.color} {product.fabric} · {formatPrice(product.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
