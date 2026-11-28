import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  ZoomIn,
  X,
  MapPin,
  Star,
} from 'lucide-react';
import { CATEGORY_META } from '@/src/data/products';
import { translations } from '@/src/data/translations';
import { formatPrice } from '@/src/lib/currency';
import { updateDocumentMeta } from '@/src/lib/seo';
import { productService } from '@/src/services/productService';
import { useAppStore } from '@/src/store/useAppStore';
import { useCartStore } from '@/src/store/useCartStore';
import { useWishlistStore } from '@/src/store/useWishlistStore';
import { useToastStore } from '@/src/store/useToastStore';
import { Product, ProductReview, ProductVariant } from '@/src/types';
import { OptimizedImage } from '@/src/components/OptimizedImage';
import { ProductCard } from '@/src/components/ProductCard';
import { EmptyState } from '@/src/components/EmptyState';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, currency, openMiniCart } = useAppStore();
  const addItem = useCartStore((s) => s.addItem);
  const { productIds, toggleWishlist } = useWishlistStore();
  const showToast = useToastStore((s) => s.showToast);

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
  const [quantity, setQuantity] = useState(1);

  const t = translations[language];

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveImageIdx(0);
    setQuantity(1);

    if (!slug) return;
    productService.getProductBySlug(slug).then(async (found) => {
      if (!active) return;
      if (!found) {
        setProduct(null);
        setLoading(false);
        return;
      }

      setProduct(found);
      const firstAvail = found.variants.find((v) => v.stock > 0) ?? found.variants[0];
      setSelectedVariant(firstAvail);

      updateDocumentMeta({
        title: found.name.en,
        description: found.shortDescription.en,
        ogType: 'product',
      });

      const [rel, revs] = await Promise.all([
        productService.getRelatedProducts(found, 4),
        productService.getReviewsForProduct(found.id),
      ]);
      if (!active) return;
      setRelated(rel);
      setReviews(revs);
      setLoading(false);
    });

    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 animate-pulse">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-6 aspect-[3/4] bg-surface-container rounded-lg" />
          <div className="lg:col-span-6 space-y-4 py-4">
            <div className="h-4 w-32 bg-surface-container rounded" />
            <div className="h-10 w-3/4 bg-surface-container rounded" />
            <div className="h-6 w-28 bg-surface-container rounded" />
            <div className="h-24 w-full bg-surface-container rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16">
        <EmptyState
          title="Piece not found"
          description="We could not locate this jute creation. It may have moved to another category."
          actionLabel="Back to Shop"
          onAction={() => (window.location.href = '/shop')}
        />
      </div>
    );
  }

  const activeVariant = selectedVariant ?? product.variants[0];
  const displayPrice = activeVariant ? activeVariant.priceBdt : product.priceBdt;
  const variantStock = activeVariant ? activeVariant.stock : product.stock;
  const isOutOfStock = variantStock <= 0;
  const isSaved = productIds.includes(product.id);
  const categoryLabel =
    language === 'bn' ? CATEGORY_META[product.category].bn : CATEGORY_META[product.category].en;

  const handleAddToCart = () => {
    if (isOutOfStock) {
      showToast('This variant is currently out of stock.', 'error');
      return;
    }
    addItem(product.id, activeVariant.id, quantity);
    showToast(
      language === 'bn'
        ? `${product.name.bn} (${quantity}) ব্যাগে যোগ হয়েছে`
        : `Added ${quantity} × ${product.name.en} to your bag`
    );
    openMiniCart();
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(product.id);
    showToast(added ? 'Saved to wishlist' : 'Removed from wishlist', 'info');
  };

  // JSON-LD Product Structured Data
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name.en,
    description: product.longDescription.en,
    material: product.material,
    brand: {
      '@type': 'Brand',
      name: 'Deshi',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'BDT',
      price: displayPrice,
      availability: isOutOfStock
        ? 'https://schema.org/OutOfStock'
        : 'https://schema.org/InStock',
    },
  };

  return (
    <div className="pb-24 md:pb-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-outline mb-6 flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span aria-hidden="true">/</span>
          <Link to="/shop" className="hover:text-primary">Shop</Link>
          <span aria-hidden="true">/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-primary">
            {categoryLabel}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-charcoal-text font-medium">{product.name[language]}</span>
        </nav>

        {/* Contiguous Gallery + Purchase Module */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden border border-subtle-border bg-crisp-white group">
              <OptimizedImage
                src={product.images[activeImageIdx] || product.images[0]}
                alt={`${product.name.en} view ${activeImageIdx + 1}`}
                objectPosition={product.imagePosition}
                priority
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setZoomOpen(true)}
                aria-label="Zoom product image"
                className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-2 bg-surface/90 backdrop-blur-sm border border-subtle-border rounded text-xs font-medium text-primary hover:bg-jute-subtle transition-colors"
              >
                <ZoomIn className="w-4 h-4" aria-hidden="true" />
                <span>Zoom</span>
              </button>
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`aspect-square rounded overflow-hidden border-2 transition-colors ${
                      activeImageIdx === idx
                        ? 'border-primary-container'
                        : 'border-subtle-border opacity-75 hover:opacity-100'
                    }`}
                  >
                    <OptimizedImage
                      src={img}
                      alt={`${product.name.en} thumbnail ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right: Purchase & Details */}
          <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-6">
            <div>
              <div className="flex items-center gap-2 text-xs text-secondary font-semibold uppercase tracking-widest mb-2">
                <span>{categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="text-outline font-normal normal-case">
                  ★ {product.rating.toFixed(1)} ({product.reviewCount} sample reviews)
                </span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl text-primary leading-tight mb-1">
                {product.name[language]}
              </h1>
              {language === 'en' && (
                <p className="text-sm text-outline mb-4">{product.name.bn}</p>
              )}

              <div className="flex items-baseline gap-3 tabular-nums">
                <span className="text-2xl font-semibold text-primary">
                  {formatPrice(displayPrice, currency)}
                </span>
                {product.compareAtPriceBdt && (
                  <span className="text-base line-through text-outline">
                    {formatPrice(product.compareAtPriceBdt, currency)}
                  </span>
                )}
                <span
                  className={`text-xs font-semibold ml-auto ${
                    isOutOfStock
                      ? 'text-error'
                      : variantStock <= 5
                      ? 'text-secondary'
                      : 'text-primary-container'
                  }`}
                >
                  {isOutOfStock
                    ? t.common.outOfStock
                    : variantStock <= 5
                    ? t.common.lowStock.replace('{count}', String(variantStock))
                    : t.common.inStock}
                </span>
              </div>
            </div>

            <p className="text-base text-on-surface-variant leading-relaxed">
              {product.longDescription[language]}
            </p>

            {/* Variants */}
            <div className="space-y-3 pt-2 border-t border-subtle-border">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                Option: <span className="font-normal text-charcoal-text">{activeVariant.size} · {activeVariant.color}</span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                {product.variants.map((variant) => {
                  const selected = activeVariant.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded border text-xs font-medium transition-colors ${
                        selected
                          ? 'border-primary-container bg-primary-container text-on-primary'
                          : 'border-subtle-border bg-crisp-white text-charcoal-text hover:bg-jute-subtle'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-black/15"
                        style={{ backgroundColor: variant.colorHex }}
                        aria-hidden="true"
                      />
                      <span>{variant.size} · {variant.color}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="inline-flex items-center border border-subtle-border rounded bg-crisp-white h-12">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 h-full text-on-surface-variant hover:text-primary"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-4 text-sm font-semibold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(Math.max(1, variantStock), q + 1))}
                  className="px-3.5 h-full text-on-surface-variant hover:text-primary"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className="flex-1 min-w-[180px] h-12 px-6 bg-primary-container text-on-primary hover:bg-deep-forest-hover disabled:opacity-50 disabled:cursor-not-allowed text-xs font-semibold uppercase tracking-widest rounded inline-flex items-center justify-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>{isOutOfStock ? t.common.outOfStock : t.actions.addToCart}</span>
              </button>

              <button
                type="button"
                onClick={handleToggleWishlist}
                aria-label={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
                className="h-12 px-4 border border-subtle-border bg-crisp-white hover:bg-jute-subtle rounded inline-flex items-center justify-center text-charcoal-text transition-colors"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-error text-error' : ''}`} />
              </button>
            </div>

            {/* Artisan Note & Specifications */}
            <div className="bg-surface-container-low border border-subtle-border rounded-lg p-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-primary">
                    Made by {product.artisanName} · {product.artisanDistrict} Cluster
                  </p>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    Handcrafted in small batches without synthetic lamination.
                  </p>
                </div>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 border-t border-subtle-border text-xs">
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-secondary mb-0.5">Material</dt>
                  <dd className="text-charcoal-text">{product.material}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-secondary mb-0.5">Dimensions</dt>
                  <dd className="text-charcoal-text">{product.dimensions}</dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-semibold uppercase tracking-wider text-secondary mb-0.5">Care Guide</dt>
                  <dd className="text-on-surface-variant">{product.careInstructions}</dd>
                </div>
              </dl>

              <div className="flex items-center gap-2 pt-3 border-t border-subtle-border text-xs text-on-surface-variant">
                <Truck className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                <span>
                  Dhaka delivery ৳70 (2–3 days) · Nationwide ৳130 (3–5 days) · Free above ৳3,000
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <section className="mt-16 pt-12 border-t border-subtle-border">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-secondary mb-1">
                Customer Notes (Sample)
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl text-primary">
                Experiences With This Piece
              </h2>
            </div>
            <span className="text-xs text-outline">Illustrative sample reviews for demo</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-crisp-white border border-subtle-border rounded-lg p-6 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-secondary">
                    {Array.from({ length: rev.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-secondary" />
                    ))}
                  </div>
                  <span className="text-xs text-outline">{rev.date}</span>
                </div>
                <p className="text-sm text-charcoal-text leading-relaxed">{rev.comment}</p>
                <p className="text-xs text-on-surface-variant font-medium">
                  {rev.authorName} · <span className="text-outline font-normal">{rev.location}</span>
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-16 pt-12 border-t border-subtle-border">
            <h2 className="font-serif text-2xl sm:text-3xl text-primary mb-8">
              Pairs Well With
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sticky Mobile Add-to-Cart Bar */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-surface/95 backdrop-blur-md border-t border-subtle-border px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs text-on-surface-variant truncate">{product.name[language]}</p>
          <p className="text-base font-semibold text-primary tabular-nums">
            {formatPrice(displayPrice, currency)}
          </p>
        </div>
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="px-5 py-2.5 bg-primary-container text-on-primary hover:bg-deep-forest-hover disabled:opacity-50 text-xs font-semibold uppercase tracking-wider rounded shrink-0"
        >
          {isOutOfStock ? t.common.outOfStock : t.actions.addToCart}
        </button>
      </div>

      {/* Zoom Modal */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged product photograph"
          className="fixed inset-0 z-[70] bg-black/80 flex items-center justify-center p-4"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            aria-label="Close zoom"
            onClick={() => setZoomOpen(false)}
            className="absolute top-4 right-4 p-2 bg-surface rounded-full text-primary"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="max-w-3xl max-h-[88vh] overflow-hidden rounded-lg bg-surface" onClick={(e) => e.stopPropagation()}>
            <OptimizedImage
              src={product.images[activeImageIdx] || product.images[0]}
              alt={product.name.en}
              className="w-full h-full max-h-[88vh] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
