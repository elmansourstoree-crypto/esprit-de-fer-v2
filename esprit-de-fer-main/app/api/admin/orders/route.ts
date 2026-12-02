import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/db";
import { sql } from "drizzle-orm";

async function isAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get("edf_admin_session")?.value === "edf_authenticated_admin_v1";
}

export async function GET() {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  try {
    const res = await db.execute(
      sql`SELECT * FROM orders ORDER BY created_at DESC LIMIT 100`
    );
    return NextResponse.json({ orders: res.rows || [] });
  } catch {
    return NextResponse.json({ orders: [] });
  }
}

export async function PATCH(request: NextRequest) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  try {
    const body = await request.json();
    if (!body.id || !body.status) {
      return NextResponse.json(
        { error: "ID et statut requis" },
        { status: 400 }
      );
    }

    await db.execute(
      sql`UPDATE orders SET status = ${body.status} WHERE id = ${body.id}`
    );
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PATCH /api/admin/orders error:", error);
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour de la commande" },
      { status: 500 }
    );
  }
}
