import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowUp, Instagram } from 'lucide-react';
import { BrandLogo, EightPetalFlower, LOOM_THREAD_COLORS } from '../ui/BrandLogo';
import { BotanicalAccent } from '../ui/BotanicalAccent';
import { BRAND_CONFIG } from '../../config/brand';
import { getInstagramDmTarget } from '../../utils/instagram';
import { useSmoothScroll } from '../animations/SmoothScrollProvider';

export function Footer() {
  const { scrollToTop } = useSmoothScroll();
  const { profileUrl } = getInstagramDmTarget();
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0B104F] text-[#FAF8F3] overflow-hidden">
      {/* Very thin multicoloured woven top border inspired by the official logo threads */}
      <div className="grid grid-cols-6 h-[3px] w-full" aria-hidden="true">
        {LOOM_THREAD_COLORS.map((color) => (
          <div key={color} style={{ backgroundColor: color }} />
        ))}
      </div>

      {/* Subtle oversized VK watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-10 right-2 lg:right-12 font-cinzel text-[170px] sm:text-[260px] leading-none text-[#FAF8F3]/[0.03] font-semibold"
      >
        VK
      </div>

      {/* Custom floral accent */}
      <BotanicalAccent className="absolute top-12 right-0 w-44 h-36 opacity-25" />

      <div className="vk-container relative z-10 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Wordmark & Philosophy */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <BrandLogo variant="full" tone="light" className="items-start text-left" />
            <p className="text-sm text-[#FAF8F3]/75 max-w-sm mt-5 leading-relaxed">
              A contemporary Indian saree house celebrating vibrant threads, woven artistry,
              and effortless drapes curated directly via Instagram.
            </p>
          </div>

          {/* Columns */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pt-4">
            {/* EXPLORE */}
            <div>
              <h4 className="text-micro-label text-[#E4AE22] mb-5">Explore</h4>
              <ul className="space-y-3 text-sm text-[#FAF8F3]/80">
                <li>
                  <Link to="/" className="hover:text-[#D4A017] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/collections" className="hover:text-[#D4A017] transition-colors">
                    Collections
                  </Link>
                </li>
                <li>
                  <Link to="/new-arrivals" className="hover:text-[#D4A017] transition-colors">
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-[#D4A017] transition-colors">
                    Our Story
                  </Link>
                </li>
              </ul>
            </div>

            {/* CUSTOMER CARE */}
            <div>
              <h4 className="text-micro-label text-[#E4AE22] mb-5">Customer Care</h4>
              <ul className="space-y-3 text-sm text-[#FAF8F3]/80">
                <li>
                  <Link to="/how-to-order" className="hover:text-[#D4A017] transition-colors">
                    How to Order
                  </Link>
                </li>
                <li>
                  <Link to="/faq#shipping" className="hover:text-[#D4A017] transition-colors">
                    Shipping Information
                  </Link>
                </li>
                <li>
                  <Link to="/faq#returns" className="hover:text-[#D4A017] transition-colors">
                    Returns and Exchanges
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="hover:text-[#D4A017] transition-colors">
                    Frequently Asked Questions
                  </Link>
                </li>
              </ul>
            </div>

            {/* CONNECT */}
            <div>
              <h4 className="text-micro-label text-[#E4AE22] mb-5">Connect</h4>
              <ul className="space-y-3 text-sm text-[#FAF8F3]/80">
                <li>
                  <a
                    href={profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 hover:text-[#D4A017] transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-[#E4AE22]" />
                    Instagram
                  </a>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-[#D4A017] transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/wishlist" className="hover:text-[#D4A017] transition-colors">
                    Wishlist
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Gold decorative divider */}
        <div className="my-10 md:my-12 flex items-center gap-4">
          <div className="h-px flex-1 bg-[#D4A017]/30" />
          <EightPetalFlower size={20} />
          <div className="h-px flex-1 bg-[#D4A017]/30" />
        </div>

        {/* Bottom row + Animated back-to-top button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/70">
          <p>
            © {year} {BRAND_CONFIG.brandName}. {BRAND_CONFIG.statement}.
          </p>

          <motion.button
            type="button"
            onClick={scrollToTop}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            aria-label="Back to top"
            className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D4A017]/40 hover:border-[#D4A017] text-[#FAF8F3] hover:text-[#E4AE22] text-[11px] uppercase tracking-[0.18em] rounded-[2px] transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
