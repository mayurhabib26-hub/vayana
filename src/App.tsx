import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'motion/react';
import { WishlistProvider } from './context/WishlistContext';
import { SmoothScrollProvider } from './components/animations/SmoothScrollProvider';
import { ScrollProgress } from './components/animations/ScrollProgress';
import { BrandIntro } from './components/animations/BrandIntro';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { QuickView } from './components/products/QuickView';
import { InstagramEnquiry } from './components/products/InstagramEnquiry';
import { SearchOverlay } from './components/ui/SearchOverlay';
import { Toast } from './components/ui/Toast';
import { EightPetalFlower } from './components/ui/BrandLogo';

// Home is eagerly loaded for instant first paint; secondary pages are code-split
import Home from './pages/Home';
const Collections = lazy(() => import('./pages/Collections'));
const ProductDetails = lazy(() => import('./pages/ProductDetails'));
const NewArrivals = lazy(() => import('./pages/NewArrivals'));
const Wishlist = lazy(() => import('./pages/Wishlist'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const FAQ = lazy(() => import('./pages/FAQ'));
const HowToOrder = lazy(() => import('./pages/HowToOrder'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RouteLoader() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#FAF8F3]">
      <EightPetalFlower size={28} className="animate-spin [animation-duration:4s]" />
      <p className="text-[11px] uppercase tracking-[0.22em] text-[#62678B] mt-3">
        Unfolding Drape...
      </p>
    </div>
  );
}

function AppShell() {
  const location = useLocation();

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#171932]">
        <ScrollProgress />
        <BrandIntro />
        <Navbar />

        <main className="flex-1">
          <Suspense fallback={<RouteLoader />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/collections" element={<Collections />} />
                <Route path="/collections/:slug" element={<Collections />} />
                <Route path="/product/:slug" element={<ProductDetails />} />
                <Route path="/new-arrivals" element={<NewArrivals />} />
                <Route path="/wishlist" element={<Wishlist />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/faq" element={<FAQ />} />
                <Route path="/how-to-order" element={<HowToOrder />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>

        <Footer />

        {/* Global Overlays & Modals */}
        <SearchOverlay />
        <QuickView />
        <InstagramEnquiry />
        <Toast />
      </div>
    </SmoothScrollProvider>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <WishlistProvider>
        <AppShell />
      </WishlistProvider>
    </MotionConfig>
  );
}
