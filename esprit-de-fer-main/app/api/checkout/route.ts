import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders, products } from "@/db/schema";
import { eq } from "drizzle-orm";
import { generateOrderNumber, calculateShipping } from "@/lib/utils";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      email,
      phone,
      items,
      shippingAddress,
      paymentMethod,
      promoCode,
    } = body;

    if (!email || !items?.length || !shippingAddress || !paymentMethod) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Calculate totals
    let subtotal = 0;
    for (const item of items) {
      const [product] = await db
        .select()
        .from(products)
        .where(eq(products.id, item.productId))
        .limit(1);
      if (product) {
        subtotal += Number(product.price) * item.quantity;
      }
    }

    const shippingCost = calculateShipping(shippingAddress.region || "dakar");
    const total = subtotal + shippingCost;

    const orderNumber = generateOrderNumber();
    const orderId = `order-${Date.now()}`;

    const [order] = await db
      .insert(orders)
      .values({
        id: orderId,
        orderNumber,
        email,
        phone,
        items: items.map((item: { productId: string; name: string; size: string; color: string; price: number; quantity: number; image: string }) => ({
          productId: item.productId,
          name: item.name,
          size: item.size,
          color: item.color,
          price: item.price,
          quantity: item.quantity,
          image: item.image || "",
        })),
        subtotal: String(subtotal),
        shippingCost: String(shippingCost),
        total: String(total),
        shippingAddress,
        paymentMethod,
        paymentStatus: paymentMethod === "cod" ? "pending" : "awaiting",
        status: "pending",
        promoCode: promoCode || null,
      })
      .returning();

    // For Wave / Orange Money, return payment URL (mock for now)
    const paymentUrl =
      paymentMethod === "wave" || paymentMethod === "orange_money"
        ? `https://payment-gateway.example.com/pay/${order.orderNumber}`
        : null;

    return NextResponse.json({
      success: true,
      order: {
        id: order.id,
        orderNumber: order.orderNumber,
        total: Number(order.total),
        shippingCost: Number(order.shippingCost),
        paymentMethod: order.paymentMethod,
        paymentUrl,
      },
    });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}