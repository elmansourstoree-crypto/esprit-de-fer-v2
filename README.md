# 🔥 ESPRIT DE FER — E-Commerce Platform

> **« Forgé, pas fabriqué. »**

Plateforme e-commerce complète pour la marque de streetwear/sportswear premium **ESPRIT DE FER**, forgée au Sénégal.

## 🚀 Stack Technique

| Technologie | Rôle |
|-------------|------|
| **Next.js 16** (App Router) | Framework React full-stack |
| **TypeScript** | Typage statique |
| **Tailwind CSS 4** | Styling utility-first |
| **Drizzle ORM** | ORM PostgreSQL type-safe |
| **PostgreSQL** | Base de données |
| **Framer Motion** | Animations performantes |
| **Zustand** | State management (panier, favoris) |
| **Lucide React** | Iconographie |

## 📦 Installation & Démarrage

```bash
# Installer les dépendances
npm install

# Configurer la base de données
echo "DATABASE_URL=postgresql://postgres:postgres@127.0.0.1:5432/app_db" > .env

# Pousser le schéma
npx drizzle-kit push

# Lancer en développement
npm run dev

# Build production
npm run build
npm start

# Seed la base de données (appeler l'endpoint)
curl http://localhost:3000/api/seed
```

## 🗂 Structure du Projet

```
src/
├── app/
│   ├── page.tsx                    # Accueil
│   ├── layout.tsx                  # Layout racine
│   ├── globals.css                 # Design system complet
│   ├── boutique/page.tsx           # Catalogue avec filtres
│   ├── produit/[slug]/page.tsx     # Fiche produit
│   ├── checkout/page.tsx           # Checkout complet
│   ├── collections/page.tsx        # Collections
│   ├── lookbook/page.tsx           # Lookbook visuel
│   ├── notre-esprit/page.tsx       # Page marque
│   ├── contact/page.tsx            # Contact
│   ├── faq/page.tsx                # FAQ accordion
│   ├── favoris/page.tsx            # Liste d'envies
│   ├── cgv/page.tsx                # CGV
│   ├── confidentialite/page.tsx    # Politique de confidentialité
│   ├── livraison/page.tsx          # Livraison & retours
│   ├── admin/page.tsx              # Dashboard admin
│   └── api/
│       ├── health/route.ts         # Healthcheck
│       ├── seed/route.ts           # Seed database
│       ├── products/route.ts       # API produits
│       ├── products/[slug]/route.ts # API produit unique
│       ├── checkout/route.ts       # API commande
│       ├── newsletter/route.ts     # API newsletter
│       └── promo/route.ts          # API codes promo
├── components/
│   ├── Navbar.tsx                  # Navigation responsive
│   ├── Footer.tsx                  # Pied de page
│   ├── Hero.tsx                    # Hero section immersive
│   ├── ProductCard.tsx             # Carte produit animée
│   ├── CartDrawer.tsx              # Panier latéral
│   ├── WhatsAppButton.tsx          # Bouton WhatsApp flottant
│   ├── FeaturedProducts.tsx        # Produits phares
│   ├── CollectionsShowcase.tsx     # Section collections
│   ├── ManifestSection.tsx         # Manifeste de marque
│   ├── ReviewsSection.tsx          # Avis clients
│   ├── LookbookSection.tsx         # Lookbook horizontal
│   └── NewsletterSection.tsx       # Inscription newsletter
├── db/
│   ├── index.ts                    # Connexion PostgreSQL
│   └── schema.ts                   # Schéma Drizzle (12 tables)
└── lib/
    ├── store.ts                    # Zustand stores (cart, wishlist, UI)
    ├── utils.ts                    # Utilitaires (prix, shipping, WhatsApp)
    └── products-data.ts            # Catalogue de 12 produits
```

## 🛍 Catalogue (12 Produits)

| Produit | Catégorie | Prix FCFA | Spécial |
|---------|-----------|-----------|---------|
| Forge Hoodie | Hoodies | 32 000 | Bestseller |
| Acier Tee | T-Shirts | 16 000 | Bestseller |
| Résilience Jogger | Joggers | 24 000 | Bestseller |
| Titane Veste | Vestes | 42 000 | Nouveau |
| Braise Hoodie | Hoodies | 35 000 | **Édition limitée** |
| Enclume Tee | T-Shirts | 18 000 | Graphique |
| Tranche Short | Shorts | 15 000 | Technique |
| Voltage Casquette | Accessoires | 9 000 | Classique |
| Enfer Bonnet | Accessoires | 8 000 | Hiver |
| Forge Sac | Sacs | 25 000 | Nouveau |
| Tempeste Coupe-Vent | Vestes | 38 000 | Nouveau |
| Héritage Tee | T-Shirts | 15 000 | **Capsule limitée** |

## 💳 Paiements (Sénégal)

- **Wave** — Paiement instantané
- **Orange Money** — Mobile money
- **Carte bancaire** — Visa / Mastercard via CinetPay/PayDunya
- **Paiement à la livraison** — Dakar uniquement

## 📱 WhatsApp Commerce

Bouton flottant + « Commander sur WhatsApp » sur chaque fiche produit avec message pré-rempli.

## 🎨 Design System

| Token | Valeur | Usage |
|-------|--------|-------|
| `forge-black` | #0a0a0a | Fond principal |
| `ember` | #e85d2a | Accent / CTA |
| `ember-glow` | #ff6b35 | Effets lumineux |
| `forge-cream` | #e8e0d5 | Texte inversé |

## 📄 Documentation

- **[GUIDE-PRODUITS-ET-3D.md](./GUIDE-PRODUITS-ET-3D.md)** — Comment ajouter des produits et modèles 3D
- **[LIVRABLES.md](./LIVRABLES.md)** — Liste complète des fichiers à fournir
- **[JUSTIFICATION-PRIX.md](./JUSTIFICATION-PRIX.md)** — Justification détaillée de la grille tarifaire

## 🔐 Admin

Dashboard accessible à `/admin` (mot de passe démo : `edf2025`).

---

**ESPRIT DE FER** — Forgé au Sénégal 🇸🇳 pour le monde entier.