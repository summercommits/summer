import { SEED_DEMO_ORDERS } from '@/src/data/orders';
import {
  FREE_DELIVERY_THRESHOLD_BDT,
  INSIDE_DHAKA_FEE_BDT,
  OUTSIDE_DHAKA_FEE_BDT,
} from '@/src/lib/currency';
import { normalizeBdPhone } from '@/src/lib/validation';
import {
  DeliveryZone,
  Order,
  OrderCustomer,
  OrderItemSnapshot,
  OrderStatus,
  PaymentMethod,
} from '@/src/types';

const ORDERS_STORAGE_KEY = 'deshi_demo_orders_v1';

function loadStoredOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [...SEED_DEMO_ORDERS];
    const parsed = JSON.parse(raw) as Order[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...SEED_DEMO_ORDERS];
  } catch {
    return [...SEED_DEMO_ORDERS];
  }
}

function saveOrders(orders: Order[]): void {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // Ignore storage quota errors in restricted sandboxes
  }
}

export interface CreateOrderInput {
  customer: OrderCustomer;
  deliveryZone: DeliveryZone;
  paymentMethod: PaymentMethod;
  items: OrderItemSnapshot[];
  subtotalBdt: number;
  discountBdt: number;
  couponCode?: string;
}

export const ORDER_TIMELINE_STEPS: OrderStatus[] = [
  'Placed',
  'Confirmed',
  'Packed',
  'Shipped',
  'Delivered',
];

export const orderService = {
  calculateDeliveryFee(subtotalAfterDiscount: number, zone: DeliveryZone): number {
    if (subtotalAfterDiscount >= FREE_DELIVERY_THRESHOLD_BDT) return 0;
    return zone === 'inside-dhaka' ? INSIDE_DHAKA_FEE_BDT : OUTSIDE_DHAKA_FEE_BDT;
  },

  validateCoupon(code: string, subtotalBdt: number): { valid: boolean; discountBdt: number; message: string } {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { valid: false, discountBdt: 0, message: 'Enter a coupon code.' };
    }
    if (normalized === 'DESHI10') {
      return {
        valid: true,
        discountBdt: Math.round(subtotalBdt * 0.1),
        message: '10% welcome discount applied (demo coupon).',
      };
    }
    if (normalized === 'JUTE200' && subtotalBdt >= 1500) {
      return {
        valid: true,
        discountBdt: 200,
        message: '৳200 off applied on orders ৳1,500+ (demo coupon).',
      };
    }
    if (normalized === 'JUTE200') {
      return {
        valid: false,
        discountBdt: 0,
        message: 'JUTE200 requires a subtotal of at least ৳1,500.',
      };
    }
    return {
      valid: false,
      discountBdt: 0,
      message: 'Coupon not recognized. Try DESHI10 or JUTE200.',
    };
  },

  async createOrder(input: CreateOrderInput): Promise<Order> {
    const netSubtotal = Math.max(0, input.subtotalBdt - input.discountBdt);
    const deliveryFeeBdt = this.calculateDeliveryFee(netSubtotal, input.deliveryZone);
    const totalBdt = netSubtotal + deliveryFeeBdt;

    const randomCode = Math.floor(1050 + Math.random() * 8900);
    const order: Order = {
      orderNumber: `DSH-2025-${randomCode}`,
      createdAt: new Date().toISOString(),
      status: 'Placed',
      customer: {
        ...input.customer,
        phone: normalizeBdPhone(input.customer.phone),
      },
      deliveryZone: input.deliveryZone,
      paymentMethod: input.paymentMethod,
      items: input.items,
      subtotalBdt: input.subtotalBdt,
      discountBdt: input.discountBdt,
      deliveryFeeBdt,
      totalBdt,
      couponCode: input.couponCode,
      isDemo: true,
    };

    const existing = loadStoredOrders();
    saveOrders([order, ...existing]);
    return order;
  },

  async getOrderByNumber(orderNumber: string): Promise<Order | undefined> {
    const orders = loadStoredOrders();
    return orders.find((o) => o.orderNumber.toUpperCase() === orderNumber.trim().toUpperCase());
  },

  async trackOrder(orderNumber: string, phone: string): Promise<Order | undefined> {
    const orders = loadStoredOrders();
    const targetNum = orderNumber.trim().toUpperCase();
    const targetPhone = normalizeBdPhone(phone);
    return orders.find(
      (o) =>
        o.orderNumber.toUpperCase() === targetNum &&
        normalizeBdPhone(o.customer.phone) === targetPhone
    );
  },

  async listAllOrders(): Promise<Order[]> {
    return loadStoredOrders();
  },
};
