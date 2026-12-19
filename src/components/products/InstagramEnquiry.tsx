import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Instagram } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice } from '../../utils/formatPrice';
import {
  buildInstagramEnquiryMessage,
  copyToClipboard,
  getInstagramDmTarget,
} from '../../utils/instagram';
import { BRAND_CONFIG } from '../../config/brand';
import { EightPetalFlower } from '../ui/BrandLogo';

export function InstagramEnquiry() {
  const { activeEnquiryProduct, closeEnquiryModal, showToast } = useWishlist();
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);
  const [copyFailed, setCopyFailed] = useState(false);

  useEffect(() => {
    if (!activeEnquiryProduct) {
      setCopied(false);
      setCopyFailed(false);
      return;
    }
    const productUrl =
      typeof window !== 'undefined'
        ? `${window.location.origin}/product/${activeEnquiryProduct.slug}`
        : `/product/${activeEnquiryProduct.slug}`;
    setMessage(buildInstagramEnquiryMessage(activeEnquiryProduct, productUrl));
    setCopied(false);
    setCopyFailed(false);
  }, [activeEnquiryProduct]);

  if (!activeEnquiryProduct) return null;

  const { dmUrl, profileUrl, isConfigured } = getInstagramDmTarget();

  const handleCopy = async () => {
    const ok = await copyToClipboard(message);
    if (ok) {
      setCopied(true);
      setCopyFailed(false);
      showToast('Enquiry message copied — paste it into our Instagram DM.');
      window.setTimeout(() => setCopied(false), 3000);
    } else {
      setCopyFailed(true);
      showToast('Please select and copy the message text manually.');
    }
  };

  return (
    <Modal
      isOpen={Boolean(activeEnquiryProduct)}
      onClose={closeEnquiryModal}
      title="Order on Instagram"
      maxWidthClass="max-w-2xl"
    >
      <div className="p-5 sm:p-8">
        {/* Header */}
        <div className="flex items-center gap-2.5 text-[#151B8D] mb-2">
          <Instagram className="w-4 h-4 text-[#C2185B]" />
          <span className="text-micro-label">Personal Instagram Order Enquiry</span>
        </div>
        <h3 className="font-cormorant text-2xl sm:text-3xl text-[#171932] font-medium">
          Complete Your Enquiry on Instagram
        </h3>
        <p className="text-xs sm:text-sm text-[#62678B] mt-1.5 leading-relaxed">
          {BRAND_CONFIG.policies.orderingNote}
        </p>

        {/* Product Summary Strip */}
        <div className="mt-5 flex items-center gap-4 p-3.5 bg-[#F2EBDD]/65 border border-[#D4A017]/35 rounded-[2px]">
          <img
            src={activeEnquiryProduct.images[0]}
            alt={activeEnquiryProduct.name}
            className="w-16 h-20 object-cover object-top rounded-[2px] shrink-0 border border-[#D4A017]/30"
          />
          <div className="min-w-0 flex-1">
            <p className="text-[11px] uppercase tracking-[0.16em] text-[#62678B]">
              {activeEnquiryProduct.productCode}
            </p>
            <h4 className="font-cormorant text-xl text-[#171932] leading-tight truncate">
              {activeEnquiryProduct.name}
            </h4>
            <p className="text-xs text-[#62678B] mt-0.5">
              {activeEnquiryProduct.color} {activeEnquiryProduct.fabric}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="font-sans font-medium text-base text-[#151B8D]">
              {formatPrice(activeEnquiryProduct.price)}
            </p>
          </div>
        </div>

        {/* Editable Message */}
        <div className="mt-5">
          <div className="flex items-center justify-between mb-2">
            <label
              htmlFor="vk-ig-message"
              className="text-micro-label text-[#171932]"
            >
              Editable Enquiry Message
            </label>
            <span className="text-[11px] text-[#62678B]">
              Copy & paste into Instagram DM
            </span>
          </div>
          <textarea
            id="vk-ig-message"
            rows={7}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full p-3.5 text-xs sm:text-sm bg-[#FFFFFF] border border-[#151B8D]/20 focus:border-[#151B8D] focus:outline-none rounded-[2px] text-[#171932] font-sans leading-relaxed"
          />
          {copyFailed && (
            <p className="text-xs text-[#C2185B] mt-1.5">
              Automatic clipboard access is restricted in this browser. Please select the text above and copy manually before opening Instagram.
            </p>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[46px] border border-[#151B8D] text-[#151B8D] hover:bg-[#E9EAF8]/60 text-xs uppercase tracking-[0.18em] font-medium rounded-[2px] transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-[#007F79]" />
                Message Copied
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy Message
              </>
            )}
          </button>

          <a
            href={dmUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              if (!copied) {
                void copyToClipboard(message);
              }
            }}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 min-h-[46px] bg-[#151B8D] hover:bg-[#0B104F] text-[#FAF8F3] text-xs uppercase tracking-[0.18em] font-medium rounded-[2px] transition-colors"
          >
            <Instagram className="w-4 h-4" />
            Open Instagram DM
            <ExternalLink className="w-3.5 h-3.5 text-[#D4A017]" />
          </a>
        </div>

        {/* Fallback & Guidance */}
        <div className="mt-5 pt-4 border-t border-[#D4A017]/25 flex flex-wrap items-center justify-between gap-2 text-xs text-[#62678B]">
          <span className="inline-flex items-center gap-2">
            <EightPetalFlower size={15} />
            Instagram does not auto-fill DMs — copy first, then paste in chat.
          </span>
          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 hover:text-[#151B8D]"
          >
            {isConfigured ? 'Open Profile Instead' : 'Visit Instagram Profile'}
          </a>
        </div>
      </div>
    </Modal>
  );
}
