export interface CreateMarketPlaceRequest {
    title: string;
    description?: string;
    price: number;
    type?: 'PHYSICAL' | 'DIGITAL';
    images?: string[];
    digitalFileUrl?: string;
    location?: string;
    deliveryType?: string;
    qty?: number;
}

export interface CartItem {
  id: string; 
  title: string;
  price: number;
  qty: number;
  image: string;
}

export interface MarketplaceState {
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  hydrateCart: () => Promise<void>;
}