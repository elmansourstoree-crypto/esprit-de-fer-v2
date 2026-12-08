import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products, reviews, categories, collections } from "@/db/schema";
import { eq, and } from "drizzle-orm";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;

    const [product] = await db
      .select()
      .from(products)
      .where(eq(products.slug, slug))
      .limit(1);

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    const [category] = product.categoryId
      ? await db
          .select()
          .from(categories)
          .where(eq(categories.id, product.categoryId))
          .limit(1)
      : [null];

    const [collection] = product.collectionId
      ? await db
          .select()
          .from(collections)
          .where(eq(collections.id, product.collectionId))
          .limit(1)
      : [null];

    const productReviews = await db
      .select()
      .from(reviews)
      .where(eq(reviews.productId, product.id));

    const related = product.categoryId
      ? await db
          .select()
          .from(products)
          .where(
            and(eq(products.isActive, true), eq(products.categoryId, product.categoryId))
          )
          .limit(4)
      : [];

    return NextResponse.json({
      product: {
        ...product,
        price: Number(product.price),
        compareAtPrice: product.compareAtPrice
          ? Number(product.compareAtPrice)
          : null,
      },
      category,
      collection,
      reviews: productReviews,
      related: related.map((p) => ({
        ...p,
        price: Number(p.price),
        compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : null,
      })),
    });
  } catch (error) {
    console.error("Product API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}