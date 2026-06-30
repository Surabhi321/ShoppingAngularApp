// src/app/cart-item.ts
export interface CartItem {
  id: number;
  product: {
    id: number;
    name: string;
    image: string;
    price: number;
  } | null;
  quantity: number | null;
}