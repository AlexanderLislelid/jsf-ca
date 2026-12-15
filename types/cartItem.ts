import type { Product } from "@/types/product";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  discountedPrice: number;
  quantity: number;
  image: string;
};

export function productToCartItem(
  product: Product,
): Omit<CartItem, "quantity"> {
  return {
    id: product.id,
    name: product.title,
    price: product.price,
    discountedPrice: product.discountedPrice,
    image: product.image.url,
  };
}
