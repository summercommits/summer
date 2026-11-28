import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2, Truck, ShoppingBag } from 'lucide-react';
import { productService } from '@/src/services/productService';
import { translations } from '@/src/data/translations';
import { FREE_DELIVERY_THRESHOLD_BDT, formatPrice } from '@/src/lib/currency';
import { useAppStore } from '@/src/store/useAppStore';
import { useCartStore } from '@/src/store/useCartStore';
import { OptimizedImage } from '@/src/components/OptimizedImage';

export function MiniCartDrawer() {
  const { isMiniCartOpen, closeMiniCart, language, currency } = useAppStore();
  const { items, updateQuantity, removeItem, getSubtotalBdt } = useCartStore();

  const t = translations[language];
  const subtotalBdt = getSubtotalBdt();
  const remainingBdt = Math.max(0, FREE_DELIVERY_THRESHOLD_BDT - subtotalBdt);
  const progressPct = Math.min(100, Math.round((subtotalBdt / FREE_DELIVERY_THRESHOLD_BDT) * 100));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMiniCartOpen) closeMiniCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMiniCartOpen, closeMiniCart]);

  if (!isMiniCartOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.cart.title}
      className="fixed inset-0 z-[60] bg-primary/40 backdrop-blur-xs flex justify-end"
      onClick={closeMiniCart}
    >
      <div
        className="w-full max-w-md bg-surface h-full flex flex-col shadow-2xl border-l border-subtle-border"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-4 border-b border-subtle-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2 className="font-serif text-xl text-primary">{t.cart.title}</h2>
          </div>
          <button
            type="button"
            onClick={closeMiniCart}
            aria-label="Close bag"
            className="p-2 text-outline hover:text-primary rounded"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress Bar */}
        <div className="px-6 py-3 bg-surface-container-low border-b border-subtle-border">
          <div className="flex items-center gap-2 text-xs text-charcoal-text mb-2">
            <Truck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
            <span>
              {remainingBdt === 0
                ? t.cart.freeDeliveryUnlocked
                : t.cart.freeDeliveryRemaining.replace(
                    '{amount}',
                    formatPrice(remainingBdt, currency)
                  )}
            </span>
          </div>
          <div className="w-full h-1.5 bg-surface-variant rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-container transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-outline mb-3 opacity-60" aria-hidden="true" />
              <p className="font-serif text-xl text-primary mb-2">{t.cart.emptyTitle}</p>
              <p className="text-sm text-on-surface-variant max-w-xs mb-6">{t.cart.emptyDesc}</p>
              <Link
                to="/shop"
                onClick={closeMiniCart}
                className="px-6 py-3 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors"
              >
                {t.actions.exploreCollection}
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-subtle-border">
              {items.map((item) => {
                const prod = productService.getProductByIdSync(item.productId);
                if (!prod) return null;
                const variant =
                  prod.variants.find((v) => v.id === item.variantId) ?? prod.variants[0];
                const unitPrice = variant ? variant.priceBdt : prod.priceBdt;

                return (
                  <li key={`${item.productId}-${item.variantId}`} className="py-4 flex gap-4">
                    <Link
                      to={`/product/${prod.slug}`}
                      onClick={closeMiniCart}
                      className="w-20 h-24 rounded bg-surface-container overflow-hidden shrink-0 border border-subtle-border"
                    >
                      <OptimizedImage
                        src={prod.images[0]}
                        alt={prod.name.en}
                        className="w-full h-full object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${prod.slug}`}
                            onClick={closeMiniCart}
                            className="text-sm font-medium text-charcoal-text hover:text-primary line-clamp-1"
                          >
                            {prod.name[language]}
                          </Link>
                          <button
                            type="button"
                            onClick={() => removeItem(item.productId, item.variantId)}
                            aria-label={`Remove ${prod.name.en}`}
                            className="text-outline hover:text-error p-1 shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        {variant && (
                          <p className="text-xs text-outline mt-0.5">
                            {variant.size} · {variant.color}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="inline-flex items-center border border-subtle-border rounded bg-crisp-white">
                          <button
                            type="button"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity - 1)
                            }
                            className="p-1.5 text-on-surface-variant hover:text-primary"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase quantity"
                            onClick={() =>
                              updateQuantity(item.productId, item.variantId, item.quantity + 1)
                            }
                            className="p-1.5 text-on-surface-variant hover:text-primary"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-primary tabular-nums">
                          {formatPrice(unitPrice * item.quantity, currency)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="p-6 border-t border-subtle-border bg-surface-container-low space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-on-surface-variant">{t.cart.subtotal}</span>
              <span className="text-lg font-semibold text-primary tabular-nums">
                {formatPrice(subtotalBdt, currency)}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={closeMiniCart}
                className="py-3 px-4 text-center border border-secondary text-charcoal-text hover:bg-jute-subtle text-xs font-semibold uppercase tracking-wider rounded transition-colors"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={closeMiniCart}
                className="py-3 px-4 text-center bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors"
              >
                {t.actions.checkout}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
