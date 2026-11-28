import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Info, ShieldAlert } from 'lucide-react';
import { BANGLADESH_LOCATIONS } from '@/src/data/locations';
import { translations } from '@/src/data/translations';
import { formatPrice } from '@/src/lib/currency';
import { updateDocumentMeta } from '@/src/lib/seo';
import { isValidBdPhone, isValidOptionalEmail } from '@/src/lib/validation';
import { orderService } from '@/src/services/orderService';
import { productService } from '@/src/services/productService';
import { useAppStore } from '@/src/store/useAppStore';
import { useCartStore } from '@/src/store/useCartStore';
import { useToastStore } from '@/src/store/useToastStore';
import { OrderItemSnapshot, PaymentMethod } from '@/src/types';
import { EmptyState } from '@/src/components/EmptyState';

export function CheckoutPage() {
  const { language, currency } = useAppStore();
  const {
    items,
    couponCode,
    discountBdt,
    deliveryZone,
    setDeliveryZone,
    getSubtotalBdt,
    clearCart,
  } = useCartStore();
  const showToast = useToastStore((s) => s.showToast);
  const navigate = useNavigate();

  const t = translations[language];

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [division, setDivision] = useState('Dhaka');
  const [district, setDistrict] = useState('Dhaka');
  const [upazila, setUpazila] = useState('Dhanmondi');
  const [streetAddress, setStreetAddress] = useState('');
  const [deliveryNote, setDeliveryNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    updateDocumentMeta({
      title: 'Guest Checkout (Demo)',
      description: 'Complete your Deshi jute order with Bangladesh delivery zones and demo payment options.',
    });
  }, []);

  const currentDivObj =
    BANGLADESH_LOCATIONS.find((d) => d.name === division) ?? BANGLADESH_LOCATIONS[0];
  const currentDistObj =
    currentDivObj.districts.find((dist) => dist.name === district) ?? currentDivObj.districts[0];

  const handleDivisionChange = (newDiv: string) => {
    setDivision(newDiv);
    const divObj = BANGLADESH_LOCATIONS.find((d) => d.name === newDiv) ?? BANGLADESH_LOCATIONS[0];
    const firstDist = divObj.districts[0];
    setDistrict(firstDist.name);
    setUpazila(firstDist.upazilas[0] || '');
    setDeliveryZone(firstDist.name === 'Dhaka' ? 'inside-dhaka' : 'outside-dhaka');
  };

  const handleDistrictChange = (newDist: string) => {
    setDistrict(newDist);
    const distObj =
      currentDivObj.districts.find((d) => d.name === newDist) ?? currentDivObj.districts[0];
    setUpazila(distObj.upazilas[0] || '');
    setDeliveryZone(newDist === 'Dhaka' ? 'inside-dhaka' : 'outside-dhaka');
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <EmptyState
          title={t.cart.emptyTitle}
          description="Add a jute bag or home piece before heading to checkout."
          actionLabel={t.actions.exploreCollection}
          onAction={() => navigate('/shop')}
        />
      </div>
    );
  }

  const subtotalBdt = getSubtotalBdt();
  const activeDiscount = Math.min(subtotalBdt, discountBdt);
  const netSubtotal = Math.max(0, subtotalBdt - activeDiscount);
  const deliveryFeeBdt = orderService.calculateDeliveryFee(netSubtotal, deliveryZone);
  const totalBdt = netSubtotal + deliveryFeeBdt;

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!isValidBdPhone(phone)) {
      nextErrors.phone = 'Enter a valid Bangladesh mobile number (e.g. 017XXXXXXXX).';
    }
    if (!isValidOptionalEmail(email)) {
      nextErrors.email = 'Please enter a valid email address or leave blank.';
    }
    if (streetAddress.trim().length < 6) {
      nextErrors.streetAddress = 'Please enter your house, road, or area address.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast('Please fix the highlighted checkout fields.', 'error');
      return;
    }

    setSubmitting(true);
    const orderItems: OrderItemSnapshot[] = [];
    for (const item of items) {
      const prod = productService.getProductByIdSync(item.productId);
      if (!prod) continue;
      const variant = prod.variants.find((v) => v.id === item.variantId) ?? prod.variants[0];
      orderItems.push({
        productId: prod.id,
        slug: prod.slug,
        nameEn: prod.name.en,
        nameBn: prod.name.bn,
        variantLabel: variant ? `${variant.size} · ${variant.color}` : 'Standard',
        unitPriceBdt: variant ? variant.priceBdt : prod.priceBdt,
        quantity: item.quantity,
        image: prod.images[0],
      });
    }

    const order = await orderService.createOrder({
      customer: {
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        division,
        district,
        upazila,
        streetAddress: streetAddress.trim(),
        deliveryNote: deliveryNote.trim() || undefined,
      },
      deliveryZone,
      paymentMethod,
      items: orderItems,
      subtotalBdt,
      discountBdt: activeDiscount,
      couponCode: couponCode || undefined,
    });

    clearCart();
    setSubmitting(false);
    showToast(`Demo order ${order.orderNumber} placed!`);
    navigate(`/order-confirmation/${order.orderNumber}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 lg:py-14">
      <div className="mb-8">
        <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary mb-2">
          <Info className="w-4 h-4" aria-hidden="true" />
          <span>{t.checkout.demoNotice}</span>
        </div>
        <h1 className="font-serif text-3xl lg:text-4xl text-primary">{t.checkout.title}</h1>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Form Fields */}
        <div className="lg:col-span-7 space-y-8">
          {/* Contact & Address */}
          <section className="bg-crisp-white border border-subtle-border rounded-lg p-6 sm:p-8 space-y-5">
            <h2 className="font-serif text-2xl text-primary">{t.checkout.contactTitle}</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="co-name" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
                  Full Name *
                </label>
                <input
                  id="co-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Nusrat Jahan"
                  className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
                />
                {errors.name && <p className="text-xs text-error mt-1">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="co-phone" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
                  BD Mobile Number *
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container tabular-nums"
                />
                {errors.phone && <p className="text-xs text-error mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="co-email" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
                Email Address (Optional)
              </label>
              <input
                id="co-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
              />
              {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label htmlFor="co-division" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
                  Division *
                </label>
                <select
                  id="co-division"
                  value={division}
                  onChange={(e) => handleDivisionChange(e.target.value)}
                  className="w-full px-3 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
                >
                  {BANGLADESH_LOCATIONS.map((d) => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="co-district" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
                  District *
                </label>
                <select
                  id="co-district"
                  value={district}
                  onChange={(e) => handleDistrictChange(e.target.value)}
                  className="w-full px-3 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
                >
                  {currentDivObj.districts.map((d) => (
                    <option key={d.name} value={d.name}>{d.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="co-upazila" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
                  Upazila / Thana *
                </label>
                <select
                  id="co-upazila"
                  value={upazila}
                  onChange={(e) => setUpazila(e.target.value)}
                  className="w-full px-3 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
                >
                  {currentDistObj.upazilas.map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="co-address" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
                House / Road / Area Address *
              </label>
              <input
                id="co-address"
                type="text"
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                placeholder="e.g. House 14, Road 5, Dhanmondi"
                className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
              />
              {errors.streetAddress && <p className="text-xs text-error mt-1">{errors.streetAddress}</p>}
            </div>

            <div>
              <label htmlFor="co-note" className="block text-xs font-semibold uppercase tracking-wider text-charcoal-text mb-1.5">
                Delivery Note (Optional)
              </label>
              <textarea
                id="co-note"
                rows={2}
                value={deliveryNote}
                onChange={(e) => setDeliveryNote(e.target.value)}
                placeholder="Landmark, preferred delivery hours, or gift note..."
                className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
              />
            </div>
          </section>

          {/* Delivery Zone */}
          <section className="bg-crisp-white border border-subtle-border rounded-lg p-6 sm:p-8 space-y-4">
            <h2 className="font-serif text-2xl text-primary">{t.checkout.zoneTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label
                className={`flex items-start gap-3 p-4 rounded border cursor-pointer transition-colors ${
                  deliveryZone === 'inside-dhaka'
                    ? 'border-primary-container bg-surface-container-low'
                    : 'border-subtle-border'
                }`}
              >
                <input
                  type="radio"
                  name="deliveryZone"
                  checked={deliveryZone === 'inside-dhaka'}
                  onChange={() => setDeliveryZone('inside-dhaka')}
                  className="mt-1 accent-primary-container"
                />
                <div>
                  <p className="text-sm font-semibold text-primary">Inside Dhaka (৳70)</p>
                  <p className="text-xs text-on-surface-variant">{t.checkout.insideDhaka}</p>
                </div>
              </label>

              <label
                className={`flex items-start gap-3 p-4 rounded border cursor-pointer transition-colors ${
                  deliveryZone === 'outside-dhaka'
                    ? 'border-primary-container bg-surface-container-low'
                    : 'border-subtle-border'
                }`}
              >
                <input
                  type="radio"
                  name="deliveryZone"
                  checked={deliveryZone === 'outside-dhaka'}
                  onChange={() => setDeliveryZone('outside-dhaka')}
                  className="mt-1 accent-primary-container"
                />
                <div>
                  <p className="text-sm font-semibold text-primary">Outside Dhaka (৳130)</p>
                  <p className="text-xs text-on-surface-variant">{t.checkout.outsideDhaka}</p>
                </div>
              </label>
            </div>
          </section>

          {/* Demo Payment Options */}
          <section className="bg-crisp-white border border-subtle-border rounded-lg p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-serif text-2xl text-primary">{t.checkout.paymentTitle}</h2>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed">
                Demo Only
              </span>
            </div>

            <p className="text-xs text-on-surface-variant flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" />
              <span>Non-functional payment UI for prototype demonstration. No gateway or real charge occurs.</span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(
                [
                  { id: 'cod', title: 'Cash on Delivery', sub: 'Pay upon courier handover (Demo)' },
                  { id: 'bkash', title: 'bKash', sub: 'Mobile wallet UI preview (Demo)' },
                  { id: 'nagad', title: 'Nagad', sub: 'Mobile wallet UI preview (Demo)' },
                  { id: 'card', title: 'Debit / Credit Card', sub: 'Visa / Mastercard UI (Demo)' },
                ] as const
              ).map((opt) => (
                <label
                  key={opt.id}
                  className={`flex items-start gap-3 p-4 rounded border cursor-pointer transition-colors ${
                    paymentMethod === opt.id
                      ? 'border-primary-container bg-surface-container-low'
                      : 'border-subtle-border'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === opt.id}
                    onChange={() => setPaymentMethod(opt.id)}
                    className="mt-1 accent-primary-container"
                  />
                  <div>
                    <p className="text-sm font-semibold text-primary">{opt.title}</p>
                    <p className="text-xs text-on-surface-variant">{opt.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="bg-surface-container-low border border-subtle-border rounded-lg p-6 sm:p-8 space-y-5 sticky top-28">
            <h2 className="font-serif text-2xl text-primary">Order Summary</h2>

            <ul className="divide-y divide-subtle-border max-h-72 overflow-y-auto pr-1">
              {items.map((item) => {
                const prod = productService.getProductByIdSync(item.productId);
                if (!prod) return null;
                const variant = prod.variants.find((v) => v.id === item.variantId) ?? prod.variants[0];
                const unitPrice = variant ? variant.priceBdt : prod.priceBdt;

                return (
                  <li key={`${item.productId}-${item.variantId}`} className="py-3 flex justify-between gap-3 text-sm">
                    <div className="min-w-0">
                      <p className="font-medium text-charcoal-text truncate">
                        {prod.name[language]} × {item.quantity}
                      </p>
                      <p className="text-xs text-outline">{variant?.size} · {variant?.color}</p>
                    </div>
                    <span className="font-semibold text-primary tabular-nums shrink-0">
                      {formatPrice(unitPrice * item.quantity, currency)}
                    </span>
                  </li>
                );
              })}
            </ul>

            <dl className="space-y-2.5 pt-4 border-t border-subtle-border text-sm tabular-nums">
              <div className="flex justify-between">
                <dt className="text-on-surface-variant">{t.cart.subtotal}</dt>
                <dd>{formatPrice(subtotalBdt, currency)}</dd>
              </div>
              {activeDiscount > 0 && (
                <div className="flex justify-between text-primary">
                  <dt>Discount ({couponCode})</dt>
                  <dd>-{formatPrice(activeDiscount, currency)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-on-surface-variant">Delivery Fee</dt>
                <dd>{deliveryFeeBdt === 0 ? 'Free' : formatPrice(deliveryFeeBdt, currency)}</dd>
              </div>
              <div className="flex justify-between pt-3 border-t border-subtle-border text-lg font-semibold text-primary">
                <dt>{t.cart.total}</dt>
                <dd>{formatPrice(totalBdt, currency)}</dd>
              </div>
            </dl>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 px-6 bg-primary-container text-on-primary hover:bg-deep-forest-hover disabled:opacity-60 text-xs font-semibold uppercase tracking-widest rounded transition-colors"
            >
              {submitting ? 'Creating Demo Order...' : t.actions.confirmOrder}
            </button>

            <Link
              to="/cart"
              className="block text-center text-xs text-outline hover:text-primary underline underline-offset-4"
            >
              Return to Shopping Bag
            </Link>
          </div>
        </aside>
      </form>
    </div>
  );
}
