import { Currency } from '@/src/types';

// Fixed demo exchange rate for international preview (1 USD = 120 BDT)
export const DEMO_BDT_PER_USD = 120;
export const FREE_DELIVERY_THRESHOLD_BDT = 3000;
export const INSIDE_DHAKA_FEE_BDT = 70;
export const OUTSIDE_DHAKA_FEE_BDT = 130;

export function formatPrice(amountBdt: number, currency: Currency): string {
  if (currency === 'USD') {
    const usd = amountBdt / DEMO_BDT_PER_USD;
    return `$${usd.toFixed(2)}`;
  }
  const rounded = Math.round(amountBdt);
  return `৳${rounded.toLocaleString('en-IN')}`;
}

export function formatBdtRaw(amountBdt: number): string {
  return `৳${Math.round(amountBdt).toLocaleString('en-IN')}`;
}
