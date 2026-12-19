import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Heart, Instagram, Share2 } from 'lucide-react';
import { PageTransition } from '../components/layout/PageTransition';
import { ProductGallery } from '../components/products/ProductGallery';
import { RelatedProducts } from '../components/products/RelatedProducts';
import { Accordion, type AccordionItemData } from '../components/ui/Accordion';
import { Button } from '../components/ui/Button';
import { PRODUCTS } from '../data/products';
import { useWishlist } from '../hooks/useWishlist';
import { formatPrice } from '../utils/formatPrice';
import { BRAND_CONFIG } from '../config/brand';
import { copyToClipboard } from '../utils/instagram';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { cn } from '../utils/cn';
import NotFound from './NotFound';

export default function ProductDetails() {
  const { slug } = useParams<{ slug: string }>();
  const product = PRODUCTS.find((p) => p.slug === slug);

  const {
    isWishlisted,
    toggleWishlist,
    openEnquiryModal,
    addRecentlyViewed,
    showToast,
  } = useWishlist();

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
    }
  }, [product, addRecentlyViewed]);

  useDocumentTitle(
    product ? `${product.name} — ${product.color} ${product.fabric} | Vayana Kriti` : 'Saree Not Found | Vayana Kriti',
    product?.description
  );

  if (!product) {
    return <NotFound />;
  }

  const saved = isWishlisted(product.id);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${product.name} — Vayana Kriti`,
          text: `${product.name} (${product.color} ${product.fabric}) — ${formatPrice(product.price)}`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall back to clipboard copy
      }
    }
    const ok = await copyToClipboard(shareUrl);
    showToast(ok ? 'Saree link copied to clipboard' : 'Copy link from your browser address bar');
  };

  const accordionItems: AccordionItemData[] = [
    {
      id: 'details',
      title: 'Product Details',
      content: [
        product.weaveDetails || product.description,
        product.length ? `Saree Length: ${product.length}.` : '',
        product.blousePiece ? `Blouse Piece: ${product.blousePiece}.` : '',
      ]
        .filter(Boolean)
        .join(' '),
    },
    {
      id: 'care',
      title: 'Fabric & Care',
      content: product.careInstructions || BRAND_CONFIG.policies.careGeneral,
    },
    {
      id: 'shipping',
      title: 'Shipping Information',
      content: BRAND_CONFIG.policies.shippingNote,
    },
    {
      id: 'returns',
      title: 'Returns & Exchanges',
      content: BRAND_CONFIG.policies.returnsNote,
    },
  ];

  return (
    <PageTransition>
      <div className="bg-[#FAF8F3] pt-6 pb-20 sm:pb-16">
        <div className="vk-container">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#62678B] mb-6 sm:mb-8">
            <Link to="/" className="hover:text-[#151B8D] transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D4A017]" />
            <Link to="/collections" className="hover:text-[#151B8D] transition-colors">
              Collections
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D4A017]" />
            <Link
              to={`/collections/${product.collectionSlug}`}
              className="hover:text-[#151B8D] transition-colors"
            >
              {product.collection}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#D4A017]" />
            <span className="text-[#151B8D] font-medium">{product.name}</span>
          </nav>

          {/* 55% Gallery / 45% Product Info Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <ProductGallery
                images={product.images}
                imageLabels={product.imageLabels}
                productName={product.name}
              />
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <p className="text-micro-label text-[#D4A017]">{product.collection}</p>

              <h1 className="font-cormorant text-4xl sm:text-5xl text-[#171932] mt-1.5 font-medium leading-tight">
                {product.name}
              </h1>

              <div className="flex flex-wrap items-center justify-between gap-2 mt-3">
                <p className="text-2xl font-medium text-[#151B8D]">
                  {formatPrice(product.price)}
                </p>
                <span className="text-xs uppercase tracking-[0.16em] text-[#62678B]">
                  Code: {product.productCode}
                </span>
              </div>

              <div className="h-px bg-[#D4A017]/35 my-6" />

              <p className="text-sm sm:text-base text-[#171932]/85 leading-relaxed">
                {product.description}
              </p>

              {/* Key Attributes */}
              <dl className="mt-6 grid grid-cols-2 gap-y-4 gap-x-6 p-4 bg-[#F7F5F0] border border-[#D4A017]/25 rounded-[2px] text-xs sm:text-sm">
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#62678B]">
                    Fabric
                  </dt>
                  <dd className="text-[#171932] font-medium mt-1">{product.fabric}</dd>
                </div>
                <div>
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#62678B]">
                    Colour
                  </dt>
                  <dd className="text-[#171932] font-medium mt-1 flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full border border-[#171932]/25 inline-block"
                      style={{ backgroundColor: product.colorHex }}
                    />
                    {product.color}
                  </dd>
                </div>
                {product.length && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-[#62678B]">
                      Length
                    </dt>
                    <dd className="text-[#171932] font-medium mt-1">{product.length}</dd>
                  </div>
                )}
                {product.blousePiece && (
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.18em] text-[#62678B]">
                      Blouse Piece
                    </dt>
                    <dd className="text-[#171932] font-medium mt-1">{product.blousePiece}</dd>
                  </div>
                )}
                <div className="col-span-2 pt-2 border-t border-[#D4A017]/20">
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-[#62678B]">
                    Availability
                  </dt>
                  <dd className="text-[#151B8D] font-medium mt-0.5">
                    {product.availability === 'sold-out'
                      ? 'Currently Sold Out'
                      : 'Confirm piece availability directly on Instagram DM'}
                  </dd>
                </div>
              </dl>

              {/* Primary & Secondary CTAs */}
              <div className="mt-7 space-y-3">
                <Button
                  onClick={() => openEnquiryModal(product)}
                  variant="primary"
                  size="lg"
                  className="w-full"
                >
                  <Instagram className="w-4 h-4 text-[#E4AE22]" />
                  Order on Instagram
                </Button>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id, product.name)}
                    className={cn(
                      'flex-1 inline-flex items-center justify-center gap-2 px-4 py-3.5 min-h-[46px] border text-xs uppercase tracking-[0.18em] rounded-[2px] transition-colors',
                      saved
                        ? 'border-[#C2185B] text-[#C2185B] bg-[#C2185B]/5'
                        : 'border-[#151B8D]/35 text-[#171932] hover:border-[#151B8D]'
                    )}
                  >
                    <Heart className={cn('w-4 h-4', saved && 'fill-[#C2185B] text-[#C2185B]')} />
                    {saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="Share this saree"
                    className="px-4 py-3.5 min-h-[46px] border border-[#D4A017]/50 text-[#171932] hover:border-[#151B8D] hover:text-[#151B8D] inline-flex items-center justify-center gap-2 text-xs uppercase tracking-[0.16em] rounded-[2px] transition-colors"
                  >
                    <Share2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Share</span>
                  </button>
                </div>
              </div>

              {/* Accordions */}
              <div className="mt-8">
                <Accordion items={accordionItems} defaultOpenId="details" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <RelatedProducts currentProduct={product} />

      {/* Sticky Mobile Instagram Order Bar */}
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#FAF8F3]/95 backdrop-blur-md border-t border-[#D4A017]/50 px-4 py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="font-cormorant text-lg text-[#171932] truncate leading-none">
            {product.name}
          </p>
          <p className="text-xs text-[#151B8D] font-medium mt-1">
            {formatPrice(product.price)}
          </p>
        </div>
        <button
          type="button"
          onClick={() => openEnquiryModal(product)}
          className="shrink-0 inline-flex items-center gap-2 px-5 py-3 min-h-[44px] bg-[#151B8D] text-[#FAF8F3] text-[11px] uppercase tracking-[0.16em] font-medium rounded-[2px]"
        >
          <Instagram className="w-4 h-4 text-[#E4AE22]" />
          Order on Instagram
        </button>
      </div>
    </PageTransition>
  );
}
