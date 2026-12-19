import { createContext, useCallback, useMemo, useState, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { Product } from '../types/product';

interface ToastState {
  id: number;
  message: string;
}

interface WishlistContextValue {
  wishlistIds: string[];
  recentIds: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string, productName?: string) => void;
  clearWishlist: () => void;
  addRecentlyViewed: (productId: string) => void;
  wishlistCount: number;
  activeEnquiryProduct: Product | null;
  openEnquiryModal: (product: Product) => void;
  closeEnquiryModal: () => void;
  activeQuickViewProduct: Product | null;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  toast: ToastState | null;
  showToast: (message: string) => void;
  dismissToast: () => void;
}

export const WishlistContext = createContext<WishlistContextValue | null>(null);

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [wishlistIds, setWishlistIds] = useLocalStorage<string[]>('vk_wishlist_ids', []);
  const [recentIds, setRecentIds] = useLocalStorage<string[]>('vk_recent_ids', []);
  const [activeEnquiryProduct, setActiveEnquiryProduct] = useState<Product | null>(null);
  const [activeQuickViewProduct, setActiveQuickViewProduct] = useState<Product | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(productName ? `Removed ${productName} from Wishlist` : 'Removed from Wishlist');
          return prev.filter((id) => id !== productId);
        }
        showToast(productName ? `Saved ${productName} to Wishlist` : 'Saved to Wishlist');
        return [productId, ...prev];
      });
    },
    [setWishlistIds, showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlistIds([]);
    showToast('Wishlist cleared');
  }, [setWishlistIds, showToast]);

  const addRecentlyViewed = useCallback(
    (productId: string) => {
      setRecentIds((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 6));
    },
    [setRecentIds]
  );

  const openEnquiryModal = useCallback((product: Product) => {
    setActiveQuickViewProduct(null);
    setActiveEnquiryProduct(product);
  }, []);

  const closeEnquiryModal = useCallback(() => setActiveEnquiryProduct(null), []);

  const openQuickView = useCallback((product: Product) => {
    setActiveQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => setActiveQuickViewProduct(null), []);

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const value = useMemo<WishlistContextValue>(
    () => ({
      wishlistIds,
      recentIds,
      isWishlisted,
      toggleWishlist,
      clearWishlist,
      addRecentlyViewed,
      wishlistCount: wishlistIds.length,
      activeEnquiryProduct,
      openEnquiryModal,
      closeEnquiryModal,
      activeQuickViewProduct,
      openQuickView,
      closeQuickView,
      isSearchOpen,
      openSearch,
      closeSearch,
      toast,
      showToast,
      dismissToast,
    }),
    [
      wishlistIds,
      recentIds,
      isWishlisted,
      toggleWishlist,
      clearWishlist,
      addRecentlyViewed,
      activeEnquiryProduct,
      openEnquiryModal,
      closeEnquiryModal,
      activeQuickViewProduct,
      openQuickView,
      closeQuickView,
      isSearchOpen,
      openSearch,
      closeSearch,
      toast,
      showToast,
      dismissToast,
    ]
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}
