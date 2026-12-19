import { ArrowRight } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { ProductCard } from '../products/ProductCard';
import { FloralDivider } from '../ui/FloralDivider';
import { Button } from '../ui/Button';
import { ScrollReveal } from '../animations/ScrollReveal';

export function NewArrivals() {
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);

  return (
    <section className="py-16 md:py-28 bg-[#FAF8F3]">
      <div className="vk-container">
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <p className="text-micro-label text-[#151B8D] mb-3">Latest From The Loom</p>
          <h2 className="text-section-editorial text-[#171932]">New Arrivals</h2>
          <p className="font-cormorant italic text-xl sm:text-2xl text-[#62678B] mt-2">
            Fresh colours. Beautiful details. Timeless drapes.
          </p>
          <FloralDivider className="mt-5" />
        </ScrollReveal>

        {/* 4 cols desktop / 3 cols tablet / 2 cols mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-6 sm:gap-y-12 mt-12 md:mt-16">
          {newArrivals.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="mt-14 text-center">
          <Button to="/collections" variant="primary" size="lg">
            Discover All Sarees
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
