import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Heart, Instagram, Search, X } from 'lucide-react';
import { LUXURY_EASE } from '../../utils/animations';
import { BrandLogo, EightPetalFlower } from '../ui/BrandLogo';
import { BotanicalAccent, EmbroideryCorner } from '../ui/BotanicalAccent';
import { getInstagramDmTarget } from '../../utils/instagram';
import { BRAND_CONFIG } from '../../config/brand';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  wishlistCount: number;
  onOpenSearch: () => void;
}

const MOBILE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Collections', to: '/collections' },
  { label: 'New Arrivals', to: '/new-arrivals' },
  { label: 'Our Story', to: '/about' },
  { label: 'How to Order', to: '/how-to-order' },
  { label: 'Contact & Instagram', to: '/contact' },
  { label: 'FAQ', to: '/faq' },
];

export function MobileMenu({
  isOpen,
  onClose,
  wishlistCount,
  onOpenSearch,
}: MobileMenuProps) {
  const { profileUrl } = getInstagramDmTarget();

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="mobile-menu-overlay"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.42, ease: LUXURY_EASE }}
          className="fixed inset-0 z-[95] bg-[#FAF8F3] flex flex-col justify-between overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          {/* Decorative corner motifs */}
          <EmbroideryCorner className="absolute top-2 left-2 w-24 h-24 opacity-60" />
          <BotanicalAccent className="absolute bottom-20 right-0 w-40 h-32 opacity-70" />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between px-5 h-[66px] border-b border-[#D4A017]/35">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-11 h-11 flex items-center justify-center text-[#151B8D]"
            >
              <X className="w-6 h-6" />
            </button>

            <Link to="/" onClick={onClose} aria-label="Vayana Kriti Home">
              <BrandLogo variant="monogram" className="h-10" />
            </Link>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenSearch();
                }}
                aria-label="Open search"
                className="w-11 h-11 flex items-center justify-center text-[#171932]"
              >
                <Search className="w-5 h-5" />
              </button>
              <Link
                to="/wishlist"
                onClick={onClose}
                aria-label="Wishlist"
                className="w-11 h-11 flex items-center justify-center text-[#171932] relative"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-2 right-1.5 w-4 h-4 rounded-full bg-[#151B8D] text-[#FAF8F3] text-[10px] flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          {/* Staggered Serif Links */}
          <nav className="relative z-10 px-7 py-8 flex-1 flex flex-col justify-center">
            <ul className="space-y-4">
              {MOBILE_LINKS.map((link, idx) => (
                <motion.li
                  key={link.to}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.05,
                    ease: LUXURY_EASE,
                  }}
                >
                  <Link
                    to={link.to}
                    onClick={onClose}
                    className="group flex items-center justify-between py-1.5 border-b border-[#D4A017]/20"
                  >
                    <span className="font-cormorant text-3xl text-[#171932] group-hover:text-[#151B8D] transition-colors">
                      {link.label}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#D4A017] group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          {/* Bottom Brand Signature */}
          <div className="relative z-10 px-7 py-6 border-t border-[#D4A017]/30 bg-[#F2EBDD]/45 flex items-center justify-between">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#151B8D] font-medium flex items-center gap-2">
                <EightPetalFlower size={14} />
                {BRAND_CONFIG.statement}
              </p>
              <p className="font-cormorant italic text-sm text-[#62678B] mt-0.5">
                {BRAND_CONFIG.tagline}
              </p>
            </div>
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vayana Kriti Instagram"
              className="w-11 h-11 rounded-full border border-[#151B8D]/30 flex items-center justify-center text-[#151B8D]"
            >
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
