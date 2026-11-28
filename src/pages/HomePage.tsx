import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sprout, Users, Layers, ShieldCheck, Quote } from 'lucide-react';
import { CATEGORY_META, IMG } from '@/src/data/products';
import { translations } from '@/src/data/translations';
import { updateDocumentMeta } from '@/src/lib/seo';
import { isValidOptionalEmail } from '@/src/lib/validation';
import { productService } from '@/src/services/productService';
import { storyService } from '@/src/services/storyService';
import { useAppStore } from '@/src/store/useAppStore';
import { useToastStore } from '@/src/store/useToastStore';
import { JournalStory, Product, ProductCategory, ProductReview } from '@/src/types';
import { OptimizedImage } from '@/src/components/OptimizedImage';
import { ProductCard } from '@/src/components/ProductCard';
import { ProductCardSkeleton } from '@/src/components/ProductCardSkeleton';

export function HomePage() {
  const { language } = useAppStore();
  const showToast = useToastStore((s) => s.showToast);
  const t = translations[language];

  const [products, setProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [stories, setStories] = useState<JournalStory[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | ProductCategory>('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');

  useEffect(() => {
    updateDocumentMeta({
      title: 'Deshi — Naturally Deshi. Naturally Sustainable.',
      description:
        'Explore handcrafted Bangladeshi jute bags, storage baskets, rugs, and eco-friendly lifestyle essentials made with rural artisans.',
    });

    Promise.all([
      productService.listProducts(),
      productService.getAllSampleReviews(),
      storyService.listStories(),
    ]).then(([allProds, sampleRevs, allStories]) => {
      setProducts(allProds);
      setReviews(sampleRevs.slice(0, 3));
      setStories(allStories);
      setLoading(false);
    });
  }, []);

  const featuredList = products
    .filter((p) => (activeTab === 'all' ? p.featured : p.category === activeTab))
    .slice(0, 6);

  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !isValidOptionalEmail(newsletterEmail)) {
      showToast(
        language === 'bn' ? 'সঠিক ইমেইল ঠিকানা লিখুন।' : 'Please enter a valid email address.',
        'error'
      );
      return;
    }
    showToast(
      language === 'bn'
        ? 'ধন্যবাদ! আপনি ডেমো নিউজলেটারে যুক্ত হয়েছেন।'
        : 'Subscribed! Welcome to Deshi notes (demo).'
    );
    setNewsletterEmail('');
  };

  return (
    <div className="w-full bg-surface">
      {/* 1. HERO SECTION */}
      <section className="relative w-full min-h-[78vh] lg:min-h-[84vh] flex items-end overflow-hidden bg-primary">
        <div className="absolute inset-0">
          <OptimizedImage
            src={IMG.hero}
            alt="Sunlit Bangladeshi living space styled with handwoven golden jute planters, braided floor rug, and nesting baskets"
            priority
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent" />
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16">
          <div className="max-w-xl bg-surface/95 backdrop-blur-md p-7 sm:p-10 rounded-lg border border-subtle-border shadow-xl space-y-5">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-secondary">
              {t.home.heroEyebrow}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[54px] text-primary leading-[1.12] tracking-tight">
              {t.home.heroTitle} <br />
              <span className="italic font-normal">{t.home.heroTitleItalic}</span>
            </h1>
            <p className="text-base text-on-surface-variant leading-relaxed">
              {t.home.heroDesc}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-widest rounded transition-colors"
              >
                <span>{t.actions.exploreCollection}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center px-6 py-3.5 bg-surface border border-secondary text-charcoal-text hover:bg-jute-subtle text-xs font-semibold uppercase tracking-widest rounded transition-colors"
              >
                {t.actions.ourStory}
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-outline">
              <span>Biodegradable Natural Jute</span>
              <span aria-hidden="true">·</span>
              <span>Small-Batch Craft Guilds</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY BENTO STRIP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 lg:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
              {t.home.categoryEyebrow}
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-primary">
              {t.home.categoryHeading}
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary hover:text-secondary underline underline-offset-4"
          >
            <span>Browse all 24 pieces</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Large Feature 1 */}
          <Link
            to="/shop?category=bags"
            className="md:col-span-7 group relative h-72 sm:h-88 rounded-lg overflow-hidden border border-subtle-border flex flex-col justify-end p-6 sm:p-8"
          >
            <OptimizedImage
              src={CATEGORY_META.bags.image}
              alt={CATEGORY_META.bags.en}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent" />
            <div className="relative z-10 text-on-primary">
              <span className="text-[11px] uppercase tracking-widest text-tertiary-fixed block mb-1">
                01 · Everyday Carry
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal mb-1">
                {language === 'bn' ? CATEGORY_META.bags.bn : CATEGORY_META.bags.en}
              </h3>
              <p className="text-sm text-on-primary/90 max-w-md">{CATEGORY_META.bags.subtitleEn}</p>
            </div>
          </Link>

          {/* Large Feature 2 */}
          <Link
            to="/shop?category=home-decor"
            className="md:col-span-5 group relative h-72 sm:h-88 rounded-lg overflow-hidden border border-subtle-border flex flex-col justify-end p-6 sm:p-8"
          >
            <OptimizedImage
              src={CATEGORY_META['home-decor'].image}
              alt={CATEGORY_META['home-decor'].en}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/25 to-transparent" />
            <div className="relative z-10 text-on-primary">
              <span className="text-[11px] uppercase tracking-widest text-tertiary-fixed block mb-1">
                02 · Warm Interiors
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal mb-1">
                {language === 'bn' ? CATEGORY_META['home-decor'].bn : CATEGORY_META['home-decor'].en}
              </h3>
              <p className="text-sm text-on-primary/90">{CATEGORY_META['home-decor'].subtitleEn}</p>
            </div>
          </Link>

          {/* 4 Compact Category Cards */}
          {(
            ['storage', 'accessories', 'gift-packaging', 'lifestyle'] as ProductCategory[]
          ).map((catKey, idx) => (
            <Link
              key={catKey}
              to={`/shop?category=${catKey}`}
              className="md:col-span-3 group relative h-56 rounded-lg overflow-hidden border border-subtle-border flex flex-col justify-end p-5"
            >
              <OptimizedImage
                src={CATEGORY_META[catKey].image}
                alt={CATEGORY_META[catKey].en}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/85 via-primary/35 to-transparent" />
              <div className="relative z-10 text-on-primary">
                <span className="text-[10px] uppercase tracking-widest text-tertiary-fixed block mb-0.5">
                  0{idx + 3}
                </span>
                <h3 className="font-serif text-xl font-normal">
                  {language === 'bn' ? CATEGORY_META[catKey].bn : CATEGORY_META[catKey].en}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. FEATURED COLLECTION */}
      <section className="w-full bg-surface-container-low py-16 lg:py-20 border-y border-subtle-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
                {t.home.featuredEyebrow}
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl text-primary">
                {t.home.featuredHeading}
              </h2>
              <p className="text-sm text-on-surface-variant mt-2 max-w-xl">
                {t.home.featuredSub}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter featured pieces">
              {(
                [
                  { id: 'all', label: language === 'bn' ? 'সবগুলো' : 'All Featured' },
                  { id: 'bags', label: language === 'bn' ? 'ব্যাগ' : 'Bags' },
                  { id: 'home-decor', label: language === 'bn' ? 'হোম ডেকোর' : 'Home Décor' },
                  { id: 'storage', label: language === 'bn' ? 'স্টোরেজ' : 'Storage' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface border border-subtle-border text-charcoal-text hover:bg-jute-subtle'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {loading
              ? Array.from({ length: 6 }).map((_, i) => <ProductCardSkeleton key={i} />)
              : featuredList.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-surface border border-secondary text-primary hover:bg-jute-subtle text-xs font-semibold uppercase tracking-widest rounded transition-colors"
            >
              <span>View Full Catalog (24 Pieces)</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. BRAND / ARTISAN STORY SPLIT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-7">
            <div className="relative rounded-lg overflow-hidden border border-subtle-border aspect-[4/3]">
              <OptimizedImage
                src={IMG.artisan}
                alt="Bangladeshi master weaver working at a wooden handloom with golden jute threads in Faridpur"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-xs bg-surface/95 backdrop-blur-sm p-4 rounded border border-subtle-border">
                <p className="text-[10px] font-semibold uppercase tracking-widest text-secondary mb-1">
                  Faridpur Weaving Cluster
                </p>
                <p className="font-serif italic text-base text-primary">
                  Anwara Begum · 28 years at the loom
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
                {t.home.storyEyebrow}
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl text-primary leading-tight">
                {t.home.storyHeading}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-on-surface-variant leading-relaxed">
              <p>
                From the silt-rich riverbanks of the Padma and Brahmaputra to modern apartments in Dhaka and beyond, jute connects us to Bangladesh’s soil, rain, and patient craft traditions.
              </p>
              <p>
                Deshi works directly with rural weaving circles and smallholder growers—skipping synthetic coatings and plastic liners so every piece stays honest, repairable, and earth-friendly.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 tabular-nums">
              <div className="p-4 rounded bg-surface-container-low border border-subtle-border">
                <p className="font-serif text-2xl text-primary">6</p>
                <p className="text-xs text-on-surface-variant mt-1">Artisan Districts (Sample)</p>
              </div>
              <div className="p-4 rounded bg-surface-container-low border border-subtle-border">
                <p className="font-serif text-2xl text-primary">0%</p>
                <p className="text-xs text-on-surface-variant mt-1">Plastic Lamination</p>
              </div>
              <div className="p-4 rounded bg-surface-container-low border border-subtle-border">
                <p className="font-serif text-2xl text-primary">100%</p>
                <p className="text-xs text-on-surface-variant mt-1">River-Retted Jute</p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-widest rounded transition-colors"
              >
                <span>{t.home.storyCta}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY JUTE? ECO SECTION + SAMPLE IMPACT COUNTERS */}
      <section className="w-full bg-surface-container py-16 lg:py-20 border-y border-subtle-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary">
              {t.home.whyJuteEyebrow}
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-primary">
              {t.home.whyJuteHeading}
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {t.home.whyJuteSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-surface border border-subtle-border rounded-lg p-7 space-y-3">
              <div className="w-11 h-11 rounded bg-primary-fixed text-primary flex items-center justify-center">
                <Sprout className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl text-primary">Rain-Fed & Soil-Kind</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Monsoon rains nourish jute naturally without heavy groundwater pumping, while shed leaves enrich paddy soil for the next crop.
              </p>
            </div>

            <div className="bg-surface border border-subtle-border rounded-lg p-7 space-y-3">
              <div className="w-11 h-11 rounded bg-secondary-fixed text-on-secondary-fixed flex items-center justify-center">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl text-primary">Home-Based Guilds</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Small-batch production across Faridpur, Jamalpur, Rangpur, and Tangail supports dignified income close to family life.
              </p>
            </div>

            <div className="bg-surface border border-subtle-border rounded-lg p-7 space-y-3">
              <div className="w-11 h-11 rounded bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
                <Layers className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl text-primary">Built to Outlast Plastic</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">
                Strong natural tensile fibres carry heavy bazar hauls for years and biodegrade cleanly when finally retired.
              </p>
            </div>
          </div>

          {/* Sample Impact Strip (Explicitly Labeled Sample) */}
          <div className="bg-primary text-on-primary rounded-lg p-8 sm:p-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6 pb-4 border-b border-on-primary/15">
              <div>
                <p className="text-xs uppercase tracking-widest text-tertiary-fixed">
                  {t.home.impactEyebrow}
                </p>
                <h3 className="font-serif text-2xl text-on-primary">{t.home.impactHeading}</h3>
              </div>
              <Link
                to="/impact"
                className="text-xs uppercase tracking-wider text-tertiary-fixed underline underline-offset-4"
              >
                Read impact notes →
              </Link>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 tabular-nums">
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-tertiary-fixed">120+</p>
                <p className="text-xs text-on-primary/80 mt-1">Artisans Supported (Sample target)</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-tertiary-fixed">18,500</p>
                <p className="text-xs text-on-primary/80 mt-1">Single-Use Bags Replaced (Sample)</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-tertiary-fixed">45</p>
                <p className="text-xs text-on-primary/80 mt-1">Partner Grower Families (Sample)</p>
              </div>
              <div>
                <p className="font-serif text-3xl sm:text-4xl text-tertiary-fixed">100%</p>
                <p className="text-xs text-on-primary/80 mt-1">Plastic-Free Packaging Goal</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. BESTSELLERS ROW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
              {t.home.bestsellersEyebrow}
            </p>
            <h2 className="font-serif text-3xl lg:text-4xl text-primary">
              {t.home.bestsellersHeading}
            </h2>
          </div>
          <Link
            to="/shop?sort=rating"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary hover:text-secondary underline underline-offset-4"
          >
            <span>Shop Bestsellers</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={i} />)
            : bestsellers.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>

      {/* 7. SAMPLE TESTIMONIALS + JOURNAL STORIES */}
      <section className="w-full bg-surface-container-low py-16 lg:py-20 border-t border-subtle-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-16">
          {/* Sample Testimonials */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-1">
                  {t.home.testimonialsEyebrow}
                </p>
                <h2 className="font-serif text-3xl text-primary">{t.home.testimonialsHeading}</h2>
              </div>
              <span className="text-xs text-outline inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                Illustrative sample feedback for prototype
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {reviews.map((rev) => (
                <blockquote
                  key={rev.id}
                  className="bg-crisp-white border border-subtle-border rounded-lg p-6 flex flex-col justify-between gap-4"
                >
                  <div>
                    <Quote className="w-5 h-5 text-secondary/50 mb-3" aria-hidden="true" />
                    <p className="text-sm text-charcoal-text leading-relaxed">“{rev.comment}”</p>
                  </div>
                  <footer className="pt-3 border-t border-subtle-border text-xs">
                    <p className="font-semibold text-primary">{rev.authorName}</p>
                    <p className="text-outline">{rev.location}</p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Journal / Artisan Stories */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-1">
                  {t.home.journalEyebrow}
                </p>
                <h2 className="font-serif text-3xl text-primary">{t.home.journalHeading}</h2>
              </div>
              <Link
                to="/stories"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-primary hover:text-secondary underline underline-offset-4"
              >
                <span>Read all stories</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {stories.map((story) => (
                <Link
                  key={story.id}
                  to={`/stories/${story.slug}`}
                  className="group bg-crisp-white border border-subtle-border rounded-lg overflow-hidden flex flex-col hover:shadow-[0_12px_32px_-8px_rgba(121,88,61,0.08)] transition-all"
                >
                  <div className="aspect-[16/10] bg-surface-container overflow-hidden">
                    <OptimizedImage
                      src={story.coverImage}
                      alt={story.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-secondary mb-2">
                        <span className="font-semibold uppercase tracking-wider">{story.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-outline">{story.readTime}</span>
                      </div>
                      <h3 className="font-serif text-xl text-primary group-hover:text-secondary transition-colors leading-snug mb-2">
                        {language === 'bn' ? story.titleBn : story.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant line-clamp-2 leading-relaxed">
                        {story.excerpt}
                      </p>
                    </div>
                    <p className="text-xs text-outline pt-2 border-t border-subtle-border">
                      By {story.author} · {story.publishedAt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Newsletter Signup Card */}
          <div className="bg-jute-subtle border border-subtle-border rounded-lg p-8 sm:p-12 text-center max-w-4xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
              {t.home.newsletterEyebrow}
            </p>
            <h2 className="font-serif text-3xl text-primary mb-3">{t.home.newsletterHeading}</h2>
            <p className="text-sm text-on-surface-variant max-w-lg mx-auto mb-6 leading-relaxed">
              {t.home.newsletterDesc}
            </p>
            <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <label htmlFor="home-newsletter" className="sr-only">Email address</label>
              <input
                id="home-newsletter"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 bg-crisp-white border border-subtle-border rounded text-sm text-charcoal-text placeholder:text-outline focus:outline-none focus:border-primary-container"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary-container text-on-primary hover:bg-deep-forest-hover text-xs font-semibold uppercase tracking-wider rounded transition-colors whitespace-nowrap"
              >
                {t.actions.subscribe}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
