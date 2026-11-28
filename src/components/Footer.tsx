import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { translations } from '@/src/data/translations';
import { isValidOptionalEmail } from '@/src/lib/validation';
import { useAppStore } from '@/src/store/useAppStore';
import { useToastStore } from '@/src/store/useToastStore';

export function Footer() {
  const { language } = useAppStore();
  const showToast = useToastStore((s) => s.showToast);
  const [email, setEmail] = useState('');
  const t = translations[language];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !isValidOptionalEmail(email)) {
      showToast(
        language === 'bn' ? 'অনুগ্রহ করে একটি সঠিক ইমেইল লিখুন।' : 'Please enter a valid email address.',
        'error'
      );
      return;
    }
    showToast(
      language === 'bn'
        ? 'ধন্যবাদ! ডেমো নিউজলেটারে যুক্ত হয়েছেন।'
        : 'Thank you for joining Deshi notes (demo).'
    );
    setEmail('');
  };

  return (
    <footer className="w-full bg-surface-container-low border-t border-subtle-border pt-16 pb-10 mt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-subtle-border">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="font-serif text-2xl uppercase tracking-wider text-primary font-semibold inline-block">
              {t.brandName}
            </Link>
            <p className="text-sm text-on-surface-variant max-w-sm leading-relaxed">
              {t.tagline} Hand-spun, river-retted Bangladeshi jute designed for quieter, plastic-free homes and journeys.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-secondary pt-1">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Handcrafted with rural guilds in Bangladesh · Storefront Demo</span>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-primary">
              {language === 'bn' ? 'পণ্যসমূহ' : 'Collections'}
            </h3>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li><Link to="/shop?category=bags" className="hover:text-primary transition-colors">Jute Bags & Totes</Link></li>
              <li><Link to="/shop?category=home-decor" className="hover:text-primary transition-colors">Home Décor</Link></li>
              <li><Link to="/shop?category=storage" className="hover:text-primary transition-colors">Storage Baskets</Link></li>
              <li><Link to="/shop?category=accessories" className="hover:text-primary transition-colors">Fashion Accessories</Link></li>
              <li><Link to="/shop?category=gift-packaging" className="hover:text-primary transition-colors">Gift Packaging</Link></li>
              <li><Link to="/shop?category=lifestyle" className="hover:text-primary transition-colors">Lifestyle Essentials</Link></li>
            </ul>
          </div>

          {/* Customer Care & Info */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-primary">
              {language === 'bn' ? 'তথ্য ও সহায়তা' : 'Care & Transparency'}
            </h3>
            <ul className="space-y-2 text-sm text-on-surface-variant">
              <li><Link to="/track-order" className="hover:text-primary transition-colors">Track Your Order (Demo)</Link></li>
              <li><Link to="/shipping-returns" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/faq" className="hover:text-primary transition-colors">Frequently Asked Questions</Link></li>
              <li><Link to="/impact" className="hover:text-primary transition-colors">Sustainability & Impact</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link to="/admin-demo" className="hover:text-primary transition-colors">Catalog & Orders (Admin Demo)</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-primary">
              {t.home.newsletterHeading}
            </h3>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              {t.home.newsletterDesc}
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <div className="flex items-center border border-subtle-border rounded bg-crisp-white p-1 focus-within:border-primary-container">
                <label htmlFor="footer-newsletter" className="sr-only">Email address</label>
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-3 py-2 text-sm bg-transparent text-charcoal-text focus:outline-none placeholder:text-outline"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors shrink-0"
                >
                  {t.actions.subscribe}
                </button>
              </div>
              <span className="text-[11px] text-outline">Unsubscribe anytime. Demo form only.</span>
            </form>
          </div>
        </div>

        {/* Bottom Copyright & Payment Methods */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-outline">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <p className="text-on-surface-variant">© {new Date().getFullYear()} Deshi Storefront Prototype.</p>
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <span aria-hidden="true">·</span>
            <Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="uppercase tracking-wider mr-1">Demo Payments:</span>
            <span className="px-2 py-1 bg-crisp-white border border-subtle-border rounded font-semibold text-charcoal-text">COD</span>
            <span className="px-2 py-1 bg-crisp-white border border-subtle-border rounded font-semibold text-secondary">bKash</span>
            <span className="px-2 py-1 bg-crisp-white border border-subtle-border rounded font-semibold text-secondary">Nagad</span>
            <span className="px-2 py-1 bg-crisp-white border border-subtle-border rounded font-semibold text-charcoal-text">VISA / MC</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
