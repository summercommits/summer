import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Recycle, Handshake, ShieldCheck } from 'lucide-react';
import { updateDocumentMeta } from '@/src/lib/seo';

export function ImpactPage() {
  useEffect(() => {
    updateDocumentMeta({
      title: 'Sustainability & Community Impact',
      description:
        'How Deshi supports Bangladeshi jute growers, reduces single-use plastic, and avoids synthetic lamination.',
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16 space-y-14">
      <header className="max-w-3xl space-y-4">
        <span className="inline-block text-[11px] font-semibold uppercase tracking-widest px-2.5 py-0.5 rounded bg-tertiary-fixed text-on-tertiary-fixed">
          Sample Impact Dashboard
        </span>
        <h1 className="font-serif text-4xl lg:text-5xl text-primary leading-tight">
          Quiet Progress Over Big Promises
        </h1>
        <p className="text-base text-on-surface-variant leading-relaxed">
          We keep our impact reporting honest: the figures below are illustrative prototype benchmarks showing what Deshi tracks with our partner growers and artisan guilds—never invented certifications or inflated claims.
        </p>
      </header>

      {/* Sample Metric Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 tabular-nums">
        {[
          {
            icon: Recycle,
            value: '18,500',
            label: 'Single-Use Polybags Replaced',
            note: 'Sample prototype estimate',
          },
          {
            icon: Handshake,
            value: '120+',
            label: 'Rural Artisans Supported',
            note: 'Sample across 6 clusters',
          },
          {
            icon: Leaf,
            value: '45',
            label: 'Partner Grower Families',
            note: 'Sample seasonal sourcing',
          },
          {
            icon: ShieldCheck,
            value: '0%',
            label: 'PP / PVC Plastic Lamination',
            note: 'Beeswax & cotton liners only',
          },
        ].map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.label}
              className="bg-crisp-white border border-subtle-border rounded-lg p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded bg-primary-fixed text-primary flex items-center justify-center">
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="font-serif text-3xl text-primary">{metric.value}</p>
              <div>
                <p className="text-sm font-semibold text-charcoal-text">{metric.label}</p>
                <p className="text-xs text-outline mt-0.5">{metric.note}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Commitments */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-surface-container-low border border-subtle-border rounded-lg p-8 space-y-4">
          <h2 className="font-serif text-2xl text-primary">No Hidden Plastic Backing</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Many commercial “jute” bags coat the inside with polypropylene (PP) plastic film to make them stiff. That makes the bag impossible to compost. Deshi uses double-ply canvas weaving, unbleached cotton linings, or natural beeswax seals instead.
          </p>
        </div>

        <div className="bg-surface-container-low border border-subtle-border rounded-lg p-8 space-y-4">
          <h2 className="font-serif text-2xl text-primary">Transparent Grower & Weaver Pay</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Raw jute is bought directly during the post-monsoon harvest window so farmers are protected from sudden broker markdowns, and weaving clusters receive upfront material advances before starting each batch.
          </p>
        </div>

        <div className="bg-surface-container-low border border-subtle-border rounded-lg p-8 space-y-4">
          <h2 className="font-serif text-2xl text-primary">Low-Dye & Undyed Palette</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Over 80% of our catalog celebrates jute’s natural honeyed wheat tone without harsh chemical bleaching. When color accents are added, we lean on small-batch vat or vegetable-tanned trims.
          </p>
        </div>

        <div className="bg-surface-container-low border border-subtle-border rounded-lg p-8 space-y-4">
          <h2 className="font-serif text-2xl text-primary">Repair & End-of-Life Care</h2>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            Stitched cotton seams and brass rivets mean handles can be repaired locally by any neighborhood cobbler or tailor. Once a natural jute mat wears out after years of service, it breaks down cleanly in compost.
          </p>
        </div>
      </section>

      <div className="text-center pt-4">
        <Link
          to="/shop"
          className="inline-flex items-center px-7 py-3.5 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-widest rounded transition-colors"
        >
          Shop Plastic-Free Jute
        </Link>
      </div>
    </div>
  );
}
