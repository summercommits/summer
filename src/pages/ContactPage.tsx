import { useEffect, useState } from 'react';
import { MessageCircle, Mail, MapPin } from 'lucide-react';
import { updateDocumentMeta } from '@/src/lib/seo';
import { isValidBdPhone, isValidOptionalEmail } from '@/src/lib/validation';
import { useToastStore } from '@/src/store/useToastStore';

export function ContactPage() {
  const showToast = useToastStore((s) => s.showToast);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    updateDocumentMeta({
      title: 'Contact Us',
      description: 'Reach Deshi in Dhaka for custom orders, corporate jute gifting, or product questions.',
    });
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (name.trim().length < 2) errs.name = 'Please enter your name.';
    if (phone.trim() && !isValidBdPhone(phone)) errs.phone = 'Enter a valid BD phone number (01XXXXXXXXX).';
    if (!email.trim() || !isValidOptionalEmail(email)) errs.email = 'Please enter a valid email.';
    if (message.trim().length < 8) errs.message = 'Please write a short note (at least 8 characters).';

    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSent(true);
    showToast('Message recorded (demo contact form).');
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
            Get in Touch
          </p>
          <h1 className="font-serif text-4xl text-primary leading-tight">
            We’d Love to Hear From You
          </h1>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Questions about sizing, custom wedding or corporate jute gift pouches, or bulk orders? Send us a note—our team in Dhaka replies within one business day.
          </p>

          <div className="space-y-4 pt-2 text-sm text-charcoal-text">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-semibold text-primary">Deshi Studio (Sample Address)</p>
                <p className="text-on-surface-variant">House 24, Road 9/A, Dhanmondi, Dhaka 1209</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-secondary shrink-0 mt-1" aria-hidden="true" />
              <div>
                <p className="font-semibold text-primary">Email</p>
                <p className="text-on-surface-variant">hello@deshi-jute-demo.example</p>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-3">
            <a
              href="https://wa.me/8801700000000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat on WhatsApp (Demo Link)</span>
            </a>

            <div className="flex items-center gap-4 pt-2 text-xs font-semibold uppercase tracking-wider text-secondary">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary underline underline-offset-4"
              >
                Facebook
              </a>
              <span aria-hidden="true">·</span>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary underline underline-offset-4"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="bg-crisp-white border border-subtle-border rounded-lg p-6 sm:p-8 space-y-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-primary">Send a Message</h2>
              <span className="text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed">
                Demo Form
              </span>
            </div>

            {sent && (
              <div className="p-4 rounded bg-primary-fixed text-on-primary-fixed text-sm">
                Thank you! Your inquiry was captured in this demo preview.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Name *
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
                />
                {errors.name && <p className="text-xs text-error mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="c-phone" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                  Phone (Optional)
                </label>
                <input
                  id="c-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
                />
                {errors.phone && <p className="text-xs text-error mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="c-email" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                Email *
              </label>
              <input
                id="c-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
              />
              {errors.email && <p className="text-xs text-error mt-1">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="c-msg" className="block text-xs font-semibold uppercase tracking-wider mb-1.5">
                Message *
              </label>
              <textarea
                id="c-msg"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your order, custom gifting quantity, or question..."
                className="w-full px-3.5 py-2.5 bg-surface border border-subtle-border rounded text-sm focus:outline-none focus:border-primary-container"
              />
              {errors.message && <p className="text-xs text-error mt-1">{errors.message}</p>}
            </div>

            <button
              type="submit"
              className="px-7 py-3.5 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-widest rounded transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
