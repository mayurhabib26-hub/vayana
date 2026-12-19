export type ProductAvailability = 'available' | 'sold-out' | 'enquire';

export interface Product {
  id: string;
  slug: string;
  name: string;
  productCode: string;
  price: number;
  fabric: string;
  color: string;
  colorHex: string;
  collection: string;
  collectionSlug: string;
  occasion: string[];
  description: string;
  images: string[];
  imageLabels?: string[];
  length?: string;
  blousePiece?: string;
  careInstructions?: string;
  weaveDetails?: string;
  isNewArrival: boolean;
  isFeatured: boolean;
  availability?: ProductAvailability;
}

export interface CollectionItem {
  id: string;
  number: string;
  slug: string;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  accentHex: string;
}

export interface OccasionItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  filterKey: string;
  image: string;
  layout: 'tall-left' | 'landscape-top' | 'landscape-bottom' | 'tall-right';
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';

export interface FilterState {
  fabric: string;
  color: string;
  occasion: string;
  collection: string;
  priceRange: string;
  sort: SortOption;
  query: string;
}
