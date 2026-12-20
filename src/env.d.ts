import type { Product } from './data/products';

type CartProduct = Pick<Product, 'productCode' | 'name' | 'image' | 'price'>;
type StoredCartItem = CartProduct & { quantity: number };
declare global {
  interface Window {
    RioCart: {
      getCart(): StoredCartItem[];
      getSummary(): { cartTotal: number; cartCount: number };
      addToCart(product: CartProduct, quantity?: number): StoredCartItem[];
      updateQuantity(productCode: string, quantity: string | number): StoredCartItem[];
      removeFromCart(productCode: string): StoredCartItem[];
      clearCart(): StoredCartItem[];
      formatPrice(value: string | number): string;
    };
  }
}
export {};
