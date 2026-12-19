import { PageTransition } from '../components/layout/PageTransition';
import { Hero } from '../components/home/Hero';
import { BrandMarquee } from '../components/home/BrandMarquee';
import { CollectionShowcase } from '../components/home/CollectionShowcase';
import { NewArrivals } from '../components/home/NewArrivals';
import { ThreadStory } from '../components/home/ThreadStory';
import { OccasionGrid } from '../components/home/OccasionGrid';
import { BrandStory } from '../components/home/BrandStory';
import { InstagramGallery } from '../components/home/InstagramGallery';
import { GoldThreadConnector } from '../components/ui/GoldThread';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function Home() {
  useDocumentTitle(
    'Vayana Kriti — Threads • Stories • India | Luxury Indian Sarees',
    'Discover Vayana Kriti — contemporary Indian luxury sarees celebrating colourful threads, traditional craftsmanship and timeless drapes.'
  );

  return (
    <PageTransition>
      <Hero />
      <BrandMarquee />
      <CollectionShowcase />
      <GoldThreadConnector />
      <NewArrivals />
      <ThreadStory />
      <OccasionGrid />
      <BrandStory />
      <GoldThreadConnector />
      <InstagramGallery />
    </PageTransition>
  );
}
