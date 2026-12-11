export const brand = {
  name: "Juli Modas",
  concept: "Essência em Movimento",
  tagline: "Moda que realça sua essência.",
  instagramHandle: "@loja_julimodas",
  instagramUrl: "https://www.instagram.com/loja_julimodas/",
  whatsappDisplay: "(15) 99617-5799",
  whatsappNumber: "5515996175799",
  whatsappUrl: "https://wa.me/5515996175799",
  address: {
    street: "Rua Quatro de Junho, 478",
    district: "Centro",
    city: "Porangaba",
    state: "SP",
    cep: "18260-005",
    country: "BR"
  },
  canonicalUrl: "https://julimodas.com.br/",
  credit: "Site por Ecompany"
};

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${brand.address.street}, ${brand.address.district}, ${brand.address.city} - ${brand.address.state}, ${brand.address.cep}`
)}`;

export const navItems = [
  { label: "Coleção", href: "#colecao" },
  { label: "Categorias", href: "#categorias" },
  { label: "Selecionados", href: "#selecionados" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#loja" }
];
