import type { FAQItem } from '../types/product';
import { BRAND_CONFIG } from '../config/brand';

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Ordering',
    question: 'How do I place an order with Vayana Kriti?',
    answer:
      'Every Vayana Kriti saree is ordered personally through Instagram Direct Message. On any saree page, click "Order on Instagram" to copy the ready-to-send enquiry message with the saree name, product code, price, and direct link, then paste it into our Instagram DM chat.',
  },
  {
    id: 'faq-2',
    category: 'Ordering',
    question: 'Can I see more natural-light photos or videos before buying?',
    answer:
      'Yes. Once you send your product code on Instagram DM, we are happy to confirm availability and share additional daylight photographs or short drape clips upon request.',
  },
  {
    id: 'faq-3',
    category: 'Products',
    question: 'Do the sarees come with an unstitched blouse piece?',
    answer:
      'Most sarees in our collection include a coordinated unstitched blouse piece, typically around 0.80m to 0.90m. Each product page lists the exact saree length and blouse piece inclusion for that piece.',
  },
  {
    id: 'faq-4',
    category: 'Shipping',
    question: 'How are shipping charges and delivery timelines handled?',
    answer: BRAND_CONFIG.policies.shippingNote,
  },
  {
    id: 'faq-5',
    category: 'Returns & Care',
    question: 'What is your return or exchange policy?',
    answer: BRAND_CONFIG.policies.returnsNote,
  },
  {
    id: 'faq-6',
    category: 'Returns & Care',
    question: 'How should I care for and store my silk or handloom saree?',
    answer: BRAND_CONFIG.policies.careGeneral,
  },
];
