import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown, Heart, Instagram, Menu, Search } from 'lucide-react';
import { useWishlist } from '../../hooks/useWishlist';
import { BrandLogo, EightPetalFlower } from '../ui/BrandLogo';
import { MobileMenu } from './MobileMenu';
import { LUXURY_EASE } from '../../utils/animations';
import { getInstagramDmTarget } from '../../utils/instagram';
import { SAREE_MEDIA } from '../../data/media';
import { cn } from '../../utils/cn';

const MEGA_MENU_COLLECTIONS = [
  { name: 'Silk Sarees', to: '/collections/silk-sarees', note: 'Lustrous temple & zari borders' },
  { name: 'Cotton Sarees', to: '/collections/cotton-sarees', note: 'Airy everyday handloom' },
  { name: 'Banarasi Sarees', to: '/collections/banarasi-sarees', note: 'Kadhua floral brocades' },
  { name: 'Organza Sarees', to: '/collections/organza-sarees', note: 'Sheer embroidered delicacy' },
  { name: 'Festive Collection', to: '/collections/festive-edit', note: 'Joyful celebratory tones' },
  { name: 'Wedding Collection', to: '/collections/wedding-collection', note: 'Heirloom ceremonial drapes' },
];

export function Navbar() {
  const { wishlistCount, openSearch } = useWishlist();
  const [scrolled, setScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { profileUrl } = getInstagramDmTarget();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaMenuOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    cn(
      'relative py-1.5 text-[12px] uppercase tracking-[0.16em] font-medium transition-colors group',
      isActive ? 'text-[#151B8D]' : 'text-[#171932] hover:text-[#151B8D]'
    );

  return (
    <>
      <header
        onMouseLeave={() => setMegaMenuOpen(false)}
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-400 border-b border-[#D4A017]/45',
          scrolled
            ? 'bg-[#FAF8F3]/95 backdrop-blur-md shadow-[0_2px_18px_rgba(11,16,79,0.05)]'
            : 'bg-[#FAF8F3]'
        )}
      >
        <div className="vk-container">
          {/* Desktop Navigation (82px height) */}
          <div className="hidden lg:grid grid-cols-12 items-center h-[82px]">
            {/* Left links */}
            <nav className="col-span-5 flex items-center gap-7" aria-label="Primary navigation left">
              <NavLink to="/" end className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    <span>Home</span>
                    <span
                      className={cn(
                        'absolute left-0 bottom-0 h-[1.5px] bg-[#D4A017] transition-all duration-300',
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      )}
                    />
                  </>
                )}
              </NavLink>

              <div
                className="relative"
                onMouseEnter={() => setMegaMenuOpen(true)}
              >
                <NavLink
                  to="/collections"
                  className={({ isActive }) =>
                    cn(
                      'relative py-1.5 inline-flex items-center gap-1.5 text-[12px] uppercase tracking-[0.16em] font-medium transition-colors group',
                      isActive || megaMenuOpen
                        ? 'text-[#151B8D]'
                        : 'text-[#171932] hover:text-[#151B8D]'
                    )
                  }
                >
                  <span>Collections</span>
                  <ChevronDown
                    className={cn(
                      'w-3.5 h-3.5 transition-transform duration-300',
                      megaMenuOpen && 'rotate-180'
                    )}
                  />
                  <span
                    className={cn(
                      'absolute left-0 bottom-0 h-[1.5px] bg-[#D4A017] transition-all duration-300',
                      megaMenuOpen ? 'w-full' : 'w-0 group-hover:w-full'
                    )}
                  />
                </NavLink>
              </div>

              <NavLink to="/new-arrivals" className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    <span>New Arrivals</span>
                    <span
                      className={cn(
                        'absolute left-0 bottom-0 h-[1.5px] bg-[#D4A017] transition-all duration-300',
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      )}
                    />
                  </>
                )}
              </NavLink>
            </nav>

            {/* Centre Official Brand Logo */}
            <div className="col-span-2 flex justify-center">
              <Link
                to="/"
                aria-label="Vayana Kriti Home"
                className={cn(
                  'transition-transform duration-500 ease-out inline-block',
                  scrolled ? 'scale-90' : 'scale-100'
                )}
              >
                <BrandLogo variant="wordmark" />
              </Link>
            </div>

            {/* Right links & Icons */}
            <div className="col-span-5 flex items-center justify-end gap-6">
              <NavLink to="/about" className={navLinkClass}>
                {({ isActive }) => (
                  <>
                    <span>Our Story</span>
                    <span
                      className={cn(
                        'absolute left-0 bottom-0 h-[1.5px] bg-[#D4A017] transition-all duration-300',
                        isActive ? 'w-full' : 'w-0 group-hover:w-full'
                      )}
                    />
                  </>
                )}
              </NavLink>

              <div className="h-4 w-px bg-[#D4A017]/35" aria-hidden="true" />

              <button
                type="button"
                onClick={openSearch}
                aria-label="Search sarees"
                className="w-10 h-10 flex items-center justify-center text-[#171932] hover:text-[#151B8D] transition-colors"
              >
                <Search className="w-[18px] h-[18px]" />
              </button>

              <Link
                to="/wishlist"
                aria-label={`Wishlist (${wishlistCount} saved)`}
                className="w-10 h-10 flex items-center justify-center text-[#171932] hover:text-[#151B8D] transition-colors relative"
              >
                <Heart className="w-[18px] h-[18px]" />
                <AnimatePresence>
                  {wishlistCount > 0 && (
                    <motion.span
                      key={wishlistCount}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      transition={{ duration: 0.25, ease: LUXURY_EASE }}
                      className="absolute top-1.5 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#151B8D] text-[#FAF8F3] text-[10px] font-medium flex items-center justify-center"
                    >
                      {wishlistCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Link>

              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vayana Kriti Instagram"
                className="w-10 h-10 flex items-center justify-center text-[#171932] hover:text-[#151B8D] transition-colors"
              >
                <Instagram className="w-[18px] h-[18px]" />
              </a>
            </div>
          </div>

          {/* Mobile Navigation (66px height) */}
          <div className="flex lg:hidden items-center justify-between h-[66px]">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="w-11 h-11 -ml-2 flex items-center justify-center text-[#151B8D]"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link
              to="/"
              aria-label="Vayana Kriti Home"
              className={cn(
                'transition-transform duration-300',
                scrolled ? 'scale-92' : 'scale-100'
              )}
            >
              <BrandLogo variant="monogram" className="h-10" />
            </Link>

            <div className="flex items-center -mr-2">
              <button
                type="button"
                onClick={openSearch}
                aria-label="Open search"
                className="w-11 h-11 flex items-center justify-center text-[#171932]"
              >
                <Search className="w-[19px] h-[19px]" />
              </button>
              <Link
                to="/wishlist"
                aria-label={`Wishlist (${wishlistCount} saved)`}
                className="w-11 h-11 flex items-center justify-center text-[#171932] relative"
              >
                <Heart className="w-[19px] h-[19px]" />
                {wishlistCount > 0 && (
                  <span className="absolute top-2 right-1.5 min-w-[16px] h-4 px-1 rounded-full bg-[#151B8D] text-[#FAF8F3] text-[10px] flex items-center justify-center">
                    {wishlistCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Desktop Collections Mega Menu */}
        <AnimatePresence>
          {megaMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: LUXURY_EASE }}
              className="hidden lg:block absolute left-0 right-0 top-full bg-[#FAF8F3] border-b border-[#D4A017]/50 shadow-xl"
            >
              <div className="vk-container py-9 grid grid-cols-12 gap-8 items-center">
                <div className="col-span-7">
                  <div className="flex items-center gap-2.5 mb-5">
                    <EightPetalFlower size={18} />
                    <span className="text-micro-label text-[#151B8D]">
                      Curated Saree Categories
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                    {MEGA_MENU_COLLECTIONS.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        onClick={() => setMegaMenuOpen(false)}
                        className="group py-2 border-b border-[#D4A017]/20 flex items-center justify-between"
                      >
                        <div>
                          <p className="font-cormorant text-2xl text-[#171932] group-hover:text-[#151B8D] transition-colors">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#62678B] mt-0.5">{item.note}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#D4A017] opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </Link>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Link
                      to="/collections"
                      onClick={() => setMegaMenuOpen(false)}
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#151B8D] font-medium hover:text-[#0B104F]"
                    >
                      Browse All 16 Sarees
                      <ArrowRight className="w-3.5 h-3.5 text-[#D4A017]" />
                    </Link>
                  </div>
                </div>

                {/* Large editorial photograph inside mega menu */}
                <div className="col-span-5">
                  <Link
                    to="/collections/banarasi-sarees"
                    onClick={() => setMegaMenuOpen(false)}
                    className="group relative block aspect-[4/3] overflow-hidden rounded-[2px] border border-[#D4A017]/35"
                  >
                    <img
                      src={SAREE_MEDIA.detailZariPinkGold}
                      alt="Vayana Kriti Banarasi Zari Brocade Edit"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B104F]/80 via-[#0B104F]/20 to-transparent flex flex-col justify-end p-5">
                      <span className="text-[10px] uppercase tracking-[0.22em] text-[#E4AE22]">
                        Featured Edit
                      </span>
                      <p className="font-cormorant text-2xl text-[#FAF8F3] mt-0.5">
                        Heritage Brocade & Zari Craft
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        wishlistCount={wishlistCount}
        onOpenSearch={openSearch}
      />
    </>
  );
}
