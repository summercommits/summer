import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Search, ShoppingBag, Heart, Menu, X, Globe } from 'lucide-react';
import { translations } from '@/src/data/translations';
import { useAppStore } from '@/src/store/useAppStore';
import { useCartStore } from '@/src/store/useCartStore';
import { useWishlistStore } from '@/src/store/useWishlistStore';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const {
    language,
    currency,
    toggleLanguage,
    toggleCurrency,
    openMiniCart,
    openSearch,
  } = useAppStore();

  const totalBagCount = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const wishlistCount = useWishlistStore((s) => s.productIds.length);

  const t = translations[language];

  const navItems = [
    { to: '/shop', label: t.nav.shop },
    { to: '/about', label: t.nav.about },
    { to: '/impact', label: t.nav.impact },
    { to: '/stories', label: t.nav.journal },
    { to: '/track-order', label: t.nav.track },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-surface/95 backdrop-blur-md border-b border-subtle-border">
      {/* Slim announcement & switcher bar (desktop/tablet only to keep mobile sticky height <= 15%) */}
      <div className="hidden sm:block bg-primary-container text-on-primary text-[11px] font-medium tracking-wider">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 h-8 flex items-center justify-between gap-4">
          <p className="truncate text-on-primary/95">{t.announcement}</p>
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Switch language between English and Bangla"
              className="inline-flex items-center gap-1.5 hover:text-tertiary-fixed transition-colors whitespace-nowrap py-0.5"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{language === 'en' ? 'বাংলা' : 'EN'}</span>
            </button>
            <span aria-hidden="true" className="opacity-40">|</span>
            <button
              type="button"
              onClick={toggleCurrency}
              aria-label="Switch currency between BDT and USD"
              className="hover:text-tertiary-fixed transition-colors whitespace-nowrap py-0.5 tabular-nums"
            >
              {currency === 'BDT' ? 'BDT ৳' : 'USD $ (Demo)'}
            </button>
          </div>
        </div>
      </div>

      {/* Main 3-Zone Top Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 h-14 sm:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="font-serif text-2xl tracking-wider uppercase text-primary font-semibold whitespace-nowrap shrink-0"
        >
          {t.brandName}
        </Link>

        {/* Zone 2: Concise Desktop Nav Links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-xs uppercase tracking-widest whitespace-nowrap shrink-0 py-1.5 transition-colors border-b-2 ${
                  isActive
                    ? 'border-primary-container text-primary font-semibold'
                    : 'border-transparent text-on-surface-variant hover:text-primary'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Interactive Search, Language (mobile), Wishlist, Bag */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search products"
            className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors rounded"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            className="sm:hidden px-2 py-1 text-xs font-semibold text-primary border border-subtle-border rounded whitespace-nowrap"
          >
            {language === 'en' ? 'বাংলা' : 'EN'}
          </button>

          <Link
            to="/shop?wishlist=1"
            aria-label="Wishlist"
            className="relative p-2 min-w-[40px] min-h-[40px] hidden sm:flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors rounded"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 bg-secondary text-on-secondary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
                {wishlistCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openMiniCart}
            aria-label={`Open shopping bag (${totalBagCount} items)`}
            className="relative p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-primary hover:bg-jute-subtle transition-colors rounded"
          >
            <ShoppingBag className="w-5 h-5" />
            {totalBagCount > 0 && (
              <span className="absolute top-1 right-1 bg-primary-container text-on-primary text-[10px] font-bold min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center tabular-nums">
                {totalBagCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-2 min-w-[40px] min-h-[40px] flex items-center justify-center text-primary rounded"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-subtle-border bg-surface px-5 py-5 space-y-4">
          <nav aria-label="Mobile" className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `py-2 text-sm uppercase tracking-widest border-b border-subtle-border/60 ${
                    isActive ? 'text-primary font-semibold' : 'text-charcoal-text'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="py-2 text-sm uppercase tracking-widest border-b border-subtle-border/60 text-charcoal-text"
            >
              {t.nav.contact}
            </NavLink>
          </nav>

          <div className="flex items-center justify-between pt-2">
            <button
              type="button"
              onClick={toggleCurrency}
              className="px-3 py-2 text-xs font-semibold border border-subtle-border rounded bg-surface-container-low text-primary"
            >
              Currency: {currency === 'BDT' ? 'BDT ৳' : 'USD $ (Demo)'}
            </button>
            <Link
              to="/shop?wishlist=1"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs font-semibold text-secondary uppercase tracking-wider"
            >
              {t.actions.wishlist} ({wishlistCount})
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
