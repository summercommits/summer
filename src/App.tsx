import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from '@/src/components/Header';
import { Footer } from '@/src/components/Footer';
import { MiniCartDrawer } from '@/src/components/MiniCartDrawer';
import { SearchOverlay } from '@/src/components/SearchOverlay';
import { ToastContainer } from '@/src/components/ToastContainer';
import { HomePage } from '@/src/pages/HomePage';
import { ShopPage } from '@/src/pages/ShopPage';
import { ProductDetailPage } from '@/src/pages/ProductDetailPage';
import { CartPage } from '@/src/pages/CartPage';
import { CheckoutPage } from '@/src/pages/CheckoutPage';
import { OrderConfirmationPage } from '@/src/pages/OrderConfirmationPage';
import { OrderTrackingPage } from '@/src/pages/OrderTrackingPage';
import { AboutPage } from '@/src/pages/AboutPage';
import { ImpactPage } from '@/src/pages/ImpactPage';
import { StoriesPage } from '@/src/pages/StoriesPage';
import { StoryDetailPage } from '@/src/pages/StoryDetailPage';
import { ContactPage } from '@/src/pages/ContactPage';
import { FaqPage, PrivacyPage, ShippingReturnsPage, TermsPage } from '@/src/pages/InfoPages';
import { AdminDemoPage } from '@/src/pages/AdminDemoPage';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, search]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-surface text-charcoal-text">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation/:orderNumber" element={<OrderConfirmationPage />} />
            <Route path="/track-order" element={<OrderTrackingPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/impact" element={<ImpactPage />} />
            <Route path="/stories" element={<StoriesPage />} />
            <Route path="/stories/:slug" element={<StoryDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/shipping-returns" element={<ShippingReturnsPage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/admin-demo" element={<AdminDemoPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <MiniCartDrawer />
        <SearchOverlay />
        <ToastContainer />
      </div>
    </BrowserRouter>
  );
}
