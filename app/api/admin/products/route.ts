import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/db";
import { products } from "@/db/schema";
import { eq, desc } from "drizzle-orm";

async function isAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get("edf_admin_session")?.value === "edf_authenticated_admin_v1";
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  try {
    const list = await db
      .select()
      .from(products)
      .orderBy(desc(products.createdAt));
    return NextResponse.json({ products: list });
  } catch (error) {
    console.error("GET /api/admin/products error:", error);
    return NextResponse.json(
      { error: "Erreur lors du chargement des produits" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const id = body.id || `prod_${Date.now()}`;
    const slug =
      body.slug ||
      String(body.name || "produit")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const [created] = await db
      .insert(products)
      .values({
        id,
        name: body.name,
        slug,
        description: body.description || "",
        shortDescription: body.shortDescription || null,
        price: String(body.price || "0"),
        compareAtPrice: body.compareAtPrice ? String(body.compareAtPrice) : null,
        images: Array.isArray(body.images) ? body.images : [],
        sizes: Array.isArray(body.sizes) ? body.sizes : ["S", "M", "L", "XL"],
        material: body.material || null,
        isNew: Boolean(body.isNew),
        isFeatured: Boolean(body.isFeatured),
        isLimited: Boolean(body.isLimited),
        isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
        stock: body.stock || { S: 10, M: 10, L: 10, XL: 10 },
      })
      .returning();

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/admin/products error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la création du produit" },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.id) {
      return NextResponse.json({ error: "ID requis" }, { status: 400 });
    }

    const updateData: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (body.name !== undefined) updateData.name = body.name;
    if (body.description !== undefined) updateData.description = body.description;
    if (body.price !== undefined) updateData.price = String(body.price);
    if (body.compareAtPrice !== undefined)
      updateData.compareAtPrice = body.compareAtPrice ? String(body.compareAtPrice) : null;
    if (body.isActive !== undefined) updateData.isActive = Boolean(body.isActive);
    if (body.isNew !== undefined) updateData.isNew = Boolean(body.isNew);
    if (body.isFeatured !== undefined) updateData.isFeatured = Boolean(body.isFeatured);
    if (body.isLimited !== undefined) updateData.isLimited = Boolean(body.isLimited);
    if (body.images !== undefined) updateData.images = body.images;
    if (body.stock !== undefined) updateData.stock = body.stock;

    const [updated] = await db
      .update(products)
      .set(updateData)
      .where(eq(products.id, body.id))
      .returning();

    return NextResponse.json({ product: updated });
  } catch (error) {
    console.error("PATCH /api/admin/products error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "ID requis" }, { status: 400 });
    }

    await db.delete(products).where(eq(products.id, id));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/admin/products error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la suppression" },
      { status: 500 }
    );
  }
}
