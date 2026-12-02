import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Email invalide" },
        { status: 400 }
      );
    }

    await db
      .insert(newsletterSubscribers)
      .values({ id: `sub-${Date.now()}`, email })
      .onConflictDoNothing();

    return NextResponse.json({
      success: true,
      message: "Bienvenue dans la tribu EDF 🔥",
    });
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json(
      { error: "Failed to subscribe" },
      { status: 500 }
    );
  }
}