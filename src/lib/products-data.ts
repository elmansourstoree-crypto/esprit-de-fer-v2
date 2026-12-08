// ═══════════════════════════════════════════════════════
// ESPRIT DE FER — Catalogue d'exemple (12 produits)
// Prix en FCFA — positionnement premium au Sénégal
// ═══════════════════════════════════════════════════════

export interface ProductData {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  compareAtPrice?: number;
  categorySlug: string;
  collectionSlug: string;
  images: string[];
  model3dUrl?: string;
  colors: { name: string; hex: string; images: string[] }[];
  sizes: string[];
  material: string;
  careInstructions: string;
  features: string[];
  stock: Record<string, number>;
  isNew: boolean;
  isFeatured: boolean;
  isLimited: boolean;
  tags: string[];
  rating: string;
  reviewCount: number;
  sortOrder: number;
}

export const CATEGORIES = [
  { name: "Hoodies", slug: "hoodies", sortOrder: 1 },
  { name: "T-Shirts", slug: "t-shirts", sortOrder: 2 },
  { name: "Joggers", slug: "joggers", sortOrder: 3 },
  { name: "Vestes", slug: "vestes", sortOrder: 4 },
  { name: "Shorts", slug: "shorts", sortOrder: 5 },
  { name: "Casquettes & Bonnets", slug: "accessoires-tete", sortOrder: 6 },
  { name: "Sacs & Accessoires", slug: "sacs-accessoires", sortOrder: 7 },
];

export const COLLECTIONS = [
  {
    name: "Forge Origin",
    slug: "forge-origin",
    description: "La collection fondatrice. Pièces essentielles, ADN brut.",
    season: "Permanent",
  },
  {
    name: "Acier Nuit",
    slug: "acier-nuit",
    description: "Édition nocturne. Réflexes métalliques dans l'obscurité.",
    season: "Automne/Hiver 2025",
  },
  {
    name: "Braise",
    slug: "braise",
    description: "Capsule enflammée. Orange, rouge, feu intérieur.",
    season: "Limité",
  },
];

export const PRODUCTS: ProductData[] = [
  // ─── 1. FORGE HOODIE ─────────────────────────────────
  {
    id: "prod-001",
    name: "Forge Hoodie",
    slug: "forge-hoodie",
    shortDescription: "Le hoodie fondateur. Lourd, structuré, incassable.",
    description:
      "Le Forge Hoodie est la pièce qui a tout lancé. Confectionné en coton français épais de 350gsm, il offre une coupe oversize architecturée qui tombe parfaitement. La capuche doublée maintient la chaleur, les poches kangourou sont profondes, et le logo EDF brodé sur la poitrine rappelle d'où tu viens. Coutures surjetées, finitions nickel. Ce n'est pas un hoodie — c'est une armure urbaine pour ceux qui avancent sans recul.",
    price: 32000,
    categorySlug: "hoodies",
    collectionSlug: "forge-origin",
    images: ["/images/products/5920444523429433348_121.jpg", "/images/products/5920444523429433349_121.jpg"],
    colors: [
      { name: "Noir Forge", hex: "#111111", images: ["/images/products/5920444523429433348_121.jpg"] },
      { name: "Gris Acier", hex: "#3a3a3a", images: ["/images/products/5920444523429433349_121.jpg"] },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    material: "100% coton lourd 350gsm, doublure polaire",
    careInstructions: "Lavage à 30°C, ne pas repasser sur le logo, séchage à plat",
    features: [
      "Coton 350gsm premium",
      "Coupe oversize architecturée",
      "Capuche doublée épaisse",
      "Logo EDF brodé",
      "Poche kangourou renforcée",
      "Coutures surjetées",
    ],
    stock: { S: 15, M: 25, L: 30, XL: 20, XXL: 10 },
    isNew: false,
    isFeatured: true,
    isLimited: false,
    tags: ["bestseller", "essentiel", "unisexe"],
    rating: "4.80",
    reviewCount: 127,
    sortOrder: 1,
  },
  // ─── 2. ACIER TEE ────────────────────────────────────
  {
    id: "prod-002",
    name: "Acier Tee",
    slug: "acier-tee",
    shortDescription: "T-shirt oversize au tombé parfait. Lourd et fluide.",
    description:
      "L'Acier Tee est notre t-shirt signature. Coupe oversize maîtrisée — ample mais pas informe. Le coton peigné 280gsm donne un drapé lourd qui reste frais sur la peau. Le col renforcé ne s'étire pas, même après 50 lavages. Disponible en noir profond et gris acier, avec le monogramme EDF sérigraphié discret sur la manche. C'est le tee que tu portes 4 fois par semaine sans qu'il perde sa forme.",
    price: 16000,
    compareAtPrice: 20000,
    categorySlug: "t-shirts",
    collectionSlug: "forge-origin",
    images: ["/images/products/5920444523429433350_121.jpg", "/images/products/5920444523429433351_121.jpg"],
    colors: [
      { name: "Bleu Ciel", hex: "#87ceeb", images: ["/images/products/5920444523429433350_121.jpg"] },
      { name: "Rose EDF", hex: "#ff69b4", images: ["/images/products/5920444523429433351_121.jpg"] },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    material: "100% coton peigné 280gsm",
    careInstructions: "Lavage à 30°C, séchage à plat, pas de sèche-linge",
    features: [
      "Coton peigné 280gsm",
      "Coupe oversize maîtrisée",
      "Col renforcé anti-étirement",
      "Monogramme EDF sérigraphié",
      "Tomber lourd et fluide",
    ],
    stock: { S: 20, M: 40, L: 45, XL: 30, XXL: 15 },
    isNew: false,
    isFeatured: true,
    isLimited: false,
    tags: ["bestseller", "essentiel", "unisexe"],
    rating: "4.75",
    reviewCount: 203,
    sortOrder: 2,
  },
  // ─── 3. RÉSILIENCE JOGGER ────────────────────────────
  {
    id: "prod-003",
    name: "Résilience Jogger",
    slug: "resilience-jogger",
    shortDescription: "Jogger technique. Confort forge, silhouette nette.",
    description:
      "Le Résilience Jogger allie le confort d'un pantalon de survêtement à la coupe ajustée d'un pantalon streetwear. Coton stretch 300gsm avec 2% d'élasthanne pour une liberté de mouvement totale. Taille élastiquée avec cordon plat, chevilles végétales ajustées, poches latérales profondes et poche zippée à l'arrière. Le logo EDF est tissé sur la cuisse.",
    price: 24000,
    categorySlug: "joggers",
    collectionSlug: "forge-origin",
    images: ["/images/products/5920444523429433352_121.jpg"],
    colors: [
      { name: "Chocolat", hex: "#4a2e2b", images: ["/images/products/5920444523429433352_121.jpg"] },
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    material: "Coton stretch 300gsm (98% coton, 2% élasthanne)",
    careInstructions: "Lavage à 30°C sur l'envers",
    features: ["Coupe ajustée", "Poche zippée arrière", "Logo EDF tissé"],
    stock: { S: 10, M: 15, L: 15, XL: 10, XXL: 5 },
    isNew: true,
    isFeatured: true,
    isLimited: false,
    tags: ["jogger", "chocolat", "forge-origin"],
    rating: "4.70",
    reviewCount: 89,
    sortOrder: 3,
  },
];
