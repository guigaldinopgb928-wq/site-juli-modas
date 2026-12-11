import type { Category } from "../types/product";

export const categories: Category[] = [
  {
    id: "vestidos",
    name: "Vestidos",
    description: "Leves, femininos e fáceis de usar.",
    image: "/assets/images/category-dresses.webp",
    filter: "Vestidos"
  },
  {
    id: "conjuntos",
    name: "Conjuntos",
    description: "Combinações prontas para simplificar.",
    image: "/assets/images/category-sets.webp",
    filter: "Conjuntos"
  },
  {
    id: "dia-a-dia",
    name: "Dia a dia",
    description: "Conforto e presença na mesma medida.",
    image: "/assets/images/category-casual.webp",
    filter: "Dia a dia"
  },
  {
    id: "ocasioes",
    name: "Ocasiões especiais",
    description: "Peças para momentos que pedem mais.",
    image: "/assets/images/category-special.webp",
    filter: "Ocasiões especiais"
  }
];
