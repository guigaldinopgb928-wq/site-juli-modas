import { brand } from "../data/brand";

export function buildWhatsAppUrl(message: string) {
  return `${brand.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

export function buildProductWhatsAppUrl(productName: string) {
  const origin = typeof window !== "undefined" ? window.location.href : brand.canonicalUrl;
  return buildWhatsAppUrl(
    `Oi! Vim pelo site da Juli Modas e queria saber mais sobre o produto ${productName}. Página de origem: ${origin}`
  );
}

export function buildGeneralWhatsAppUrl() {
  return buildWhatsAppUrl("Oi! Vim pelo site da Juli Modas e queria saber mais.");
}
