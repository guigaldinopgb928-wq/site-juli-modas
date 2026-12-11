import type { Product } from "../types/product";

const placeholderCheckoutBase = "https://checkout-placeholder.julimodas.com.br/produto";

export const products: Product[] = [
  {
    id: "vestido-midi-serena",
    name: "Vestido Midi Serena",
    price: 189.9,
    category: "Vestidos",
    image: "/assets/images/product-01.webp",
    hoverImage: "/assets/images/product-01-hover.webp",
    badge: "Novo",
    purchaseMode: "checkout",
    checkoutUrl: `${placeholderCheckoutBase}/vestido-midi-serena`
  },
  {
    id: "conjunto-linho-aurora",
    name: "Conjunto Linho Aurora",
    price: 229.9,
    category: "Conjuntos",
    image: "/assets/images/product-02.webp",
    badge: "Poucas unidades",
    purchaseMode: "whatsapp"
  },
  {
    id: "vestido-flora",
    name: "Vestido Flora",
    price: 169.9,
    category: "Vestidos",
    image: "/assets/images/product-03.webp",
    purchaseMode: "checkout",
    checkoutUrl: `${placeholderCheckoutBase}/vestido-flora`
  },
  {
    id: "conjunto-essencial",
    name: "Conjunto Essencial",
    price: 199.9,
    category: "Conjuntos",
    image: "/assets/images/product-04.webp",
    purchaseMode: "whatsapp"
  },
  {
    id: "blusa-leve",
    name: "Blusa Leve",
    price: 89.9,
    category: "Dia a dia",
    image: "/assets/images/product-05.webp",
    purchaseMode: "checkout",
    checkoutUrl: `${placeholderCheckoutBase}/blusa-leve`
  },
  {
    id: "vestido-noite-clara",
    name: "Vestido Noite Clara",
    price: 219.9,
    category: "Ocasiões especiais",
    image: "/assets/images/product-06.webp",
    purchaseMode: "whatsapp"
  }
];
