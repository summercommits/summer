import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { productService } from '@/src/services/productService';
import { CartItem, DeliveryZone } from '@/src/types';

interface CartState {
  items: CartItem[];
  couponCode: string;
  discountBdt: number;
  deliveryZone: DeliveryZone;
  addItem: (productId: string, variantId: string, quantity?: number) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeItem: (productId: string, variantId: string) => void;
  clearCart: () => void;
  setCoupon: (code: string, discountBdt: number) => void;
  clearCoupon: () => void;
  setDeliveryZone: (zone: DeliveryZone) => void;
  getSubtotalBdt: () => number;
  getTotalCount: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: '',
      discountBdt: 0,
      deliveryZone: 'inside-dhaka',

      addItem: (productId, variantId, quantity = 1) => {
        set((state) => {
          const idx = state.items.findIndex(
            (i) => i.productId === productId && i.variantId === variantId
          );
          if (idx > -1) {
            const updated = [...state.items];
            updated[idx] = {
              ...updated[idx],
              quantity: Math.min(20, updated[idx].quantity + quantity),
            };
            return { items: updated };
          }
          return {
            items: [...state.items, { productId, variantId, quantity: Math.min(20, quantity) }],
          };
        });
      },

      updateQuantity: (productId, variantId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, variantId);
          return;
        }
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId && item.variantId === variantId
              ? { ...item, quantity: Math.min(20, quantity) }
              : item
          ),
        }));
      },

      removeItem: (productId, variantId) => {
        set((state) => ({
          items: state.items.filter(
            (item) => !(item.productId === productId && item.variantId === variantId)
          ),
        }));
      },

      clearCart: () => set({ items: [], couponCode: '', discountBdt: 0 }),

      setCoupon: (couponCode, discountBdt) => set({ couponCode, discountBdt }),

      clearCoupon: () => set({ couponCode: '', discountBdt: 0 }),

      setDeliveryZone: (deliveryZone) => set({ deliveryZone }),

      getSubtotalBdt: () => {
        return get().items.reduce((sum, item) => {
          const prod = productService.getProductByIdSync(item.productId);
          if (!prod) return sum;
          const variant = prod.variants.find((v) => v.id === item.variantId) ?? prod.variants[0];
          const unitPrice = variant ? variant.priceBdt : prod.priceBdt;
          return sum + unitPrice * item.quantity;
        }, 0);
      },

      getTotalCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },
    }),
    {
      name: 'deshi_cart_v1',
    }
  )
);
