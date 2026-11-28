import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Package, Search } from 'lucide-react';
import { formatPrice } from '@/src/lib/currency';
import { updateDocumentMeta } from '@/src/lib/seo';
import { isValidBdPhone } from '@/src/lib/validation';
import { ORDER_TIMELINE_STEPS, orderService } from '@/src/services/orderService';
import { useAppStore } from '@/src/store/useAppStore';
import { Order } from '@/src/types';

export function OrderTrackingPage() {
  const { currency } = useAppStore();
  const [searchParams] = useSearchParams();

  const [orderNumber, setOrderNumber] = useState(searchParams.get('order') || '');
  const [phone, setPhone] = useState(searchParams.get('phone') || '');
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    updateDocumentMeta({
      title: 'Track Order (Demo)',
      description: 'Check the simulated delivery timeline for your Deshi jute order.',
    });
  }, []);

  useEffect(() => {
    const preOrder = searchParams.get('order');
    const prePhone = searchParams.get('phone');
    if (preOrder && prePhone) {
      orderService.trackOrder(preOrder, prePhone).then((found) => {
        setTrackedOrder(found ?? null);
        setSearched(true);
      });
    }
  }, [searchParams]);

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!orderNumber.trim()) {
      setErrorMsg('Please enter your order number (e.g. DSH-2025-1042).');
      return;
    }
    if (!isValidBdPhone(phone)) {
      setErrorMsg('Please enter the 11-digit BD phone number used at checkout.');
      return;
    }

    const found = await orderService.trackOrder(orderNumber, phone);
    setTrackedOrder(found ?? null);
    setSearched(true);
    if (!found) {
      setErrorMsg('No matching demo order found for that order number and phone combination.');
    }
  };

  const fillSample = () => {
    setOrderNumber('DSH-2025-1042');
    setPhone('01711000042');
    setErrorMsg('');
  };

  const activeStepIdx = trackedOrder
    ? ORDER_TIMELINE_STEPS.indexOf(trackedOrder.status)
    : -1;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
      <div className="text-center max-w-xl mx-auto mb-10 space-y-2">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed">
          Demo Tracking
        </span>
        <h1 className="font-serif text-3xl lg:text-4xl text-primary">Track Your Order</h1>
        <p className="text-sm text-on-surface-variant">
          Enter your Deshi order number and Bangladesh mobile number to view the simulated courier timeline.
        </p>
      </div>

      <form
        onSubmit={handleTrack}
        className="bg-crisp-white border border-subtle-border rounded-lg p-6 sm:p-8 space-y-5 mb-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="track-num" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
              Order Number
            </label>
            <input
              id="track-num"
              type="text"
              value={orderNumber}
              onChange={(e) => setOrderNumber(e.target.value)}
              placeholder="DSH-2025-1042"
              className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
            />
          </div>
          <div>
            <label htmlFor="track-phone" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
              Mobile Number
            </label>
            <input
              id="track-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="017XXXXXXXX"
              className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container tabular-nums"
            />
          </div>
        </div>

        {errorMsg && <p className="text-xs text-error">{errorMsg}</p>}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button
            type="button"
            onClick={fillSample}
            className="text-xs text-secondary hover:text-primary underline underline-offset-4"
          >
            Try sample order (DSH-2025-1042 · 01711000042)
          </button>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-widest rounded transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            <span>Check Status</span>
          </button>
        </div>
      </form>

      {searched && trackedOrder && (
        <div className="bg-crisp-white border border-subtle-border rounded-lg p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-subtle-border">
            <div>
              <p className="text-xs text-outline">Order {trackedOrder.orderNumber}</p>
              <h2 className="font-serif text-2xl text-primary">
                Current Stage: {trackedOrder.status}
              </h2>
            </div>
            <div className="text-right text-xs text-on-surface-variant tabular-nums">
              <p>Total: <strong className="text-primary">{formatPrice(trackedOrder.totalBdt, currency)}</strong></p>
              <p>{trackedOrder.customer.district}, {trackedOrder.customer.division}</p>
            </div>
          </div>

          {/* 5-Stage Timeline */}
          <ol className="grid grid-cols-1 sm:grid-cols-5 gap-4">
            {ORDER_TIMELINE_STEPS.map((step, idx) => {
              const completed = idx <= activeStepIdx;
              const isCurrent = idx === activeStepIdx;
              return (
                <li
                  key={step}
                  className={`p-4 rounded border flex flex-col gap-2 ${
                    isCurrent
                      ? 'border-primary-container bg-surface-container-low'
                      : completed
                      ? 'border-primary-fixed bg-primary-fixed/30'
                      : 'border-subtle-border opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tabular-nums text-secondary">
                      0{idx + 1}
                    </span>
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        completed ? 'bg-primary-container text-on-primary' : 'bg-surface-container text-outline'
                      }`}
                    >
                      {completed ? <Check className="w-3.5 h-3.5" /> : <Package className="w-3.5 h-3.5" />}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-primary">{step}</p>
                </li>
              );
            })}
          </ol>

          <div className="pt-4 border-t border-subtle-border text-sm">
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary mb-2">
              Items in Parcel
            </p>
            <ul className="space-y-1.5 text-on-surface-variant">
              {trackedOrder.items.map((item, i) => (
                <li key={i} className="flex justify-between">
                  <span>{item.nameEn} ({item.variantLabel}) × {item.quantity}</span>
                  <span className="tabular-nums font-medium text-charcoal-text">
                    {formatPrice(item.unitPriceBdt * item.quantity, currency)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
