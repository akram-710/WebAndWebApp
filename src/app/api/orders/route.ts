import { NextResponse } from "next/server";
import { products } from "@/lib/catalog";

// POST /api/orders — mock workflow endpoint only. Add authenticated customer identity, persistent storage,
// server-side price verification, inventory rules, and Stripe Checkout before processing real payments.
export async function POST(request: Request) {
  try {
    const body = await request.json() as { email?: unknown; items?: unknown };
    if (typeof body.email !== "string" || !/^\S+@\S+\.\S+$/.test(body.email) || !Array.isArray(body.items) || body.items.length < 1 || body.items.length > 30 || !body.items.every((id) => typeof id === "string" && products.some((p) => p.id === id))) {
      return NextResponse.json({ error: "Invalid order details" }, { status: 400 });
    }
    const orderItems = (body.items as string[]).map((id) => products.find((p) => p.id === id)!);
    return NextResponse.json({ orderId: crypto.randomUUID(), status: "preview", currency: "USD", total: orderItems.reduce((sum, product) => sum + product.price, 0), itemCount: orderItems.length }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
