/**
 * POST /api/orders
 * ─────────────────────────────────────────────────────────
 * Creates a new order in WooCommerce.
 * Called from the checkout page when the customer
 * clicks "Place Order".
 *
 * Flow:
 * 1. Checkout page sends order data to this route
 * 2. This route forwards it to WooCommerce
 * 3. WooCommerce creates the order with status "pending"
 * 4. This route returns the order number to the frontend
 * 5. Pesapal sends an M-Pesa prompt to the customer
 * 6. Pesapal webhook updates the order to "processing"
 */

import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_WC_URL ?? "";
const KEY      = process.env.WC_CONSUMER_KEY    ?? "";
const SECRET   = process.env.WC_CONSUMER_SECRET ?? "";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Build the WooCommerce API URL with auth
    const url = new URL(`${BASE_URL}/wp-json/wc/v3/orders`);
    url.searchParams.set("consumer_key",    KEY);
    url.searchParams.set("consumer_secret", SECRET);

    const res = await fetch(url.toString(), {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(body),
    });

    if (!res.ok) {
      const error = await res.json().catch(() => ({}));
      console.error("WooCommerce order error:", error);
      return NextResponse.json(
        { error: `Failed to create order: ${res.status}` },
        { status: res.status }
      );
    }

    const order = await res.json();

    // Return just what the frontend needs
    return NextResponse.json({
      id:     order.id,
      number: order.number,
      status: order.status,
      total:  order.total,
    });

  } catch (error) {
    console.error("Orders API error:", error);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}

/**
 * GET /api/orders
 * Returns orders for a customer by email.
 * Used on the account dashboard orders tab.
 */
export async function GET(request: NextRequest) {
  try {
    const email = request.nextUrl.searchParams.get("email");
    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 });
    }

    const url = new URL(`${BASE_URL}/wp-json/wc/v3/orders`);
    url.searchParams.set("consumer_key",    KEY);
    url.searchParams.set("consumer_secret", SECRET);
    url.searchParams.set("search",          email);
    url.searchParams.set("per_page",        "20");

    const res = await fetch(url.toString(), {
      next: { revalidate: 30 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `WooCommerce error: ${res.status}` },
        { status: res.status }
      );
    }

    const orders = await res.json();
    return NextResponse.json(orders);

  } catch (error) {
    console.error("Orders GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}
