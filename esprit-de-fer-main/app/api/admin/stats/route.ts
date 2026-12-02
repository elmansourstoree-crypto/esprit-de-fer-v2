import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { db } from "@/db";
import { products } from "@/db/schema";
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
    const allProducts = await db.select().from(products);
    const activeProducts = allProducts.filter((p) => p.isActive).length;

    let ordersCount = 0;
    let totalRevenue = 0;
    let customersCount = 0;

    try {
      const ordersRes = await db.execute(
        sql`SELECT COUNT(*)::int as count, COALESCE(SUM(total), 0)::numeric as revenue FROM orders`
      );
      if (ordersRes.rows?.[0]) {
        ordersCount = Number(ordersRes.rows[0].count || 0);
        totalRevenue = Number(ordersRes.rows[0].revenue || 0);
      }
    } catch {
      // orders table may not exist or be empty
    }

    try {
      const custRes = await db.execute(
        sql`SELECT COUNT(*)::int as count FROM customers`
      );
      if (custRes.rows?.[0]) {
        customersCount = Number(custRes.rows[0].count || 0);
      }
    } catch {
      // customers table may not exist or be empty
    }

    return NextResponse.json({
      totalRevenue,
      ordersCount,
      activeProducts,
      totalProducts: allProducts.length,
      customersCount,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      { error: "Erreur lors du chargement des statistiques" },
      { status: 500 }
    );
  }
}
