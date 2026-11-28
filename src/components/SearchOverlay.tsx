import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { productService } from '@/src/services/productService';
import { translations } from '@/src/data/translations';
import { formatPrice } from '@/src/lib/currency';
import { useAppStore } from '@/src/store/useAppStore';
import { OptimizedImage } from '@/src/components/OptimizedImage';

export function SearchOverlay() {
  const { isSearchOpen, closeSearch, language, currency } = useAppStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const t = translations[language];
  const suggestions = productService.searchSuggestionsSync(query, 6);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, closeSearch]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    closeSearch();
    navigate(trimmed ? `/shop?q=${encodeURIComponent(trimmed)}` : '/shop');
  };

  const quickTags = ['Tote', 'Planter', 'Rug', 'Basket', 'Coasters', 'Gift'];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Deshi catalog"
      className="fixed inset-0 z-[60] bg-primary/40 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={closeSearch}
    >
      <div
        className="w-full max-w-2xl bg-surface border border-subtle-border rounded-lg shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit} className="flex items-center gap-3 px-5 py-4 border-b border-subtle-border">
          <Search className="w-5 h-5 text-secondary shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.actions.searchPlaceholder}
            className="flex-1 bg-transparent text-base text-charcoal-text placeholder:text-outline focus:outline-none"
          />
          <button
            type="button"
            onClick={closeSearch}
            aria-label="Close search"
            className="p-1.5 text-outline hover:text-primary rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </form>

        <div className="p-5 max-h-[65vh] overflow-y-auto">
          {query.trim() === '' ? (
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-widest text-secondary mb-3">
                {language === 'bn' ? 'জনপ্রিয় খোঁজ' : 'Popular Searches'}
              </p>
              <div className="flex flex-wrap gap-2">
                {quickTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQuery(tag)}
                    className="px-3.5 py-2 text-xs font-medium bg-surface-container-low hover:bg-jute-subtle border border-subtle-border rounded text-charcoal-text transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : suggestions.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-on-surface-variant mb-3">
                {language === 'bn'
                  ? `"${query}"-এর সাথে মেলে এমন কোনো পণ্য পাওয়া যায়নি।`
                  : `No jute pieces matched "${query}".`}
              </p>
              <Link
                to="/shop"
                onClick={closeSearch}
                className="text-xs font-semibold uppercase tracking-wider text-primary underline underline-offset-4"
              >
                {t.actions.exploreCollection}
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-outline">
                <span>
                  {suggestions.length} {language === 'bn' ? 'টি ফলাফল' : 'suggestions'}
                </span>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1 font-semibold text-primary hover:text-secondary"
                >
                  <span>{language === 'bn' ? 'সব ফলাফল দেখুন' : 'View all in Shop'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <ul className="divide-y divide-subtle-border">
                {suggestions.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={closeSearch}
                      className="flex items-center gap-4 py-3 hover:bg-surface-container-low px-2 -mx-2 rounded transition-colors"
                    >
                      <div className="w-12 h-14 rounded bg-surface-container overflow-hidden shrink-0">
                        <OptimizedImage
                          src={item.images[0]}
                          alt={item.name.en}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-charcoal-text truncate">
                          {item.name[language]}
                        </p>
                        <p className="text-xs text-outline truncate">
                          {item.artisanDistrict} · {item.dimensions}
                        </p>
                      </div>
                      <span className="text-sm font-semibold text-primary tabular-nums shrink-0">
                        {formatPrice(item.priceBdt, currency)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
