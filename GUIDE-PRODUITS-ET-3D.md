# 🔥 ESPRIT DE FER — Guide Produits & Modèles 3D

## 1. Ajouter un nouveau produit

### Étape 1 : Préparer les données
Créez une entrée dans `src/lib/products-data.ts` :

```typescript
{
  id: "prod-013",                    // ID unique, incrémentez
  name: "Nouveau Produit",           // Nom fort, court
  slug: "nouveau-produit",           // URL-friendly, sans accents
  shortDescription: "Description courte (60-80 caractères).",
  description: "Description complète (100-200 mots)...",
  price: 25000,                      // Prix en FCFA
  compareAtPrice: 30000,             // Prix barré (optionnel)
  categorySlug: "hoodies",           // Doit correspondre à un slug existant
  collectionSlug: "forge-origin",    // Doit correspondre à un slug existant
  images: [
    "/images/products/mon-produit-1.jpg",
    "/images/products/mon-produit-2.jpg",
  ],
  model3dUrl: "/models/mon-produit.glb",  // Optionnel
  colors: [
    { name: "Noir", hex: "#0a0a0a", images: ["/images/products/mon-produit-noir.jpg"] },
    { name: "Gris", hex: "#3a3a3a", images: ["/images/products/mon-produit-gris.jpg"] },
  ],
  sizes: ["S", "M", "L", "XL", "XXL"],
  material: "100% coton 300gsm",
  careInstructions: "Lavage à 30°C",
  features: ["Feature 1", "Feature 2"],
  stock: { S: 10, M: 20, L: 25, XL: 15, XXL: 5 },
  isNew: true,
  isFeatured: false,
  isLimited: false,
  tags: ["nouveau", "unisexe"],
  rating: "0.00",
  reviewCount: 0,
  sortOrder: 13,
}
```

### Étape 2 : Placer les images
Mettez vos images dans `public/images/products/` :
- Format : **WebP** (préféré) ou JPG
- Taille principale : **1200 x 1600px** (ratio 3:4)
- Taille miniature : **600 x 800px**
- Poids cible : **< 150 KB** par image
- Nommez : `slug-produit-couleur-numero.webp`

### Étape 3 : Redémarrer et seeder
```bash
# Ajouter le produit, puis :
curl http://localhost:3000/api/seed
```

---

## 2. Ajouter un modèle 3D

### Formats acceptés
- **glTF / GLB** (recommandé) — compressé avec Draco
- Poids max cible : **< 3 Mo** par modèle
- Textures : intégrées dans le GLB ou en fichiers séparés

### Préparer le modèle
1. **Créez ou achetez** un modèle 3D du vêtement
2. **Compressez avec Draco** :
   ```bash
   # Avec gltf-pipeline
   npx gltf-pipeline -i model.gltf -o model.glb --draco.compressionLevel 7
   ```
3. **Placez le fichier** dans `public/models/`
4. **Créez une image poster** (capture du modèle) dans `public/images/products/`

### Associer au produit
Dans `products-data.ts`, ajoutez :
```typescript
{
  model3dUrl: "/models/forge-hoodie.glb",
  // ...autres champs
}
```

### Spécifications techniques du viewer 3D
Pour intégrer React Three Fiber :

```bash
npm install three @react-three/fiber @react-three/drei
```

Composant de base (`src/components/ProductViewer3D.tsx`) :
```tsx
"use client";
import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment } from "@react-three/drei";

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

export default function ProductViewer3D({ modelUrl, posterUrl }: {
  modelUrl: string;
  posterUrl?: string;
}) {
  return (
    <div className="aspect-[3/4] bg-forge-graphite">
      <Canvas camera={{ position: [0, 0, 2.5] }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <Suspense fallback={null}>
          <Model url={modelUrl} />
          <Environment preset="studio" />
        </Suspense>
        <OrbitControls enableZoom enablePan={false} />
      </Canvas>
    </div>
  );
}
```

---

## 3. Fichiers à fournir

### Images produits (priorité haute)
| Fichier | Taille | Format | Quantité |
|---------|--------|--------|----------|
| Photo principale | 1200×1600px | WebP | 1 par produit |
| Photos secondaires | 1200×1600px | WebP | 2-3 par produit |
| Photos par couleur | 1200×1600px | WebP | 1-2 par couleur |

### Modèles 3D (optionnel mais recommandé)
| Fichier | Poids max | Format | Quantité |
|---------|-----------|--------|----------|
| Modèle hoodie | < 3 Mo | GLB/Draco | 1 |
| Modèle veste | < 3 Mo | GLB/Draco | 1 |

### Médias marque
| Fichier | Spécification |
|---------|---------------|
| Logo SVG | Vectoriel, monochrome + version couleur |
| Monogramme EDF | SVG, fond transparent |
| Vidéo hero | 1920×1080, < 10 Mo, WebM/MP4 |
| Images lookbook | 1600×2000px, WebP |

### Clés API
| Service | Variable .env |
|---------|---------------|
| Wave API | `WAVE_API_KEY` |
| Orange Money | `ORANGE_MONEY_*` |
| CinetPay / PayDunya | `CINETPAY_API_KEY` / `PAYDUNYA_*` |
| WhatsApp Business | `NEXT_PUBLIC_WHATSAPP_NUMBER` |
| Google Analytics | `NEXT_PUBLIC_GA_ID` |

---

## 4. Structure des dossiers

```
public/
├── images/
│   ├── products/          ← Photos produits
│   ├── lookbook/          ← Photos lookbook
│   ├── collections/       ← Bannières collections
│   └── brand/             ← Logo, monogramme, favicon
├── models/                ← Modèles 3D GLB
└── videos/                ← Vidéos hero, brand
```