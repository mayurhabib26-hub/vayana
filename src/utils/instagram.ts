import { BRAND_CONFIG } from '../config/brand';
import type { Product } from '../types/product';
import { formatPrice } from './formatPrice';

/**
 * Generates the standardized Instagram enquiry message for a saree.
 */
export function buildInstagramEnquiryMessage(product: Product, productUrl: string): string {
  return [
    `Hi ${BRAND_CONFIG.brandName}!`,
    '',
    "I'm interested in ordering this saree.",
    '',
    `Product: ${product.name}`,
    `Product Code: ${product.productCode}`,
    `Price: ${formatPrice(product.price)}`,
    `Product Link: ${productUrl}`,
    '',
    'Could you please confirm availability and delivery details?',
    '',
    'Thank you!',
  ].join('\n');
}

/**
 * Returns the configured Instagram DM link, falling back to profile URL if handle is unset.
 */
export function getInstagramDmTarget(): {
  dmUrl: string;
  profileUrl: string;
  isConfigured: boolean;
} {
  const handle = BRAND_CONFIG.instagramHandle.trim();
  const isPlaceholder = !handle || handle === 'YOUR_INSTAGRAM_HANDLE';

  if (isPlaceholder) {
    return {
      dmUrl: BRAND_CONFIG.instagramDmUrl || 'https://ig.me/m/YOUR_INSTAGRAM_HANDLE',
      profileUrl: BRAND_CONFIG.instagramProfileUrl || 'https://www.instagram.com/',
      isConfigured: false,
    };
  }

  return {
    dmUrl: BRAND_CONFIG.instagramDmUrl || `https://ig.me/m/${handle}`,
    profileUrl: BRAND_CONFIG.instagramProfileUrl || `https://www.instagram.com/${handle}/`,
    isConfigured: true,
  };
}

/**
 * Copies text to clipboard with a textarea execCommand fallback for restricted browsers (such as Instagram in-app browser).
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to legacy fallback
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    return copied;
  } catch {
    return false;
  }
}
