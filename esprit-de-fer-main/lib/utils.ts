// ─── Price Formatting ──────────────────────────────────
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-SN", {
    style: "decimal",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price) + " FCFA";
}

// ─── Slug Generation ───────────────────────────────────
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

// ─── Order Number ──────────────────────────────────────
export function generateOrderNumber(): string {
  const prefix = "EDF";
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

// ─── Shipping Cost Calculator ──────────────────────────
export function calculateShipping(region: string): number {
  const rates: Record<string, number> = {
    dakar: 2000,
    thies: 3000,
    saintlouis: 4000,
    ziguinchor: 5000,
    kaolack: 4000,
    other: 5000,
    international: 15000,
  };
  return rates[region] || rates.other;
}

// ─── Shipping Zone Label ───────────────────────────────
export function getShippingZone(region: string): string {
  const zones: Record<string, string> = {
    dakar: "Dakar (24-48h)",
    thies: "Thiès (48-72h)",
    saintlouis: "Saint-Louis (3-5 jours)",
    ziguinchor: "Ziguinchor (5-7 jours)",
    kaolack: "Kaolack (3-5 jours)",
    other: "Autres régions (5-7 jours)",
    international: "International (7-15 jours)",
  };
  return zones[region] || zones.other;
}

// ─── Truncate Text ─────────────────────────────────────
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}

// ─── Discount Percentage ───────────────────────────────
export function getDiscountPercent(price: number, compareAt: number): number {
  return Math.round(((compareAt - price) / compareAt) * 100);
}

// ─── Debounce ──────────────────────────────────────────
export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// ─── WhatsApp Link Builder ─────────────────────────────
export function buildWhatsAppUrl(product: {
  name: string;
  size: string;
  color: string;
  price: number;
  slug: string;
}): string {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+221771234567";
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://espritdefer.sn";
  const message = `🔥 Je veux commander !
📦 Produit : ${product.name}
📏 Taille : ${product.size}
🎨 Couleur : ${product.color}
💰 Prix : ${formatPrice(product.price)}
🔗 ${siteUrl}/produit/${product.slug}`;
  return `https://wa.me/${phone.replace(/[^0-9]/g, "")}?text=${encodeURIComponent(message)}`;
}