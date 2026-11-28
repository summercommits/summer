import { Link } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '@/src/types';
import { CATEGORY_META } from '@/src/data/products';
import { translations } from '@/src/data/translations';
import { formatPrice } from '@/src/lib/currency';
import { useAppStore } from '@/src/store/useAppStore';
import { useCartStore } from '@/src/store/useCartStore';
import { useWishlistStore } from '@/src/store/useWishlistStore';
import { useToastStore } from '@/src/store/useToastStore';
import { OptimizedImage } from '@/src/components/OptimizedImage';

interface ProductCardProps {
  product: Product;
  layout?: 'grid' | 'list';
}

export function ProductCard({ product, layout = 'grid' }: ProductCardProps) {
  const { language, currency, openMiniCart } = useAppStore();
  const addItem = useCartStore((s) => s.addItem);
  const { productIds, toggleWishlist } = useWishlistStore();
  const showToast = useToastStore((s) => s.showToast);

  const isSaved = productIds.includes(product.id);
  const t = translations[language];
  const categoryLabel =
    language === 'bn' ? CATEGORY_META[product.category].bn : CATEGORY_META[product.category].en;

  const defaultVariant =
    product.variants.find((v) => v.stock > 0) ?? product.variants[0];
  const isOutOfStock = product.stock <= 0 || !defaultVariant || defaultVariant.stock <= 0;

  const discountPct =
    product.compareAtPriceBdt && product.compareAtPriceBdt > product.priceBdt
      ? Math.round(((product.compareAtPriceBdt - product.priceBdt) / product.compareAtPriceBdt) * 100)
      : 0;

  const badgeText = isOutOfStock
    ? t.common.outOfStock
    : discountPct > 0
    ? `Save ${discountPct}%`
    : product.bestseller
    ? 'Bestseller'
    : undefined;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) {
      showToast(
        language === 'bn' ? 'দুঃখিত, এই পণ্যটির স্টক শেষ।' : 'Sorry, this piece is currently out of stock.',
        'error'
      );
      return;
    }
    addItem(product.id, defaultVariant.id, 1);
    showToast(
      language === 'bn'
        ? `${product.name.bn} ব্যাগে যোগ করা হয়েছে`
        : `Added ${product.name.en} to your bag`
    );
    openMiniCart();
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? language === 'bn'
          ? 'পছন্দের তালিকায় যুক্ত হয়েছে'
          : 'Saved to your wishlist'
        : language === 'bn'
        ? 'পছন্দের তালিকা থেকে সরানো হয়েছে'
        : 'Removed from wishlist',
      'info'
    );
  };

  if (layout === 'list') {
    return (
      <article className="group bg-crisp-white border border-subtle-border rounded overflow-hidden flex flex-col sm:flex-row transition-all duration-200 hover:shadow-[0_12px_32px_-8px_rgba(121,88,61,0.08)]">
        <Link
          to={`/product/${product.slug}`}
          className="relative sm:w-56 aspect-[3/4] sm:aspect-auto sm:h-auto shrink-0 bg-surface-container overflow-hidden"
        >
          <OptimizedImage
            src={product.images[0]}
            alt={product.name.en}
            objectPosition={product.imagePosition}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
          {badgeText && (
            <span
              className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wider ${
                isOutOfStock
                  ? 'bg-error-container text-on-error-container'
                  : 'bg-tertiary-fixed text-on-tertiary-fixed'
              }`}
            >
              {badgeText}
            </span>
          )}
        </Link>

        <div className="p-6 flex-1 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center justify-between gap-4 mb-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-widest text-secondary">
                {categoryLabel}
              </span>
              <div className="flex items-baseline gap-2 tabular-nums">
                {product.compareAtPriceBdt && (
                  <span className="text-xs line-through text-outline">
                    {formatPrice(product.compareAtPriceBdt, currency)}
                  </span>
                )}
                <span className="text-lg font-semibold text-primary">
                  {formatPrice(product.priceBdt, currency)}
                </span>
              </div>
            </div>

            <Link to={`/product/${product.slug}`} className="block">
              <h3 className="font-serif text-xl text-charcoal-text group-hover:text-primary transition-colors mb-2">
                {product.name[language]}
              </h3>
            </Link>
            <p className="text-sm text-on-surface-variant leading-relaxed mb-3">
              {product.shortDescription[language]}
            </p>
            <div className="flex flex-wrap items-center gap-2 text-xs text-outline">
              <span>{product.artisanDistrict}</span>
              <span aria-hidden="true">·</span>
              <span>{product.dimensions}</span>
              <span aria-hidden="true">·</span>
              <span>
                ★ {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-subtle-border">
            <button
              type="button"
              onClick={handleQuickAdd}
              disabled={isOutOfStock}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-container text-on-primary hover:bg-deep-forest-hover disabled:opacity-50 disabled:cursor-not-allowed text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isOutOfStock ? t.common.outOfStock : t.actions.addToCart}</span>
            </button>
            <button
              type="button"
              onClick={handleWishlist}
              aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
              className="p-2.5 rounded border border-subtle-border text-on-surface-variant hover:text-error hover:border-secondary transition-colors"
            >
              <Heart className={`w-4 h-4 ${isSaved ? 'fill-error text-error' : ''}`} />
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-crisp-white border border-subtle-border rounded overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-8px_rgba(121,88,61,0.08)]">
      <div className="relative w-full aspect-[3/4] bg-surface-container overflow-hidden">
        <Link to={`/product/${product.slug}`} className="block w-full h-full">
          <OptimizedImage
            src={product.images[0]}
            alt={product.name.en}
            objectPosition={product.imagePosition}
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
          />
        </Link>

        {badgeText && (
          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded text-[11px] font-semibold uppercase tracking-wider pointer-events-none ${
              isOutOfStock
                ? 'bg-error-container text-on-error-container'
                : 'bg-tertiary-fixed text-on-tertiary-fixed'
            }`}
          >
            {badgeText}
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface/90 backdrop-blur-sm flex items-center justify-center text-on-surface-variant hover:text-error transition-colors border border-subtle-border/60"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-error text-error' : ''}`} />
        </button>

        <div className="hidden md:block absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={isOutOfStock}
            className="w-full py-2.5 bg-surface/95 hover:bg-jute-subtle text-primary disabled:opacity-60 text-xs font-semibold uppercase tracking-wider rounded border border-subtle-border shadow-sm transition-colors"
          >
            {isOutOfStock
              ? t.common.outOfStock
              : `${t.actions.quickAdd} · ${formatPrice(product.priceBdt, currency)}`}
          </button>
        </div>
      </div>

      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-baseline justify-between gap-2 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-widest text-secondary truncate">
              {categoryLabel}
            </span>
            <div className="flex items-baseline gap-1.5 shrink-0 tabular-nums">
              {product.compareAtPriceBdt && (
                <span className="text-xs line-through text-outline">
                  {formatPrice(product.compareAtPriceBdt, currency)}
                </span>
              )}
              <span className="text-base font-semibold text-primary">
                {formatPrice(product.priceBdt, currency)}
              </span>
            </div>
          </div>

          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="font-medium text-base text-charcoal-text group-hover:text-primary transition-colors leading-snug mb-1">
              {product.name[language]}
            </h3>
          </Link>

          <p className="text-[13px] text-on-surface-variant line-clamp-2 leading-relaxed">
            {product.shortDescription[language]}
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 pt-2 border-t border-subtle-border/70 text-xs text-outline">
          <span className="truncate">
            {product.artisanDistrict} · ★ {product.rating.toFixed(1)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={isOutOfStock}
            className="md:hidden text-xs font-semibold text-primary hover:text-secondary uppercase tracking-wider shrink-0 py-1 px-2"
          >
            + {t.actions.addToCart}
          </button>
        </div>
      </div>
    </article>
  );
}
