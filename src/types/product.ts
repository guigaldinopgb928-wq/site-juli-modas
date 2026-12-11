export type PurchaseMode = "checkout" | "whatsapp";

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  hoverImage?: string;
  badge?: string;
  purchaseMode: PurchaseMode;
  checkoutUrl?: string;
  whatsappMessage?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  filter: string;
}

export interface InstagramPost {
  id: string;
  image: string;
  href: string;
  alt: string;
}
