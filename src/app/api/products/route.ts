import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq, and, ilike, sql, desc, asc } from "drizzle-orm";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const collection = searchParams.get("collection");
    const search = searchParams.get("search");
    const filter = searchParams.get("filter"); // new, featured, limited
    const sort = searchParams.get("sort"); // price-asc, price-desc, newest
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");
    const offset = (page - 1) * limit;

    // Build conditions
    const conditions = [eq(products.isActive, true)];

    if (filter === "new") conditions.push(eq(products.isNew, true));
    if (filter === "featured") conditions.push(eq(products.isFeatured, true));
    if (filter === "limited") conditions.push(eq(products.isLimited, true));

    // Order
    const orderBy =
      sort === "price-asc"
        ? asc(products.price)
        : sort === "price-desc"
          ? desc(products.price)
          : sort === "newest"
            ? desc(products.createdAt)
            : asc(products.sortOrder);

    const results = await db
      .select()
      .from(products)
      .where(and(...conditions))
      .orderBy(orderBy)
      .limit(limit)
      .offset(offset);

    // Format prices
    const formatted = results.map((p) => ({
      ...p,
      price: Number(p.price),
      compareAtPrice: p.compareAtPrice ? Number(p.compareAtPrice) : null,
    }));

    return NextResponse.json({ products: formatted, page, limit });
  } catch (error) {
    console.error("Products API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}