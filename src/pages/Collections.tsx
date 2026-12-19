import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, SlidersHorizontal, X } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { ProductCard } from '../components/products/ProductCard';
import { ProductFilters } from '../components/products/ProductFilters';
import { useProductFilters } from '../hooks/useProductFilters';
import { COLLECTIONS } from '../data/collections';
import { FloralDivider } from '../components/ui/FloralDivider';
import { EightPetalFlower } from '../components/ui/BrandLogo';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type { SortOption } from '../types/product';

export default function Collections() {
  const { filters, updateFilter, clearFilters, filteredProducts, activeFilterChips } =
    useProductFilters();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const activeCollection = COLLECTIONS.find((c) => c.slug === filters.collection);

  const heading =
    activeCollection?.name ||
    (filters.collection === 'organza-sarees' ? 'Organza Sarees' : 'All Saree Collections');

  const description =
    activeCollection?.description ||
    (filters.collection === 'organza-sarees'
      ? 'Featherlight sheer organza weaves accented with delicate golden botanical embroidery.'
      : 'Explore our curated archive of Silk, Cotton, Banarasi, Organza, and ceremonial sarees crafted with timeless poise.');

  useDocumentTitle(
    `${heading} | Vayana Kriti`,
    description
  );

  return (
    <PageTransition>
      {/* Editorial Page Header */}
      <section className="bg-[#FAF8F3] pt-10 pb-10 sm:pt-14 sm:pb-12 border-b border-[#D4A017]/35">
        <div className="vk-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#62678B]">
            <Link to="/" className="hover:text-[#151B8D] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D4A017]" />
            <Link to="/collections" className="hover:text-[#151B8D] transition-colors">
              Collections
            </Link>
            {filters.collection !== 'all' && (
              <>
                <ChevronRight className="w-3.5 h-3.5 text-[#D4A017]" />
                <span className="text-[#151B8D] font-medium">{heading}</span>
              </>
            )}
          </nav>

          <div className="mt-6 max-w-2xl">
            <p className="text-micro-label text-[#151B8D] mb-2">Vayana Kriti Catalogue</p>
            <h1 className="text-section-editorial text-[#171932]">{heading}</h1>
            <p className="text-base text-[#62678B] mt-3 leading-relaxed">{description}</p>
          </div>
          <FloralDivider className="mt-8 mx-0" />
        </div>
      </section>

      {/* Toolbar & Grid */}
      <section className="py-10 sm:py-14 bg-[#FAF8F3]">
        <div className="vk-container">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D4A017]/25">
            <div className="flex items-center gap-3">
              {/* Desktop collapsible toggle */}
              <button
                type="button"
                onClick={() => setSidebarOpen((o) => !o)}
                className="hidden lg:inline-flex items-center gap-2 px-4 py-2.5 border border-[#151B8D]/25 text-xs uppercase tracking-[0.16em] text-[#171932] hover:border-[#151B8D] rounded-[2px] transition-colors"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#151B8D]" />
                {sidebarOpen ? 'Hide Filters' : 'Show Filters'}
              </button>

              {/* Mobile drawer trigger */}
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] border border-[#151B8D]/30 text-xs uppercase tracking-[0.16em] text-[#151B8D] rounded-[2px]"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filters
              </button>

              <p className="text-xs sm:text-sm text-[#62678B]">
                Showing <span className="text-[#171932] font-medium">{filteredProducts.length}</span>{' '}
                {filteredProducts.length === 1 ? 'saree' : 'sarees'}
              </p>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="vk-sort"
                className="text-[11px] uppercase tracking-[0.18em] text-[#62678B] hidden sm:inline"
              >
                Sort by
              </label>
              <select
                id="vk-sort"
                value={filters.sort}
                onChange={(e) => updateFilter('sort', e.target.value as SortOption)}
                className="bg-[#FAF8F3] border border-[#D4A017]/50 text-xs sm:text-sm text-[#171932] px-3 py-2.5 min-h-[44px] rounded-[2px] focus:outline-none focus:border-[#151B8D]"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeFilterChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-5">
              {activeFilterChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={() => updateFilter(chip.key, chip.key === 'collection' || chip.key === 'priceRange' ? 'all' : chip.key === 'query' ? '' : 'All')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#E9EAF8] text-[#151B8D] text-xs rounded-[2px] border border-[#151B8D]/20 hover:border-[#151B8D]"
                >
                  <span>{chip.label}</span>
                  <X className="w-3 h-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearFilters}
                className="text-xs uppercase tracking-[0.16em] text-[#C2185B] hover:underline ml-2 py-1"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Sidebar + Product Grid */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            {sidebarOpen && (
              <div className="lg:col-span-3">
                <ProductFilters
                  filters={filters}
                  onUpdateFilter={updateFilter}
                  onClearFilters={clearFilters}
                  mobileOpen={mobileFilterOpen}
                  onCloseMobile={() => setMobileFilterOpen(false)}
                />
              </div>
            )}

            {!sidebarOpen && (
              <div className="lg:hidden">
                <ProductFilters
                  filters={filters}
                  onUpdateFilter={updateFilter}
                  onClearFilters={clearFilters}
                  mobileOpen={mobileFilterOpen}
                  onCloseMobile={() => setMobileFilterOpen(false)}
                />
              </div>
            )}

            <div className={sidebarOpen ? 'lg:col-span-9' : 'lg:col-span-12'}>
              {filteredProducts.length === 0 ? (
                <div className="py-16 px-6 text-center border border-[#D4A017]/30 bg-[#F7F5F0] rounded-[2px]">
                  <EightPetalFlower size={32} className="mx-auto mb-4" />
                  <h2 className="font-cormorant text-3xl text-[#171932]">
                    No Sarees Match These Filters
                  </h2>
                  <p className="text-sm text-[#62678B] mt-2 max-w-md mx-auto">
                    Try adjusting or clearing your active selections to explore our full curated
                    catalogue.
                  </p>
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-6 px-6 py-3 bg-[#151B8D] text-[#FAF8F3] text-xs uppercase tracking-[0.18em] rounded-[2px] hover:bg-[#0B104F] transition-colors"
                  >
                    Clear All Filters
                  </button>
                </div>
              ) : (
                <div
                  className={
                    sidebarOpen
                      ? 'grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-6'
                      : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6'
                  }
                >
                  {filteredProducts.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
