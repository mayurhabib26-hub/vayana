import { PRODUCTS } from '../../data/products';
import type { Product } from '../../types/product';
import { ProductCard } from './ProductCard';
import { FloralDivider } from '../ui/FloralDivider';
import { ScrollReveal } from '../animations/ScrollReveal';

export function RelatedProducts({ currentProduct }: { currentProduct: Product }) {
  const related = PRODUCTS.filter((p) => p.id !== currentProduct.id)
    .sort((a, b) => {
      const aScore =
        (a.collectionSlug === currentProduct.collectionSlug ? 2 : 0) +
        (a.fabric === currentProduct.fabric ? 1 : 0);
      const bScore =
        (b.collectionSlug === currentProduct.collectionSlug ? 2 : 0) +
        (b.fabric === currentProduct.fabric ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, 4);

  return (
    <section className="py-16 md:py-24 bg-[#F7F5F0] border-t border-[#D4A017]/30">
      <div className="vk-container">
        <ScrollReveal className="text-center max-w-xl mx-auto">
          <p className="text-micro-label text-[#151B8D] mb-2">Curated Pairings</p>
          <h2 className="text-section-editorial text-[#171932]">
            You May Also <em className="italic font-normal text-[#151B8D]">Love</em>
          </h2>
          <FloralDivider className="mt-4" />
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-12">
          {related.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
