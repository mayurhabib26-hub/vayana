/**
 * Centralized Vayana Kriti brand configuration.
 * Update Instagram handles and links here when deploying with official account details.
 */

export const BRAND_CONFIG = {
  brandName: 'Vayana Kriti',
  statement: 'THREADS • STORIES • INDIA',
  tagline: 'Exploring. Celebrating. Preserving.',
  storyQuote:
    "Vayana Kriti is a celebration of India's rich textile traditions. Through colours, patterns and beautiful drapes, we explore the stories that make the saree an enduring expression of individuality and culture.",

  // Configurable Instagram details
  instagramHandle: 'YOUR_INSTAGRAM_HANDLE',
  instagramDisplayHandle: '@vayanakriti',
  instagramProfileUrl: 'https://www.instagram.com/YOUR_INSTAGRAM_HANDLE/',
  instagramDmUrl: 'https://ig.me/m/YOUR_INSTAGRAM_HANDLE',

  // Business policy placeholders (enquiry-first until confirmed policies are supplied)
  policies: {
    orderingNote:
      'All orders are curated personally through Instagram Direct Message so we can confirm piece availability, share natural-light fabric photographs if requested, and coordinate delivery.',
    shippingNote:
      'Shipping timelines, courier partners, and applicable delivery charges are confirmed directly on Instagram at the time of your order enquiry.',
    returnsNote:
      'Please enquire with us via Instagram Direct Message regarding return or exchange eligibility before confirming your order.',
    careGeneral:
      'Store handwoven sarees folded in breathable cotton or muslin cloth away from direct sunlight. Refold periodically to preserve zari and crease lines.',
  },
} as const;
