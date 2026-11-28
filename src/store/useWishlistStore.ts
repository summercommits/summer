import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface WishlistState {
  productIds: string[];
  toggleWishlist: (productId: string) => boolean;
  isWishlisted: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      productIds: [],
      toggleWishlist: (productId) => {
        const exists = get().productIds.includes(productId);
        if (exists) {
          set((state) => ({
            productIds: state.productIds.filter((id) => id !== productId),
          }));
          return false;
        } else {
          set((state) => ({
            productIds: [...state.productIds, productId],
          }));
          return true;
        }
      },
      isWishlisted: (productId) => get().productIds.includes(productId),
    }),
    {
      name: 'deshi_wishlist_v1',
    }
  )
);
