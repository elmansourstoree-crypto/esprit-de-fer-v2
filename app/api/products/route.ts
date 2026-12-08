import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { products } from "@/db/schema";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const allProducts = await db.select().from(products);
    return NextResponse.json({ products: allProducts });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    if (!body.name || !body.price) {
      return NextResponse.json(
        { error: "Nom et prix requis" },
        { status: 400 }
      );
    }
    if (!body.id) body.id = `prod-${Date.now()}`;
    await db.insert(products).values(body);
    return NextResponse.json({ success: true, message: "Produit créé" });
  } catch (error) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
