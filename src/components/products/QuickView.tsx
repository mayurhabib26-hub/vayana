import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Instagram } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { useWishlist } from '../../hooks/useWishlist';
import { formatPrice } from '../../utils/formatPrice';
import { cn } from '../../utils/cn';

export function QuickView() {
  const {
    activeQuickViewProduct,
    closeQuickView,
    openEnquiryModal,
    isWishlisted,
    toggleWishlist,
  } = useWishlist();

  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [activeQuickViewProduct]);

  if (!activeQuickViewProduct) return null;

  const product = activeQuickViewProduct;
  const saved = isWishlisted(product.id);

  return (
    <Modal
      isOpen={Boolean(product)}
      onClose={closeQuickView}
      title={`${product.name} Quick View`}
      maxWidthClass="max-w-4xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Image side */}
        <div className="md:col-span-6 bg-[#F2EBDD] p-4 sm:p-5 flex flex-col gap-3">
          <div className="aspect-[3/4] overflow-hidden rounded-[2px] border border-[#D4A017]/30 bg-[#FAF8F3]">
            <img
              src={product.images[activeImageIdx] || product.images[0]}
              alt={`${product.name} — ${product.color} ${product.fabric}`}
              className="w-full h-full object-cover object-top"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={`${product.id}-qv-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View photo ${idx + 1}`}
                  className={cn(
                    'w-14 h-18 overflow-hidden rounded-[2px] border transition-all',
                    activeImageIdx === idx
                      ? 'border-[#151B8D] ring-1 ring-[#D4A017]'
                      : 'border-[#D4A017]/30 opacity-70 hover:opacity-100'
                  )}
                >
                  <img src={img} alt="" className="w-full h-full object-cover object-top" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details side */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-micro-label text-[#D4A017]">{product.collection}</p>
            <h3 className="font-cormorant text-3xl sm:text-4xl text-[#171932] mt-1 font-medium">
              {product.name}
            </h3>
            <p className="text-xs uppercase tracking-[0.16em] text-[#62678B] mt-1">
              {product.productCode} · {product.color} {product.fabric}
            </p>
            <p className="text-xl font-medium text-[#151B8D] mt-4">
              {formatPrice(product.price)}
            </p>

            <div className="h-px bg-[#D4A017]/30 my-5" />

            <p className="text-sm text-[#171932]/85 leading-relaxed">{product.description}</p>

            <dl className="mt-5 grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs border-t border-[#D4A017]/20 pt-4">
              <div>
                <dt className="text-[#62678B] uppercase tracking-[0.14em] text-[10px]">Fabric</dt>
                <dd className="text-[#171932] font-medium mt-0.5">{product.fabric}</dd>
              </div>
              <div>
                <dt className="text-[#62678B] uppercase tracking-[0.14em] text-[10px]">Colour</dt>
                <dd className="text-[#171932] font-medium mt-0.5 flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full border border-[#171932]/20 inline-block"
                    style={{ backgroundColor: product.colorHex }}
                  />
                  {product.color}
                </dd>
              </div>
              {product.length && (
                <div>
                  <dt className="text-[#62678B] uppercase tracking-[0.14em] text-[10px]">Length</dt>
                  <dd className="text-[#171932] font-medium mt-0.5">{product.length}</dd>
                </div>
              )}
              {product.blousePiece && (
                <div>
                  <dt className="text-[#62678B] uppercase tracking-[0.14em] text-[10px]">Blouse</dt>
                  <dd className="text-[#171932] font-medium mt-0.5">Included</dd>
                </div>
              )}
            </dl>
          </div>

          <div className="mt-7 space-y-3">
            <button
              type="button"
              onClick={() => openEnquiryModal(product)}
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[46px] bg-[#151B8D] hover:bg-[#0B104F] text-[#FAF8F3] text-xs uppercase tracking-[0.18em] font-medium rounded-[2px] transition-colors"
            >
              <Instagram className="w-4 h-4" />
              Order on Instagram
            </button>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                className={cn(
                  'flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] border text-xs uppercase tracking-[0.16em] rounded-[2px] transition-colors',
                  saved
                    ? 'border-[#C2185B] text-[#C2185B] bg-[#C2185B]/5'
                    : 'border-[#151B8D]/30 text-[#171932] hover:border-[#151B8D]'
                )}
              >
                <Heart className={cn('w-4 h-4', saved && 'fill-[#C2185B] text-[#C2185B]')} />
                {saved ? 'Saved' : 'Wishlist'}
              </button>

              <Link
                to={`/product/${product.slug}`}
                onClick={closeQuickView}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] border border-[#D4A017]/60 text-[#151B8D] hover:bg-[#F2EBDD] text-xs uppercase tracking-[0.16em] rounded-[2px] transition-colors"
              >
                Full Details
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
