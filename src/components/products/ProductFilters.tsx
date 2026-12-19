import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import {
  COLOR_FILTERS,
  FABRIC_FILTERS,
  OCCASION_FILTERS,
  PRICE_FILTERS,
} from '../../data/products';
import { COLLECTIONS } from '../../data/collections';
import type { FilterState } from '../../types/product';
import { LUXURY_EASE, modalBackdropVariants } from '../../utils/animations';
import { cn } from '../../utils/cn';

interface ProductFiltersProps {
  filters: FilterState;
  onUpdateFilter: (key: keyof FilterState, value: string) => void;
  onClearFilters: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

function FilterGroups({
  filters,
  onUpdateFilter,
  onClearFilters,
}: Pick<ProductFiltersProps, 'filters' | 'onUpdateFilter' | 'onClearFilters'>) {
  const collectionOptions = [
    { name: 'All Collections', slug: 'all' },
    ...COLLECTIONS.map((c) => ({ name: c.name, slug: c.slug })),
    { name: 'Organza Sarees', slug: 'organza-sarees' },
  ];

  return (
    <div className="space-y-7">
      {/* Collection */}
      <div>
        <h3 className="text-micro-label text-[#151B8D] mb-3">Collection</h3>
        <div className="space-y-1.5">
          {collectionOptions.map((col) => {
            const active = filters.collection === col.slug;
            return (
              <button
                key={col.slug}
                type="button"
                onClick={() => onUpdateFilter('collection', col.slug)}
                className={cn(
                  'w-full text-left py-1.5 text-sm transition-colors flex items-center justify-between',
                  active
                    ? 'text-[#151B8D] font-medium'
                    : 'text-[#62678B] hover:text-[#171932]'
                )}
              >
                <span>{col.name}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#D4A017]/25" />

      {/* Fabric */}
      <div>
        <h3 className="text-micro-label text-[#151B8D] mb-3">Fabric</h3>
        <div className="flex flex-wrap gap-2">
          {FABRIC_FILTERS.map((fabric) => {
            const active = filters.fabric === fabric;
            return (
              <button
                key={fabric}
                type="button"
                onClick={() => onUpdateFilter('fabric', fabric)}
                className={cn(
                  'px-3 py-1.5 text-xs rounded-[2px] border transition-colors min-h-[36px]',
                  active
                    ? 'bg-[#151B8D] text-[#FAF8F3] border-[#151B8D]'
                    : 'bg-transparent text-[#171932] border-[#D4A017]/35 hover:border-[#151B8D]'
                )}
              >
                {fabric}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#D4A017]/25" />

      {/* Colour */}
      <div>
        <h3 className="text-micro-label text-[#151B8D] mb-3">Colour</h3>
        <div className="flex flex-wrap gap-2">
          {COLOR_FILTERS.map((c) => {
            const active = filters.color === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => onUpdateFilter('color', c.name)}
                className={cn(
                  'inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-[2px] border transition-colors min-h-[34px]',
                  active
                    ? 'border-[#151B8D] bg-[#E9EAF8]/70 text-[#151B8D] font-medium'
                    : 'border-[#D4A017]/30 text-[#171932] hover:border-[#151B8D]/60'
                )}
              >
                {c.hex !== 'transparent' && (
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-[#171932]/25 shrink-0"
                    style={{ backgroundColor: c.hex }}
                  />
                )}
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#D4A017]/25" />

      {/* Occasion */}
      <div>
        <h3 className="text-micro-label text-[#151B8D] mb-3">Occasion</h3>
        <div className="space-y-1.5">
          {OCCASION_FILTERS.map((occ) => {
            const active = filters.occasion === occ;
            return (
              <button
                key={occ}
                type="button"
                onClick={() => onUpdateFilter('occasion', occ)}
                className={cn(
                  'w-full text-left py-1.5 text-sm transition-colors flex items-center justify-between',
                  active
                    ? 'text-[#151B8D] font-medium'
                    : 'text-[#62678B] hover:text-[#171932]'
                )}
              >
                <span>{occ}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="h-px bg-[#D4A017]/25" />

      {/* Price Range */}
      <div>
        <h3 className="text-micro-label text-[#151B8D] mb-3">Price Range</h3>
        <div className="space-y-1.5">
          {PRICE_FILTERS.map((p) => {
            const active = filters.priceRange === p.value;
            return (
              <button
                key={p.value}
                type="button"
                onClick={() => onUpdateFilter('priceRange', p.value)}
                className={cn(
                  'w-full text-left py-1.5 text-sm transition-colors flex items-center justify-between',
                  active
                    ? 'text-[#151B8D] font-medium'
                    : 'text-[#62678B] hover:text-[#171932]'
                )}
              >
                <span>{p.label}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-[#D4A017]" />}
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={onClearFilters}
        className="w-full py-2.5 border border-[#151B8D]/30 text-xs uppercase tracking-[0.18em] text-[#151B8D] hover:bg-[#151B8D] hover:text-[#FAF8F3] rounded-[2px] transition-colors"
      >
        Clear All Filters
      </button>
    </div>
  );
}

export function ProductFilters({
  filters,
  onUpdateFilter,
  onClearFilters,
  mobileOpen,
  onCloseMobile,
}: ProductFiltersProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-full pr-6 border-r border-[#D4A017]/30">
        <FilterGroups
          filters={filters}
          onUpdateFilter={onUpdateFilter}
          onClearFilters={onClearFilters}
        />
      </aside>

      {/* Mobile Animated Bottom Sheet / Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[90] lg:hidden" role="dialog" aria-modal="true" aria-label="Filter Sarees">
            <motion.div
              variants={modalBackdropVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={onCloseMobile}
              className="fixed inset-0 bg-[#0B104F]/60"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
              className="fixed inset-x-0 bottom-0 max-h-[85vh] bg-[#FAF8F3] border-t border-[#D4A017]/60 rounded-t-[8px] overflow-y-auto p-6 z-10"
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#D4A017]/30">
                <h2 className="font-cormorant text-2xl text-[#171932]">Filter Sarees</h2>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close filters"
                  className="w-10 h-10 flex items-center justify-center text-[#171932]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <FilterGroups
                filters={filters}
                onUpdateFilter={onUpdateFilter}
                onClearFilters={() => {
                  onClearFilters();
                  onCloseMobile();
                }}
              />
              <button
                type="button"
                onClick={onCloseMobile}
                className="mt-6 w-full py-3.5 bg-[#151B8D] text-[#FAF8F3] text-xs uppercase tracking-[0.18em] font-medium rounded-[2px]"
              >
                Show Sarees
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
