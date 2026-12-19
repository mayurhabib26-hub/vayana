import { ArrowRight } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/products/ProductCard';
import { FloralDivider } from '../components/ui/FloralDivider';
import { Button } from '../components/ui/Button';
import { ScrollReveal } from '../components/animations/ScrollReveal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NewArrivals() {
  useDocumentTitle(
    'New Arrivals | Vayana Kriti',
    'Fresh sarees from Vayana Kriti — royal indigo silks, rani pink Banarasis, sheer ivory organza and breathable handloom cottons.'
  );

  const items = PRODUCTS.filter((p) => p.isNewArrival);

  return (
    <PageTransition>
      <section className="py-14 sm:py-20 bg-[#FAF8F3]">
        <div className="vk-container">
          <ScrollReveal className="text-center max-w-2xl mx-auto">
            <p className="text-micro-label text-[#151B8D] mb-3">Latest Curation</p>
            <h1 className="text-section-editorial text-[#171932]">
              New <em className="italic font-normal text-[#151B8D]">Arrivals</em>
            </h1>
            <p className="font-cormorant italic text-xl sm:text-2xl text-[#62678B] mt-2">
              Fresh colours. Beautiful details. Timeless drapes.
            </p>
            <FloralDivider className="mt-5" />
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 mt-14">
            {items.map((product, idx) => (
              <ProductCard key={product.id} product={product} index={idx} />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button to="/collections" variant="secondary" size="lg">
              Explore All Collections
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
