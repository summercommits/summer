# Deshi — Bangladeshi Eco-Friendly Jute Storefront Prototype

**Tagline:** *Deshi – Naturally Deshi. Naturally Sustainable.*

## Folder Structure

- `src/types/` — Shared TypeScript interfaces (`Product`, `Order`, `ArtisanProfile`, `CartItem`, etc.).
- `src/lib/` — Pure helpers: `currency.ts` (BDT/USD formatting, delivery thresholds), `validation.ts` (Bangladesh `01XXXXXXXXX` phone validation), `seo.ts` (page title & Open Graph updater).
- `src/data/` — Mock datasets & localization:
  - `products.ts`: 24 Bangladeshi jute products across 6 categories (৳350–৳4,450).
  - `artisans.ts`: 6 artisan/farmer profiles.
  - `reviews.ts`: 8 sample customer reviews.
  - `stories.ts`: 3 journal articles.
  - `orders.ts`: Seed demo orders (`DSH-2025-1042`, `DSH-2025-1038`).
  - `translations.ts`: Structured EN / বাংলা strings.
  - `locations.ts`: Bangladesh Divisions, Districts, and Upazilas.
- `src/services/` — API abstraction layer (`productService.ts`, `orderService.ts`, `storyService.ts`). UI components never read raw mock files directly.
- `src/store/` — Zustand persistent stores (`useCartStore`, `useWishlistStore`, `useAppStore`, `useToastStore`).
- `src/components/` — Reusable UI blocks (`Header`, `Footer`, `ProductCard`, `MiniCartDrawer`, `SearchOverlay`, `OptimizedImage`, etc.).
- `src/pages/` — Route pages (`HomePage`, `ShopPage`, `ProductDetailPage`, `CartPage`, `CheckoutPage`, `OrderConfirmationPage`, `OrderTrackingPage`, `AboutPage`, `ImpactPage`, `StoriesPage`, `ContactPage`, `InfoPages`, `AdminDemoPage`, `NotFoundPage`).

## Replacing Mock Data & Connecting a Real Backend

1. **Swap Catalog & Orders:** Replace method bodies inside `src/services/productService.ts` and `src/services/orderService.ts` with `fetch` / SDK calls to **Medusa** (`/store/products`, `/store/carts`, `/store/orders`) or **WooCommerce REST API** (`/wp-json/wc/v3/products`, `/orders`).
2. **Swap Product Images:** Replace image paths in `src/data/products.ts` (`IMG` map) or return real CDN URLs from your backend.
3. **Live Payments:** Replace the UI-only payment radio selection in `src/pages/CheckoutPage.tsx` with SSLCommerz, bKash Tokenized Checkout, or Stripe redirect flows via a backend endpoint.
