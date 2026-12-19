import { createContext, useContext, useEffect, useRef, type ReactNode } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import Lenis from 'lenis';
import { useReducedMotion } from 'motion/react';
import { useWishlist } from '../../hooks/useWishlist';

interface SmoothScrollContextValue {
  scrollToTop: () => void;
  scrollToElement: (target: string | HTMLElement) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTop: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
  scrollToElement: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const rafIdRef = useRef<number | null>(null);
  const scrollHistoryRef = useRef<Record<string, number>>({});
  const prefersReducedMotion = useReducedMotion();
  const location = useLocation();
  const navType = useNavigationType();
  const { activeEnquiryProduct, activeQuickViewProduct, isSearchOpen } = useWishlist();

  const isModalOpen = Boolean(activeEnquiryProduct || activeQuickViewProduct || isSearchOpen);

  // Single Lenis instance & single requestAnimationFrame loop
  useEffect(() => {
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    let active = true;
    const raf = (time: number) => {
      if (!active) return;
      lenis.raf(time);
      rafIdRef.current = requestAnimationFrame(raf);
    };
    rafIdRef.current = requestAnimationFrame(raf);

    // Support in-page anchor clicks
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash.length < 2) return;
      const el = document.querySelector(hash) as HTMLElement | null;
      if (el) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -86 });
      }
    };

    document.addEventListener('click', handleAnchorClick);

    return () => {
      active = false;
      document.removeEventListener('click', handleAnchorClick);
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Pause Lenis background scroll when modals/overlays are open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (isModalOpen) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
      lenis?.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  // Track scroll positions per history key and handle route reset vs POP back navigation
  useEffect(() => {
    const currentKey = location.key || location.pathname;

    const savePosition = () => {
      scrollHistoryRef.current[currentKey] = window.scrollY;
    };

    window.addEventListener('scroll', savePosition, { passive: true });
    return () => {
      window.removeEventListener('scroll', savePosition);
    };
  }, [location.key, location.pathname]);

  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash) as HTMLElement | null;
      if (el) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, { immediate: true, offset: -86 });
        } else {
          el.scrollIntoView();
        }
        return;
      }
    }

    const saved = scrollHistoryRef.current[location.key || location.pathname];
    if (navType === 'POP' && typeof saved === 'number') {
      requestAnimationFrame(() => {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(saved, { immediate: true });
        } else {
          window.scrollTo(0, saved);
        }
      });
    } else {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo(0, 0);
      }
    }
  }, [location.pathname, location.search, location.hash, location.key, navType]);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToElement = (target: string | HTMLElement) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -86 });
    } else if (typeof target === 'string') {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <SmoothScrollContext.Provider value={{ scrollToTop, scrollToElement }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
