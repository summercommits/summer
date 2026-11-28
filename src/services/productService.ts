import { PRODUCTS } from '@/src/data/products';
import { REVIEWS } from '@/src/data/reviews';
import { Product, ProductFilterParams, ProductReview } from '@/src/types';

export const productService = {
  async listProducts(filters?: ProductFilterParams): Promise<Product[]> {
    let list = [...PRODUCTS];

    if (filters?.category && filters.category !== 'all') {
      list = list.filter((p) => p.category === filters.category);
    }

    if (filters?.minPrice !== undefined) {
      list = list.filter((p) => p.priceBdt >= filters.minPrice!);
    }

    if (filters?.maxPrice !== undefined) {
      list = list.filter((p) => p.priceBdt <= filters.maxPrice!);
    }

    if (filters?.color) {
      const targetColor = filters.color.toLowerCase();
      list = list.filter((p) =>
        p.variants.some((v) => v.color.toLowerCase().includes(targetColor))
      );
    }

    if (filters?.size) {
      const targetSize = filters.size.toLowerCase();
      list = list.filter((p) =>
        p.variants.some((v) => v.size.toLowerCase().includes(targetSize))
      );
    }

    if (filters?.material) {
      const targetMat = filters.material.toLowerCase();
      list = list.filter((p) => p.material.toLowerCase().includes(targetMat));
    }

    if (filters?.inStockOnly) {
      list = list.filter((p) => p.stock > 0);
    }

    if (filters?.search && filters.search.trim() !== '') {
      const q = filters.search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.en.toLowerCase().includes(q) ||
          p.name.bn.toLowerCase().includes(q) ||
          p.shortDescription.en.toLowerCase().includes(q) ||
          p.artisanDistrict.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    switch (filters?.sortBy) {
      case 'price-asc':
        list.sort((a, b) => a.priceBdt - b.priceBdt);
        break;
      case 'price-desc':
        list.sort((a, b) => b.priceBdt - a.priceBdt);
        break;
      case 'rating':
        list.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        list.reverse();
        break;
      case 'featured':
      default:
        list.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
        break;
    }

    return list;
  },

  async getProductBySlug(slug: string): Promise<Product | undefined> {
    return PRODUCTS.find((p) => p.slug === slug);
  },

  getProductByIdSync(id: string): Product | undefined {
    return PRODUCTS.find((p) => p.id === id);
  },

  async getRelatedProducts(product: Product, limit = 4): Promise<Product[]> {
    const sameCategory = PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
    const others = PRODUCTS.filter(
      (p) => p.category !== product.category && p.id !== product.id
    );
    return [...sameCategory, ...others].slice(0, limit);
  },

  async getReviewsForProduct(productId: string): Promise<ProductReview[]> {
    const matched = REVIEWS.filter((r) => r.productId === productId);
    return matched.length > 0 ? matched : REVIEWS.slice(0, 2);
  },

  async getAllSampleReviews(): Promise<ProductReview[]> {
    return REVIEWS;
  },

  searchSuggestionsSync(query: string, limit = 6): Product[] {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.en.toLowerCase().includes(q) ||
        p.name.bn.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    ).slice(0, limit);
  },

  getFilterMetadata() {
    const colors = Array.from(
      new Set(PRODUCTS.flatMap((p) => p.variants.map((v) => v.color)))
    );
    const materials = ['Tossa Jute', 'Braided', 'Canvas', 'Leather', 'Beeswax', 'Cork'];
    const sizes = ['Compact', 'Medium', 'Large', 'Standard', '4 × 6 ft', 'Set'];
    return { colors, materials, sizes };
  },
};
