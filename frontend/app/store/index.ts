import { create } from 'zustand';
import { CartItem, Order, User, GiftCard } from '../types';

interface AppState {
  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: () => number;

  // Orders
  currentOrder: Order | null;
  orderHistory: Order[];
  setCurrentOrder: (order: Order) => void;
  updateOrderStatus: (status: number) => void;
  completeOrder: () => void;

  // User
  user: User | null;
  isAuthenticated: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateLoyaltyPoints: (points: number) => void;

  // Gift Cards
  giftCards: GiftCard[];
  addGiftCard: (giftCard: GiftCard) => void;

  // UI State
  cartVisible: boolean;
  setCartVisible: (visible: boolean) => void;
}

export const useAppStore = create<AppState>((set, get) => ({
  // Cart
  cart: [],
  addToCart: (item) => {
    const existingItem = get().cart.find(i => {
      if (i.type === 'merchandise' && item.type === 'merchandise') {
        return i.id === item.id && 
               i.selectedColor === item.selectedColor && 
               i.selectedSize === item.selectedSize;
      }
      return i.id === item.id;
    });

    if (existingItem) {
      set({
        cart: get().cart.map(i => 
          i.id === existingItem.id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      });
    } else {
      set({ cart: [...get().cart, { ...item, quantity: 1 }] });
    }
  },
  removeFromCart: (id) => {
    set({ cart: get().cart.filter(item => item.id !== id) });
  },
  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(id);
    } else {
      set({
        cart: get().cart.map(item => 
          item.id === id ? { ...item, quantity } : item
        ),
      });
    }
  },
  clearCart: () => set({ cart: [] }),
  cartTotal: () => {
    return get().cart.reduce((total, item) => {
      const price = 'price' in item.item ? item.item.price : 0;
      return total + (price * item.quantity);
    }, 0);
  },

  // Orders
  currentOrder: null,
  orderHistory: [],
  setCurrentOrder: (order) => set({ currentOrder: order }),
  updateOrderStatus: (status) => {
    const current = get().currentOrder;
    if (current) {
      set({ currentOrder: { ...current, status } });
    }
  },
  completeOrder: () => {
    const current = get().currentOrder;
    if (current) {
      set({
        orderHistory: [current, ...get().orderHistory],
        currentOrder: null,
      });
    }
  },

  // User
  user: {
    id: '1',
    name: 'Chocolate Lover',
    email: 'choco@example.com',
    phone: '+91 98765 43210',
    loyaltyPoints: 850,
    tier: 'Gold',
  },
  isAuthenticated: true,
  login: (user) => set({ user, isAuthenticated: true }),
  logout: () => set({ user: null, isAuthenticated: false }),
  updateLoyaltyPoints: (points) => {
    const user = get().user;
    if (user) {
      set({ user: { ...user, loyaltyPoints: user.loyaltyPoints + points } });
    }
  },

  // Gift Cards
  giftCards: [],
  addGiftCard: (giftCard) => {
    set({ giftCards: [giftCard, ...get().giftCards] });
  },

  // UI State
  cartVisible: false,
  setCartVisible: (visible) => set({ cartVisible: visible }),
}));