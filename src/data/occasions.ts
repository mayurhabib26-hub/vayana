import type { OccasionItem } from '../types/product';
import { SAREE_MEDIA } from './media';

export const OCCASIONS: OccasionItem[] = [
  {
    id: 'occ-wedding',
    slug: 'wedding-celebrations',
    title: 'Wedding Celebrations',
    subtitle: 'Heirloom brocades & regal zari borders',
    filterKey: 'Wedding Celebrations',
    image: SAREE_MEDIA.sareeSuhaag,
    layout: 'tall-left',
  },
  {
    id: 'occ-festive',
    slug: 'festive-moments',
    title: 'Festive Moments',
    subtitle: 'Radiant hues for sunlit gatherings',
    filterKey: 'Festive Moments',
    image: SAREE_MEDIA.occasionEverydayWide,
    layout: 'landscape-top',
  },
  {
    id: 'occ-everyday',
    slug: 'everyday-elegance',
    title: 'Everyday Elegance',
    subtitle: 'Breathable cottons & understated poise',
    filterKey: 'Everyday Elegance',
    image: SAREE_MEDIA.occasionEveningWide,
    layout: 'landscape-bottom',
  },
  {
    id: 'occ-evening',
    slug: 'evening-occasions',
    title: 'Evening Occasions',
    subtitle: 'Luminous organzas & candlelit silks',
    filterKey: 'Evening Occasions',
    image: SAREE_MEDIA.sareeChandrika,
    layout: 'tall-right',
  },
];
