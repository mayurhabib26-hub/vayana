import { ArrowRight } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { EightPetalFlower } from '../components/ui/BrandLogo';
import { Button } from '../components/ui/Button';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function NotFound() {
  useDocumentTitle('Page Not Found | Vayana Kriti');

  return (
    <PageTransition>
      <section className="py-24 sm:py-32 bg-[#FAF8F3] text-center">
        <div className="vk-container max-w-lg">
          <EightPetalFlower size={34} className="mx-auto mb-5" />
          <p className="font-cinzel text-xs tracking-[0.26em] text-[#D4A017] uppercase">
            Error 404
          </p>
          <h1 className="font-cormorant text-5xl sm:text-6xl text-[#151B8D] mt-2">
            Thread Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#62678B] mt-4 leading-relaxed">
            The page you are looking for may have moved or is no longer available in our
            catalogue.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button to="/" variant="primary" size="lg">
              Return Home
              <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/collections" variant="secondary" size="lg">
              Browse Sarees
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
