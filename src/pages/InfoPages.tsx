import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { updateDocumentMeta } from '@/src/lib/seo';

const FAQ_ITEMS = [
  {
    q: 'How do I clean my Deshi jute bag or rug?',
    a: 'Shake out dry dust and spot clean gently with a soft, damp cloth. Avoid machine-washing or soaking natural jute in standing water, and always air dry in shade.',
  },
  {
    q: 'Are Deshi jute bags lined with plastic inside?',
    a: 'No. We avoid polypropylene (PP) and PVC laminations. Depending on the product, our bags use tight double-ply canvas, unbleached cotton lining, or natural beeswax finishes.',
  },
  {
    q: 'How long does delivery take inside and outside Dhaka?',
    a: 'Inside Dhaka city typically takes 2–3 business days (৳70). Nationwide delivery outside Dhaka takes 3–5 business days (৳130). Orders above ৳3,000 qualify for complimentary delivery.',
  },
  {
    q: 'Are payments and order tracking live on this site?',
    a: 'This is a front-end prototype for Deshi. Checkout, bKash/Nagad/Card buttons, and order tracking are simulated locally in your browser as a demo.',
  },
  {
    q: 'Can we order custom drawstring pouches for weddings or events?',
    a: 'Yes! Visit our Contact page to send an inquiry for batch orders of drawstring pouches or gift wraps.',
  },
];

export function FaqPage() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  useEffect(() => {
    updateDocumentMeta({
      title: 'Frequently Asked Questions',
      description: 'Care instructions, Bangladesh delivery estimates, and material notes for Deshi jute products.',
    });
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-8">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-widest text-secondary">Help & Care</p>
        <h1 className="font-serif text-4xl text-primary">Frequently Asked Questions</h1>
      </header>

      <div className="divide-y divide-subtle-border border-t border-b border-subtle-border">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.q} className="py-4">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full flex items-center justify-between gap-4 text-left py-2 text-base font-medium text-primary"
              >
                <span>{item.q}</span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <p className="text-sm text-on-surface-variant leading-relaxed pt-2 pb-1">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ShippingReturnsPage() {
  useEffect(() => {
    updateDocumentMeta({
      title: 'Shipping & Returns',
      description: 'Bangladesh courier timelines, delivery fees, and return guidelines for Deshi.',
    });
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-6">
      <h1 className="font-serif text-4xl text-primary">Shipping & Returns (Sample Policy)</h1>
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          <strong>Inside Dhaka:</strong> Flat ৳70 delivery fee, estimated 2–3 business days via local courier.
        </p>
        <p>
          <strong>Outside Dhaka (Nationwide):</strong> Flat ৳130 delivery fee, estimated 3–5 business days across all 64 districts.
        </p>
        <p>
          <strong>Complimentary Delivery:</strong> Orders totaling ৳3,000 or more after discounts ship free across Bangladesh.
        </p>
        <p>
          <strong>Returns & Exchanges:</strong> Unused items in original condition may be exchanged or returned within 7 days of delivery if stitching or sizing does not match your order.
        </p>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  useEffect(() => {
    updateDocumentMeta({
      title: 'Privacy Policy',
      description: 'How the Deshi prototype handles browser storage and sample customer details.',
    });
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-6">
      <h1 className="font-serif text-4xl text-primary">Privacy Policy (Prototype Notice)</h1>
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          This application is a front-end storefront prototype. Your cart, wishlist, language preference, and demo checkout orders are stored locally in your own browser’s <code>localStorage</code>.
        </p>
        <p>
          No personal information, payment card details, or mobile wallet credentials are transmitted to a live payment gateway or external backend server.
        </p>
      </div>
    </div>
  );
}

export function TermsPage() {
  useEffect(() => {
    updateDocumentMeta({
      title: 'Terms of Service',
      description: 'Prototype usage terms for the Deshi jute storefront.',
    });
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 lg:py-16 space-y-6">
      <h1 className="font-serif text-4xl text-primary">Terms of Service (Prototype Notice)</h1>
      <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
        <p>
          All product descriptions, BDT/USD conversions, sample impact figures, and order confirmations presented in this storefront are demonstration content only.
        </p>
        <p>
          Because natural jute is hand-spun and river-retted, slight variations in golden tone and weave texture are normal characteristics of handcrafted fibre.
        </p>
      </div>
    </div>
  );
}
