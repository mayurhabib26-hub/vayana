import type { CollectionItem } from '../types/product';
import { SAREE_MEDIA } from './media';

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'col-silk',
    number: '01',
    slug: 'silk-sarees',
    name: 'Silk Sarees',
    subtitle: 'Lustrous drapes in royal indigo, peacock teal & champagne gold',
    description:
      'Pure and mulberry-blended silk drapes distinguished by luminous sheen, temple borders, and effortless heirloom poise.',
    image: SAREE_MEDIA.sareeNeelambari,
    accentHex: '#151B8D',
  },
  {
    id: 'col-cotton',
    number: '02',
    slug: 'cotton-sarees',
    name: 'Cotton Sarees',
    subtitle: 'Breathable handloom textures in rose, saffron & soft ivory',
    description:
      'Light, airy cotton weaves crafted for warm sunlit mornings, calm sophistication, and everyday grace.',
    image: SAREE_MEDIA.sareeMeera,
    accentHex: '#E87524',
  },
  {
    id: 'col-banarasi',
    number: '03',
    slug: 'banarasi-sarees',
    name: 'Banarasi Sarees',
    subtitle: 'Rich floral brocades & intricate antique gold zari pallus',
    description:
      'Celebrated motifs of blooming kadhua florals and fine metallic zari threads that shimmer gently in golden light.',
    image: SAREE_MEDIA.sareeGulabi,
    accentHex: '#C2185B',
  },
  {
    id: 'col-festive',
    number: '04',
    slug: 'festive-edit',
    name: 'Festive Edit',
    subtitle: 'Radiant silks & sheer organzas curated for celebrations',
    description:
      'From delicate gold-embroidered organza to glowing champagne tissue, a joyful expression of colour and festivity.',
    image: SAREE_MEDIA.sareeKanika,
    accentHex: '#D4A017',
  },
  {
    id: 'col-wedding',
    number: '05',
    slug: 'wedding-collection',
    name: 'Wedding Collection',
    subtitle: 'Regal crimson, rani & heirloom gold ceremonial drapes',
    description:
      'Monumental weaves meant to be cherished across generations—each border carrying timeless celebratory grandeur.',
    image: SAREE_MEDIA.sareeSuhaag,
    accentHex: '#79358C',
  },
];

export const EXTRA_NAV_COLLECTIONS = [
  {
    name: 'Organza Sarees',
    slug: 'organza-sarees',
  },
];
