import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Truck, ArrowRight, Tag } from 'lucide-react';
import { translations } from '@/src/data/translations';
import { FREE_DELIVERY_THRESHOLD_BDT, formatPrice } from '@/src/lib/currency';
import { updateDocumentMeta } from '@/src/lib/seo';
import { orderService } from '@/src/services/orderService';
import { productService } from '@/src/services/productService';
import { useAppStore } from '@/src/store/useAppStore';
import { useCartStore } from '@/src/store/useCartStore';
import { useToastStore } from '@/src/store/useToastStore';
import { OptimizedImage } from '@/src/components/OptimizedImage';
import { EmptyState } from '@/src/components/EmptyState';

export function CartPage() {
  const { language, currency } = useAppStore();
  const {
    items,
    couponCode,
    discountBdt,
    deliveryZone,
    updateQuantity,
    removeItem,
    setCoupon,
    clearCoupon,
    setDeliveryZone,
    getSubtotalBdt,
  } = useCartStore();
  const showToast = useToastStore((s) => s.showToast);

  const [couponInput, setCouponInput] = useState(couponCode);
  const t = translations[language];

  useEffect(() => {
    updateDocumentMeta({
      title: 'Shopping Bag',
      description: 'Review your selected Bangladeshi jute pieces, estimate delivery, and apply demo coupons.',
    });
  }, []);

  const subtotalBdt = getSubtotalBdt();
  const activeDiscount = Math.min(subtotalBdt, discountBdt);
  const netSubtotal = Math.max(0, subtotalBdt - activeDiscount);
  const deliveryFeeBdt = orderService.calculateDeliveryFee(netSubtotal, deliveryZone);
  const totalBdt = netSubtotal + deliveryFeeBdt;

  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD_BDT - subtotalBdt);
  const progressPct = Math.min(100, Math.round((subtotalBdt / FREE_DELIVERY_THRESHOLD_BDT) * 100));

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const res = orderService.validateCoupon(couponInput, subtotalBdt);
    if (!res.valid) {
      showToast(res.message, 'error');
      return;
    }
    setCoupon(couponInput.trim().toUpperCase(), res.discountBdt);
    showToast(res.message);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16">
        <EmptyState
          title={t.cart.emptyTitle}
          description={t.cart.emptyDesc}
          actionLabel={t.actions.exploreCollection}
          onAction={() => (window.location.href = '/shop')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 lg:py-14">
      <h1 className="font-serif text-3xl lg:text-4xl text-primary mb-6">{t.cart.title}</h1>

      {/* Free Delivery Banner */}
      <div className="bg-surface-container-low border border-subtle-border rounded-lg p-4 mb-8">
        <div className="flex items-center gap-2.5 text-sm text-charcoal-text mb-2">
          <Truck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
          <span>
            {remainingForFree === 0
              ? t.cart.freeDeliveryUnlocked
              : t.cart.freeDeliveryRemaining.replace(
                  '{amount}',
                  formatPrice(remainingForFree, currency)
                )}
          </span>
        </div>
        <div className="w-full h-2 bg-surface-variant rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-container transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Line Items */}
        <div className="lg:col-span-8">
          <ul className="divide-y divide-subtle-border border-t border-b border-subtle-border">
            {items.map((item) => {
              const prod = productService.getProductByIdSync(item.productId);
              if (!prod) return null;
              const variant = prod.variants.find((v) => v.id === item.variantId) ?? prod.variants[0];
              const unitPrice = variant ? variant.priceBdt : prod.priceBdt;

              return (
                <li
                  key={`${item.productId}-${item.variantId}`}
                  className="py-6 flex flex-col sm:flex-row gap-5"
                >
                  <Link
                    to={`/product/${prod.slug}`}
                    className="w-24 h-32 rounded bg-surface-container border border-subtle-border overflow-hidden shrink-0"
                  >
                    <OptimizedImage
                      src={prod.images[0]}
                      alt={prod.name.en}
                      className="w-full h-full object-cover"
                    />
                  </Link>

                  <div className="flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={`/product/${prod.slug}`}
                          className="font-serif text-xl text-primary hover:text-secondary transition-colors"
                        >
                          {prod.name[language]}
                        </Link>
                        {variant && (
                          <p className="text-xs text-outline mt-1">
                            {variant.size} · {variant.color} · Made in {prod.artisanDistrict}
                          </p>
                        )}
                      </div>
                      <span className="text-base font-semibold text-primary tabular-nums">
                        {formatPrice(unitPrice * item.quantity, currency)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="inline-flex items-center border border-subtle-border rounded bg-crisp-white">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                          className="p-2 text-on-surface-variant hover:text-primary"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 text-sm font-semibold tabular-nums">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                          className="p-2 text-on-surface-variant hover:text-primary"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.productId, item.variantId)}
                        className="inline-flex items-center gap-1.5 text-xs text-outline hover:text-error transition-colors"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                        <span>{t.actions.remove}</span>
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-6">
            <Link
              to="/shop"
              className="text-xs font-semibold uppercase tracking-wider text-primary hover:text-secondary underline underline-offset-4"
            >
              ← {t.actions.continueShopping}
            </Link>
          </div>
        </div>

        {/* Order Summary */}
        <aside className="lg:col-span-4">
          <div className="bg-surface-container-low border border-subtle-border rounded-lg p-6 space-y-6 sticky top-28">
            <h2 className="font-serif text-2xl text-primary">Order Summary</h2>

            {/* Delivery Zone Estimate */}
            <div className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-secondary">
                {t.cart.deliveryEstimate}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setDeliveryZone('inside-dhaka')}
                  className={`py-2.5 px-3 text-xs font-medium rounded border transition-colors ${
                    deliveryZone === 'inside-dhaka'
                      ? 'bg-primary-container text-on-primary border-primary-container'
                      : 'bg-crisp-white border-subtle-border text-charcoal-text'
                  }`}
                >
                  Inside Dhaka (৳70)
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryZone('outside-dhaka')}
                  className={`py-2.5 px-3 text-xs font-medium rounded border transition-colors ${
                    deliveryZone === 'outside-dhaka'
                      ? 'bg-primary-container text-on-primary border-primary-container'
                      : 'bg-crisp-white border-subtle-border text-charcoal-text'
                  }`}
                >
                  Outside Dhaka (৳130)
                </button>
              </div>
            </div>

            {/* Coupon Code */}
            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label htmlFor="cart-coupon" className="block text-xs font-semibold uppercase tracking-wider text-secondary">
                Promo Code (Demo)
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-4 h-4 text-outline absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
                  <input
                    id="cart-coupon"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder={t.cart.couponPlaceholder}
                    className="w-full pl-9 pr-3 py-2.5 bg-crisp-white border border-subtle-border rounded text-xs text-charcoal-text focus:outline-none focus:border-primary-container"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 bg-surface border border-secondary text-primary hover:bg-jute-subtle text-xs font-semibold uppercase tracking-wider rounded transition-colors"
                >
                  {t.actions.apply}
                </button>
              </div>
              {couponCode && (
                <div className="flex items-center justify-between text-xs text-primary">
                  <span>Applied: <strong>{couponCode}</strong></span>
                  <button
                    type="button"
                    onClick={() => {
                      clearCoupon();
                      setCouponInput('');
                    }}
                    className="underline text-outline hover:text-error"
                  >
                    Remove
                  </button>
                </div>
              )}
            </form>

            {/* Totals Breakdown */}
            <dl className="space-y-2.5 pt-4 border-t border-subtle-border text-sm tabular-nums">
              <div className="flex justify-between">
                <dt className="text-on-surface-variant">{t.cart.subtotal}</dt>
                <dd className="font-medium text-charcoal-text">{formatPrice(subtotalBdt, currency)}</dd>
              </div>
              {activeDiscount > 0 && (
                <div className="flex justify-between text-primary">
                  <dt>{t.cart.discount}</dt>
                  <dd className="font-medium">-{formatPrice(activeDiscount, currency)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-on-surface-variant">{t.cart.deliveryEstimate}</dt>
                <dd className="font-medium text-charcoal-text">
                  {deliveryFeeBdt === 0 ? 'Free' : formatPrice(deliveryFeeBdt, currency)}
                </dd>
              </div>
              <div className="flex justify-between pt-3 border-t border-subtle-border text-base font-semibold text-primary">
                <dt>{t.cart.total}</dt>
                <dd>{formatPrice(totalBdt, currency)}</dd>
              </div>
            </dl>

            <Link
              to="/checkout"
              className="w-full py-3.5 px-6 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-widest rounded inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>{t.actions.checkout}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
