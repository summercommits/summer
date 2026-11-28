import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Currency, Language } from '@/src/types';

interface AppState {
  language: Language;
  currency: Currency;
  isMiniCartOpen: boolean;
  isSearchOpen: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  setCurrency: (currency: Currency) => void;
  toggleCurrency: () => void;
  openMiniCart: () => void;
  closeMiniCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'en',
      currency: 'BDT',
      isMiniCartOpen: false,
      isSearchOpen: false,
      setLanguage: (language) => set({ language }),
      toggleLanguage: () =>
        set((state) => ({ language: state.language === 'en' ? 'bn' : 'en' })),
      setCurrency: (currency) => set({ currency }),
      toggleCurrency: () =>
        set((state) => ({ currency: state.currency === 'BDT' ? 'USD' : 'BDT' })),
      openMiniCart: () => set({ isMiniCartOpen: true }),
      closeMiniCart: () => set({ isMiniCartOpen: false }),
      openSearch: () => set({ isSearchOpen: true }),
      closeSearch: () => set({ isSearchOpen: false }),
    }),
    {
      name: 'deshi_app_prefs_v1',
      partialize: (state) => ({ language: state.language, currency: state.currency }),
    }
  )
);
