import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { LayoutGrid, List, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORY_META } from '@/src/data/products';
import { translations } from '@/src/data/translations';
import { updateDocumentMeta } from '@/src/lib/seo';
import { productService } from '@/src/services/productService';
import { useAppStore } from '@/src/store/useAppStore';
import { useWishlistStore } from '@/src/store/useWishlistStore';
import { Product, ProductCategory, ProductFilterParams } from '@/src/types';
import { ProductCard } from '@/src/components/ProductCard';
import { ProductCardSkeleton } from '@/src/components/ProductCardSkeleton';
import { EmptyState } from '@/src/components/EmptyState';

const PAGE_SIZE = 9;

export function ShopPage() {
  const { language } = useAppStore();
  const wishlistIds = useWishlistStore((s) => s.productIds);
  const [searchParams, setSearchParams] = useSearchParams();
  const t = translations[language];

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categoryParam = (searchParams.get('category') as ProductCategory | 'all') || 'all';
  const searchQuery = searchParams.get('q') || '';
  const sortParam = (searchParams.get('sort') as ProductFilterParams['sortBy']) || 'featured';
  const wishlistOnly = searchParams.get('wishlist') === '1';

  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedMaterial, setSelectedMaterial] = useState<string>('');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);

  const filterMeta = useMemo(() => productService.getFilterMetadata(), []);

  useEffect(() => {
    updateDocumentMeta({
      title: 'Shop All Jute Pieces',
      description:
        'Browse 24 handcrafted Bangladeshi jute bags, home décor, storage baskets, fashion accessories, and gift packaging.',
    });
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const timer = setTimeout(async () => {
      const result = await productService.listProducts({
        category: categoryParam,
        maxPrice,
        color: selectedColor || undefined,
        size: selectedSize || undefined,
        material: selectedMaterial || undefined,
        inStockOnly,
        search: searchQuery || undefined,
        sortBy: sortParam,
      });

      if (!active) return;
      const finalResult = wishlistOnly
        ? result.filter((p) => wishlistIds.includes(p.id))
        : result;
      setProducts(finalResult);
      setVisibleCount(PAGE_SIZE);
      setLoading(false);
    }, 180);

    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [
    categoryParam,
    maxPrice,
    selectedColor,
    selectedSize,
    selectedMaterial,
    inStockOnly,
    searchQuery,
    sortParam,
    wishlistOnly,
    wishlistIds,
  ]);

  const setCategory = (cat: ProductCategory | 'all') => {
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    next.delete('wishlist');
    setSearchParams(next);
  };

  const setSort = (sort: string) => {
    const next = new URLSearchParams(searchParams);
    next.set('sort', sort);
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setMaxPrice(5000);
    setSelectedColor('');
    setSelectedSize('');
    setSelectedMaterial('');
    setInStockOnly(false);
    setSearchParams({});
  };

  const visibleProducts = products.slice(0, visibleCount);
  const categories = Object.keys(CATEGORY_META) as ProductCategory[];

  const FilterPanel = (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          {language === 'bn' ? 'ক্যাটাগরি' : 'Category'}
        </h3>
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
              categoryParam === 'all' && !wishlistOnly
                ? 'bg-primary-container text-on-primary font-medium'
                : 'text-charcoal-text hover:bg-jute-subtle'
            }`}
          >
            {language === 'bn' ? 'সব পণ্য' : 'All Categories'}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                categoryParam === cat
                  ? 'bg-primary-container text-on-primary font-medium'
                  : 'text-charcoal-text hover:bg-jute-subtle'
              }`}
            >
              {language === 'bn' ? CATEGORY_META[cat].bn : CATEGORY_META[cat].en}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="pt-4 border-t border-subtle-border">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-primary">
            {language === 'bn' ? 'সর্বোচ্চ মূল্য' : 'Max Price'}
          </h3>
          <span className="text-xs font-semibold text-secondary tabular-nums">
            ৳{maxPrice.toLocaleString('en-IN')}
          </span>
        </div>
        <input
          type="range"
          min={400}
          max={5000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price in BDT"
          className="w-full accent-primary-container"
        />
        <div className="flex justify-between text-[11px] text-outline mt-1 tabular-nums">
          <span>৳400</span>
          <span>৳5,000</span>
        </div>
      </div>

      {/* Material */}
      <div className="pt-4 border-t border-subtle-border">
        <label htmlFor="filter-material" className="block text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          Material
        </label>
        <select
          id="filter-material"
          value={selectedMaterial}
          onChange={(e) => setSelectedMaterial(e.target.value)}
          className="w-full px-3 py-2 bg-crisp-white border border-subtle-border rounded text-sm text-charcoal-text focus:outline-none focus:border-primary-container"
        >
          <option value="">All materials</option>
          {filterMeta.materials.map((m) => (
            <option key={m} value={m}>{m}</option>
          ))}
        </select>
      </div>

      {/* Color */}
      <div className="pt-4 border-t border-subtle-border">
        <label htmlFor="filter-color" className="block text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          Tone / Finish
        </label>
        <select
          id="filter-color"
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="w-full px-3 py-2 bg-crisp-white border border-subtle-border rounded text-sm text-charcoal-text focus:outline-none focus:border-primary-container"
        >
          <option value="">All finishes</option>
          {filterMeta.colors.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      {/* Size */}
      <div className="pt-4 border-t border-subtle-border">
        <label htmlFor="filter-size" className="block text-xs font-semibold uppercase tracking-widest text-primary mb-2">
          Size Group
        </label>
        <select
          id="filter-size"
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
          className="w-full px-3 py-2 bg-crisp-white border border-subtle-border rounded text-sm text-charcoal-text focus:outline-none focus:border-primary-container"
        >
          <option value="">All sizes</option>
          {filterMeta.sizes.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>
      </div>

      {/* In Stock Only */}
      <div className="pt-4 border-t border-subtle-border">
        <label className="flex items-center gap-2.5 cursor-pointer text-sm text-charcoal-text">
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 accent-primary-container rounded"
          />
          <span>{language === 'bn' ? 'শুধু স্টকে আছে' : 'In stock only'}</span>
        </label>
      </div>

      <button
        type="button"
        onClick={clearAllFilters}
        className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider border border-subtle-border rounded text-on-surface-variant hover:text-primary hover:bg-jute-subtle transition-colors"
      >
        {t.actions.clearFilters}
      </button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 lg:py-14">
      {/* Page Header */}
      <div className="border-b border-subtle-border pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-1">
            {wishlistOnly ? t.actions.wishlist : 'Deshi Catalog'}
          </p>
          <h1 className="font-serif text-3xl lg:text-4xl text-primary">
            {wishlistOnly
              ? language === 'bn'
                ? 'আপনার পছন্দের তালিকা'
                : 'Saved Pieces'
              : categoryParam !== 'all'
              ? language === 'bn'
                ? CATEGORY_META[categoryParam].bn
                : CATEGORY_META[categoryParam].en
              : language === 'bn'
              ? 'সকল পাটের পণ্য'
              : 'All Jute Creations'}
          </h1>
          {searchQuery && (
            <p className="text-sm text-on-surface-variant mt-1">
              Showing results for <strong className="text-primary">“{searchQuery}”</strong>
            </p>
          )}
        </div>

        {/* Controls Bar */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="lg:hidden inline-flex items-center gap-2 px-4 py-2 border border-subtle-border bg-crisp-white rounded text-xs font-semibold uppercase tracking-wider text-primary"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
          </button>

          <label htmlFor="sort-select" className="sr-only">Sort products</label>
          <select
            id="sort-select"
            value={sortParam}
            onChange={(e) => setSort(e.target.value)}
            className="px-3.5 py-2 bg-crisp-white border border-subtle-border rounded text-xs font-medium text-charcoal-text focus:outline-none focus:border-primary-container"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
            <option value="newest">Newest Arrivals</option>
          </select>

          <div className="inline-flex border border-subtle-border rounded bg-crisp-white p-0.5">
            <button
              type="button"
              aria-label="Grid view"
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded ${
                viewMode === 'grid' ? 'bg-primary-container text-on-primary' : 'text-outline'
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="List view"
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded ${
                viewMode === 'list' ? 'bg-primary-container text-on-primary' : 'text-outline'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sticky top-28 bg-surface-container-low border border-subtle-border rounded-lg p-6">
            {FilterPanel}
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="flex items-center justify-between text-xs text-outline mb-5 tabular-nums">
            <span>
              {loading
                ? 'Loading pieces...'
                : `Showing ${visibleProducts.length} of ${products.length} pieces`}
            </span>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          ) : products.length === 0 ? (
            <EmptyState
              title={language === 'bn' ? 'কোনো পণ্য পাওয়া যায়নি' : 'No matching pieces found'}
              description={
                language === 'bn'
                  ? 'অনুগ্রহ করে ফিল্টার পরিবর্তন করে অথবা রিসেট করে আবার চেষ্টা করুন।'
                  : 'Try adjusting your price ceiling, material, or category filters to explore more handcrafted jute pieces.'
              }
              actionLabel={t.actions.clearFilters}
              onAction={clearAllFilters}
            />
          ) : (
            <>
              <div
                className={
                  viewMode === 'grid'
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                    : 'flex flex-col gap-5'
                }
              >
                {visibleProducts.map((product) => (
                  <ProductCard key={product.id} product={product} layout={viewMode} />
                ))}
              </div>

              {visibleCount < products.length && (
                <div className="mt-10 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="px-7 py-3.5 bg-surface border border-secondary text-primary hover:bg-jute-subtle text-xs font-semibold uppercase tracking-widest rounded transition-colors"
                  >
                    {t.actions.loadMore} ({products.length - visibleCount} more)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Filter catalog"
          className="fixed inset-0 z-[60] bg-primary/40 backdrop-blur-xs flex justify-end lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-80 max-w-full bg-surface h-full overflow-y-auto p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-subtle-border">
              <h2 className="font-serif text-xl text-primary">Filters</h2>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1.5 text-outline hover:text-primary"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {FilterPanel}
          </div>
        </div>
      )}
    </div>
  );
}
