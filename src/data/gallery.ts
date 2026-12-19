import { SAREE_MEDIA } from './media';

export interface GalleryPost {
  id: string;
  image: string;
  caption: string;
  productSlug: string;
  aspect: 'portrait' | 'square';
}

export const INSTAGRAM_GALLERY_POSTS: GalleryPost[] = [
  {
    id: 'ig-1',
    image: SAREE_MEDIA.sareeNeelambari,
    caption: 'Neelambari in royal indigo silk against sunlit sandstone arches.',
    productSlug: 'neelambari-royal-blue-silk',
    aspect: 'portrait',
  },
  {
    id: 'ig-2',
    image: SAREE_MEDIA.detailZariPinkGold,
    caption: 'Hand-knotted zari tassels and blooming floral brocade.',
    productSlug: 'gulabi-rani-pink-banarasi',
    aspect: 'square',
  },
  {
    id: 'ig-3',
    image: SAREE_MEDIA.sareeChandrika,
    caption: 'Chandrika sheer ivory organza catching morning light.',
    productSlug: 'chandrika-ivory-organza',
    aspect: 'portrait',
  },
  {
    id: 'ig-4',
    image: SAREE_MEDIA.sareeMayuri,
    caption: 'Mayuri in peacock teal silk with antique gold border.',
    productSlug: 'mayuri-peacock-teal-silk',
    aspect: 'square',
  },
  {
    id: 'ig-5',
    image: SAREE_MEDIA.sareeGulabi,
    caption: 'Festive afternoon elegance in rani pink Banarasi.',
    productSlug: 'gulabi-rani-pink-banarasi',
    aspect: 'portrait',
  },
  {
    id: 'ig-6',
    image: SAREE_MEDIA.sareeMeera,
    caption: 'Quiet sunlit verandas and breathable handloom cotton.',
    productSlug: 'meera-rose-cotton',
    aspect: 'square',
  },
  {
    id: 'ig-7',
    image: SAREE_MEDIA.sareeKanika,
    caption: 'Luminous champagne gold for candlelit celebrations.',
    productSlug: 'kanika-gold-festive-saree',
    aspect: 'portrait',
  },
  {
    id: 'ig-8',
    image: SAREE_MEDIA.sareeLavanya,
    caption: 'Deep weave purple paired with heritage temple jewellery.',
    productSlug: 'lavanya-purple-silk',
    aspect: 'square',
  },
  {
    id: 'ig-9',
    image: SAREE_MEDIA.sareeKesar,
    caption: 'Saffron marigold tones crafted for joyful mornings.',
    productSlug: 'kesar-saffron-cotton',
    aspect: 'portrait',
  },
  {
    id: 'ig-10',
    image: SAREE_MEDIA.sareeSuhaag,
    caption: 'Ceremonial crimson & antique gold heirloom weave.',
    productSlug: 'suhaag-crimson-bridal-banarasi',
    aspect: 'square',
  },
];
