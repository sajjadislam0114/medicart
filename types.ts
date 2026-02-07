
export interface Medicine {
  id: string;
  name: string;
  price: number;
  quantityPerStrip: string;
  description: string;
  category: string;
  imageUrl: string;
}

export interface CartItem extends Medicine {
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discountPercentage: number;
  discountAmount: number;
  total: number;
}
