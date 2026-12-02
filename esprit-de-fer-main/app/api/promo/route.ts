import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { promoCodes } from "@/db/schema";
import { eq, and, gt } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json();

    if (!code) {
      return NextResponse.json(
        { error: "Code promo requis" },
        { status: 400 }
      );
    }

    const [promo] = await db
      .select()
      .from(promoCodes)
      .where(
        and(
          eq(promoCodes.code, code.toUpperCase()),
          eq(promoCodes.isActive, true)
        )
      )
      .limit(1);

    if (!promo) {
      return NextResponse.json(
        { error: "Code promo invalide" },
        { status: 404 }
      );
    }

    // Check expiry
    if (promo.expiresAt && new Date(promo.expiresAt) < new Date()) {
      return NextResponse.json(
        { error: "Code promo expiré" },
        { status: 400 }
      );
    }

    // Check usage
    if (promo.maxUses && (promo.currentUses || 0) >= promo.maxUses) {
      return NextResponse.json(
        { error: "Code promo épuisé" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      promo: {
        code: promo.code,
        discountType: promo.discountType,
        discountValue: Number(promo.discountValue),
        minOrderAmount: promo.minOrderAmount
          ? Number(promo.minOrderAmount)
          : null,
      },
    });
  } catch (error) {
    console.error("Promo error:", error);
    return NextResponse.json(
      { error: "Failed to validate promo" },
      { status: 500 }
    );
  }
}