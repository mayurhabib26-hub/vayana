import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Trash2 } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { PRODUCTS } from '../data/products';
import { useWishlist } from '../hooks/useWishlist';
import { ProductCard } from '../components/products/ProductCard';
import { FloralDivider } from '../components/ui/FloralDivider';
import { EightPetalFlower, LOOM_THREAD_COLORS } from '../components/ui/BrandLogo';
import { Button } from '../components/ui/Button';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { LUXURY_EASE } from '../utils/animations';

export default function Wishlist() {
  useDocumentTitle(
    'Your Wishlist | Vayana Kriti',
    'Saved sarees from Vayana Kriti stored locally in your browser.'
  );

  const { wishlistIds, clearWishlist, recentIds } = useWishlist();
  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));
  const recentProducts = PRODUCTS.filter(
    (p) => recentIds.includes(p.id) && !wishlistIds.includes(p.id)
  ).slice(0, 4);

  return (
    <PageTransition>
      <section className="py-14 sm:py-20 bg-[#FAF8F3] min-h-[65vh]">
        <div className="vk-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#D4A017]/35 pb-7">
            <div>
              <p className="text-micro-label text-[#151B8D] mb-2">Saved Curation</p>
              <h1 className="text-section-editorial text-[#171932]">Your Wishlist</h1>
              <p className="text-sm text-[#62678B] mt-2">
                {savedProducts.length}{' '}
                {savedProducts.length === 1 ? 'saree saved' : 'sarees saved'} locally on this
                device.
              </p>
            </div>

            {savedProducts.length > 0 && (
              <button
                type="button"
                onClick={clearWishlist}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C2185B] hover:underline py-2 self-start sm:self-auto"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Clear Wishlist
              </button>
            )}
          </div>

          {savedProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: LUXURY_EASE }}
              className="py-16 sm:py-24 text-center max-w-md mx-auto"
            >
              {/* Animated empty loom-thread & flower illustration */}
              <div className="flex justify-center items-center gap-2.5 mb-6" aria-hidden="true">
                {LOOM_THREAD_COLORS.slice(0, 3).map((c) => (
                  <span key={c} className="w-[2px] h-10 rounded-full" style={{ backgroundColor: c }} />
                ))}
                <motion.div
                  animate={{ rotate: [0, 8, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="mx-2"
                >
                  <EightPetalFlower size={36} />
                </motion.div>
                {LOOM_THREAD_COLORS.slice(3, 6).map((c) => (
                  <span key={c} className="w-[2px] h-10 rounded-full" style={{ backgroundColor: c }} />
                ))}
              </div>

              <h2 className="font-cormorant text-3xl sm:text-4xl text-[#171932]">
                Your Wishlist is Quiet
              </h2>
              <p className="text-sm text-[#62678B] mt-3 leading-relaxed">
                Tap the heart icon on any saree to keep a personal shortlist while you decide which
                drapes to enquire about on Instagram.
              </p>

              <div className="mt-7">
                <Button to="/collections" variant="primary" size="lg">
                  Explore Sarees
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 mt-12">
              {savedProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} index={idx} />
              ))}
            </div>
          )}

          {/* Recently Viewed Section */}
          {recentProducts.length > 0 && (
            <div className="mt-20 pt-14 border-t border-[#D4A017]/30">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-micro-label text-[#151B8D]">Recently Viewed</p>
                  <h2 className="font-cormorant text-3xl text-[#171932] mt-1">
                    Drapes You Explored
                  </h2>
                </div>
                <Link
                  to="/collections"
                  className="text-xs uppercase tracking-[0.16em] text-[#151B8D] hover:underline"
                >
                  View All
                </Link>
              </div>
              <FloralDivider className="mb-10 mx-0" />
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {recentProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} index={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
