import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { IMG } from '@/src/data/products';
import { updateDocumentMeta } from '@/src/lib/seo';
import { storyService } from '@/src/services/storyService';
import { useAppStore } from '@/src/store/useAppStore';
import { ArtisanProfile } from '@/src/types';
import { OptimizedImage } from '@/src/components/OptimizedImage';

export function AboutPage() {
  const { language } = useAppStore();
  const [artisans, setArtisans] = useState<ArtisanProfile[]>([]);

  useEffect(() => {
    updateDocumentMeta({
      title: 'Our Story & Artisans',
      description:
        'Learn how Deshi partners with Bangladeshi jute farmers and rural weaving guilds to replace plastic with honest craft.',
    });
    storyService.listArtisans().then(setArtisans);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16 space-y-16">
      {/* Editorial Intro */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
            {language === 'bn' ? 'দেশির গল্প' : 'Naturally Deshi'}
          </p>
          <h1 className="font-serif text-4xl lg:text-5xl text-primary leading-tight">
            Born from Bangladesh’s Rivers, Looms, and Everyday Pride.
          </h1>
          <p className="text-base text-on-surface-variant leading-relaxed">
            For generations, Bangladesh’s golden fibre—jute—has been woven into rural memory. When synthetic plastic bags and disposable homeware took over city streets, traditional pit-loom weavers and smallholder farmers saw steady demand fade.
          </p>
          <p className="text-base text-on-surface-variant leading-relaxed">
            Deshi started with a straightforward question: what if everyday carry bags, storage baskets, and floor rugs felt modern enough for a Dhaka apartment while staying completely true to the hands that spun them?
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors"
            >
              <span>Explore Our Pieces</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-lg overflow-hidden border border-subtle-border aspect-[4/3]">
            <OptimizedImage
              src={IMG.artisan}
              alt="Bangladeshi master weaver operating a traditional wooden handloom"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* How Deshi Works */}
      <section className="bg-surface-container-low border border-subtle-border rounded-lg p-8 sm:p-12">
        <h2 className="font-serif text-3xl text-primary mb-8">From Monsoon Silt to Your Home</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              step: '01',
              title: 'Monsoon Harvest & Retting',
              body: 'Farmers harvest stalks along the Padma and Brahmaputra basins and ret them naturally in river water without harsh chemical softeners.',
            },
            {
              step: '02',
              title: 'Sun Curing & Spinning',
              body: 'Golden strands dry on bamboo racks in open sunlight before being spun into consistent 2-ply and 8-strand cords.',
            },
            {
              step: '03',
              title: 'Guild Weaving & Coiling',
              body: 'Small-batch clusters in Faridpur, Jamalpur, Rangpur, and Tangail weave canvas and spiral baskets at fair piece rates.',
            },
            {
              step: '04',
              title: 'Honest Finishing',
              body: 'Finished with vegetable-tanned leather, brass rivets, or natural beeswax—never plastic lamination.',
            },
          ].map((item) => (
            <div key={item.step} className="bg-crisp-white border border-subtle-border rounded p-6 space-y-2">
              <span className="font-serif text-2xl text-secondary/60">{item.step}</span>
              <h3 className="font-semibold text-primary text-base">{item.title}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6 Artisan Profiles */}
      <section>
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
            Artisan Directory (Sample Profiles)
          </p>
          <h2 className="font-serif text-3xl text-primary mb-3">
            The Makers Behind Deshi
          </h2>
          <p className="text-sm text-on-surface-variant">
            Illustrative artisan profiles representing the weaving clusters and finishing workshops across six Bangladeshi districts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {artisans.map((artisan) => (
            <article
              key={artisan.id}
              className="bg-crisp-white border border-subtle-border rounded-lg overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-surface-container overflow-hidden">
                <OptimizedImage
                  src={artisan.image}
                  alt={`${artisan.name} — ${artisan.district}`}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                    {artisan.district} · {artisan.yearsExperience} yrs craft
                  </p>
                  <h3 className="font-serif text-xl text-primary">
                    {language === 'bn' ? artisan.nameBn : artisan.name}
                  </h3>
                  <p className="text-xs font-medium text-outline">{artisan.role}</p>
                  <p className="text-sm text-on-surface-variant leading-relaxed pt-1">
                    {artisan.story}
                  </p>
                </div>
                <p className="text-xs italic text-primary pt-3 border-t border-subtle-border">
                  “{artisan.quote}”
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
