import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, PackageCheck, ArrowRight } from 'lucide-react';
import { formatPrice } from '@/src/lib/currency';
import { updateDocumentMeta } from '@/src/lib/seo';
import { orderService } from '@/src/services/orderService';
import { useAppStore } from '@/src/store/useAppStore';
import { Order } from '@/src/types';
import { EmptyState } from '@/src/components/EmptyState';

export function OrderConfirmationPage() {
  const { orderNumber } = useParams<{ orderNumber: string }>();
  const { currency } = useAppStore();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    updateDocumentMeta({
      title: `Order ${orderNumber || ''} Confirmed`,
      description: 'Demo order confirmation and receipt summary from Deshi.',
    });
    if (!orderNumber) {
      setLoading(false);
      return;
    }
    orderService.getOrderByNumber(orderNumber).then((found) => {
      setOrder(found ?? null);
      setLoading(false);
    });
  }, [orderNumber]);

  if (loading) {
    return <div className="max-w-3xl mx-auto px-4 py-16 text-center text-sm text-outline">Loading receipt...</div>;
  }

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16">
        <EmptyState
          title="Demo order not found"
          description="We could not locate this order number in your browser session."
          actionLabel="Track Another Order"
          onAction={() => (window.location.href = '/track-order')}
        />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="bg-crisp-white border border-subtle-border rounded-lg p-8 sm:p-10 space-y-8">
        <div className="text-center space-y-3 pb-6 border-b border-subtle-border">
          <div className="w-12 h-12 rounded-full bg-primary-fixed text-primary flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed">
            Demo Order Recorded
          </span>
          <h1 className="font-serif text-3xl text-primary">Thank you, {order.customer.name}</h1>
          <p className="text-sm text-on-surface-variant">
            Order Number: <strong className="text-primary font-semibold tabular-nums">{order.orderNumber}</strong>
          </p>
          <p className="text-xs text-outline max-w-md mx-auto">
            This is a simulated confirmation for the Deshi prototype. No payment was charged and no physical shipment was scheduled.
          </p>
        </div>

        {/* Shipping & Payment Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Delivery Address</p>
            <p className="text-charcoal-text font-medium">{order.customer.name}</p>
            <p className="text-on-surface-variant">{order.customer.phone}</p>
            <p className="text-on-surface-variant">
              {order.customer.streetAddress}, {order.customer.upazila}, {order.customer.district}, {order.customer.division}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-1">Payment & Zone (Demo)</p>
            <p className="text-charcoal-text capitalize">
              Method: {order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}
            </p>
            <p className="text-on-surface-variant">
              Zone: {order.deliveryZone === 'inside-dhaka' ? 'Inside Dhaka' : 'Outside Dhaka'}
            </p>
            <p className="text-on-surface-variant">Status: {order.status}</p>
          </div>
        </div>

        {/* Items */}
        <div className="border-t border-subtle-border pt-6 space-y-3">
          <h2 className="font-serif text-xl text-primary">Items</h2>
          <ul className="divide-y divide-subtle-border text-sm">
            {order.items.map((item, idx) => (
              <li key={idx} className="py-3 flex justify-between gap-4">
                <div>
                  <p className="font-medium text-charcoal-text">
                    {item.nameEn} × {item.quantity}
                  </p>
                  <p className="text-xs text-outline">{item.variantLabel}</p>
                </div>
                <span className="font-semibold text-primary tabular-nums">
                  {formatPrice(item.unitPriceBdt * item.quantity, currency)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="space-y-2 pt-4 border-t border-subtle-border text-sm tabular-nums">
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Subtotal</dt>
              <dd>{formatPrice(order.subtotalBdt, currency)}</dd>
            </div>
            {order.discountBdt > 0 && (
              <div className="flex justify-between text-primary">
                <dt>Discount</dt>
                <dd>-{formatPrice(order.discountBdt, currency)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-on-surface-variant">Delivery</dt>
              <dd>{order.deliveryFeeBdt === 0 ? 'Free' : formatPrice(order.deliveryFeeBdt, currency)}</dd>
            </div>
            <div className="flex justify-between pt-2 border-t border-subtle-border text-base font-semibold text-primary">
              <dt>Total</dt>
              <dd>{formatPrice(order.totalBdt, currency)}</dd>
            </div>
          </dl>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link
            to={`/track-order?order=${encodeURIComponent(order.orderNumber)}&phone=${encodeURIComponent(order.customer.phone)}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors"
          >
            <PackageCheck className="w-4 h-4" aria-hidden="true" />
            <span>Track This Order</span>
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 border border-secondary text-primary hover:bg-jute-subtle text-xs font-semibold uppercase tracking-wider rounded transition-colors"
          >
            <span>Continue Shopping</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
