import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Sprout } from 'lucide-react';
import { updateDocumentMeta } from '@/src/lib/seo';

export function NotFoundPage() {
  useEffect(() => {
    updateDocumentMeta({
      title: 'Page Not Found',
      description: 'The requested Deshi page could not be found.',
    });
  }, []);

  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
      <div className="w-14 h-14 rounded-full bg-jute-subtle text-secondary flex items-center justify-center mx-auto">
        <Sprout className="w-7 h-7" aria-hidden="true" />
      </div>
      <p className="text-xs font-semibold uppercase tracking-widest text-secondary">404</p>
      <h1 className="font-serif text-4xl text-primary">This Path Has Unraveled</h1>
      <p className="text-sm text-on-surface-variant leading-relaxed">
        The page you were looking for could not be found. Let’s bring you back to our handcrafted jute collection.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Link
          to="/"
          className="px-6 py-3 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors"
        >
          Back Home
        </Link>
        <Link
          to="/shop"
          className="px-6 py-3 border border-secondary text-primary hover:bg-jute-subtle text-xs font-semibold uppercase tracking-wider rounded transition-colors"
        >
          Browse Shop
        </Link>
      </div>
    </div>
  );
}
