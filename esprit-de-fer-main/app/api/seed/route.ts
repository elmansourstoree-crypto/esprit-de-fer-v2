import { NextResponse } from "next/server";
import { db } from "@/db";
import {
  categories,
  collections,
  products,
  reviews,
} from "@/db/schema";
import { PRODUCTS, CATEGORIES, COLLECTIONS } from "@/lib/products-data";

export async function GET() {
  try {
    // ── Vider la base pour réinitialiser proprement ──────
    await db.delete(reviews);
    await db.delete(products);
    await db.delete(categories);
    await db.delete(collections);

    // ── Seed Categories ──────────────────────────────────
    for (const cat of CATEGORIES) {
      await db
        .insert(categories)
        .values({
          id: `cat-${cat.slug}`,
          name: cat.name,
          slug: cat.slug,
          sortOrder: cat.sortOrder,
        });
    }

    // ── Seed Collections ─────────────────────────────────
    for (const col of COLLECTIONS) {
      await db
        .insert(collections)
        .values({
          id: `col-${col.slug}`,
          name: col.name,
          slug: col.slug,
          description: col.description,
          season: col.season,
        });
    }

    // ── Seed Products ────────────────────────────────────
    for (const p of PRODUCTS) {
      await db
        .insert(products)
        .values({
          id: p.id,
          name: p.name,
          slug: p.slug,
          description: p.description,
          shortDescription: p.shortDescription,
          price: String(p.price),
          compareAtPrice: p.compareAtPrice ? String(p.compareAtPrice) : null,
          categoryId: `cat-${p.categorySlug}`,
          collectionId: `col-${p.collectionSlug}`,
          images: p.images,
          colors: p.colors,
          sizes: p.sizes,
          material: p.material,
          careInstructions: p.careInstructions,
          features: p.features,
          stock: p.stock,
          isNew: p.isNew,
          isFeatured: p.isFeatured,
          isLimited: p.isLimited,
          tags: p.tags,
          rating: p.rating,
          reviewCount: p.reviewCount,
          sortOrder: p.sortOrder,
        });
    }

    // ── Seed Sample Reviews ──────────────────────────────
    const sampleReviews = [
      {
        id: "rev-001",
        productId: "prod-001",
        authorName: "Mamadou D.",
        rating: 5,
        title: "Qualité exceptionnelle",
        comment:
          "Le hoodie le plus lourd et confortable que j'ai jamais porté. La coupe oversize est parfaite. Ça sent la qualité à chaque couture.",
        isVerified: true,
      },
      {
        id: "rev-002",
        productId: "prod-002",
        authorName: "Fatou S.",
        rating: 5,
        title: "Mon tee-shirt préféré",
        comment:
          "Après 20 lavages, il est toujours comme neuf. Le coton est incroyablement doux mais structuré. Je recommande à 100%.",
        isVerified: true,
      },
      {
        id: "rev-003",
        productId: "prod-001",
        authorName: "Ibrahima N.",
        rating: 4,
        title: "Top qualité",
        comment:
          "Super hoodie, très bien fini. Taille un peu grand pour moi la première fois mais c'est la coupe oversize. Très content !",
        isVerified: true,
      },
      {
        id: "rev-004",
        productId: "prod-004",
        authorName: "Awa B.",
        rating: 5,
        title: "Veste incroyable",
        comment:
          "Légère mais solide. J'ai couru sous la pluie à Dakar et j'étais sèche. Le logo réfléchissant au dos est un détail fou.",
        isVerified: true,
      },
      {
        id: "rev-005",
        productId: "prod-005",
        authorName: "Cheikh M.",
        rating: 5,
        title: "Collector !",
        comment:
          "J'ai eu le numéro 47/200. Le hoodie est magnifique, les détails orange braise sont sublimes. Pièce rare, valeur sûre.",
        isVerified: true,
      },
    ];

    for (const r of sampleReviews) {
      await db
        .insert(reviews)
        .values({
          id: r.id,
          productId: r.productId,
          authorName: r.authorName,
          rating: r.rating,
          title: r.title,
          comment: r.comment,
          isVerified: r.isVerified,
          isApproved: true,
        });
    }

    return NextResponse.json({
      success: true,
      message: "Database successfully re-seeded with new images!",
      counts: {
        categories: CATEGORIES.length,
        collections: COLLECTIONS.length,
        products: PRODUCTS.length,
        reviews: sampleReviews.length,
      },
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { success: false, error: String(error) },
      { status: 500 }
    );
  }
}
