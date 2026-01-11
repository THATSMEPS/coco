export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  isVeg: boolean;
  bestSeller?: boolean;
}

export interface MerchandiseItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  colors?: string[];
  sizes?: string[];
  category: string;
}

export interface CartItem {
  id: string;
  item: MenuItem | MerchandiseItem;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  type: 'menu' | 'merchandise';
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  orderType: 'dine-in' | 'takeaway';
  tableNumber?: string;
  specialInstructions?: string;
  status: number;
  timestamp: Date;
  estimatedTime: number;
}

export interface GiftCard {
  id: string;
  theme: string;
  amount: number;
  message: string;
  recipientName?: string;
  purchaseDate: Date;
  code: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  loyaltyPoints: number;
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum';
  avatar?: string;
}