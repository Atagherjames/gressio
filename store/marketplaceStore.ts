import { getSecureItem, saveSecureItem } from '@/hooks/function';
import { create } from 'zustand';
import type { CartItem, MarketplaceState } from '@/types/marketplace';

export const useMarketplaceStore = create<MarketplaceState>((set, get) => ({
  cart: [],
  addToCart: (item) => set((state) => {
    const existing = state.cart.find((c) => c.id === item.id);
    let newCart;
    if (existing) {
      newCart = state.cart.map((c) => c.id === item.id ? { ...c, qty: c.qty + item.qty } : c);
    } else {
      newCart = [...state.cart, item];
    }
    saveSecureItem('MARKETPLACE_CART', newCart);
    return { cart: newCart };
  }),
  removeFromCart: (id) => set((state) => {
    const newCart = state.cart.filter((c) => c.id !== id);
    saveSecureItem('MARKETPLACE_CART', newCart);
    return { cart: newCart };
  }),
  updateQty: (id, qty) => set((state) => {
    const newCart = state.cart.map((c) => c.id === id ? { ...c, qty } : c);
    saveSecureItem('MARKETPLACE_CART', newCart);
    return { cart: newCart };
  }),
  clearCart: () => set(() => {
    saveSecureItem('MARKETPLACE_CART', []);
    return { cart: [] };
  }),
  getCartTotal: () => {
    return get().cart.reduce((total, item) => total + item.price * item.qty, 0);
  },
  hydrateCart: async () => {
    try {
      const savedCart = await getSecureItem<CartItem[]>('MARKETPLACE_CART');
      if (savedCart) {
        set({ cart: savedCart });
      }
    } catch (e) {
    }
  },
}));
