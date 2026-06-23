/**
 * GET /api/coupons/[code]
 * ─────────────────────────────────────────────────────────
 * Validates a coupon code against WooCommerce.
 * Called when customer clicks "Apply" on the cart page.
 *
 * Returns:
 *   { valid: true,  code, discount_type, amount, description }
 *   { valid: false, error: "Invalid or expired coupon" }
 */

import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_WC_URL ?? "";
const KEY      = process.env.WC_CONSUMER_KEY    ?? "";
const SECRET   = process.env.WC_CONSUMER_SECRET ?? "";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ code: string }> }
) {
  const { code } = await params;

  try {
    const url = new URL(`${BASE_URL}/wp-json/wc/v3/coupons`);
    url.searchParams.set("consumer_key",    KEY);
    url.searchParams.set("consumer_secret", SECRET);
    url.searchParams.set("code",            code.toLowerCase());

    const res = await fetch(url.toString(), {
      next: { revalidate: 0 }, // Never cache — always check live
    });

    if (!res.ok) {
      return NextResponse.json(
        { valid: false, error: "Could not validate coupon" },
        { status: 200 }
      );
    }

    const coupons = await res.json();

    if (!coupons || coupons.length === 0) {
      return NextResponse.json(
        { valid: false, error: "Invalid or expired coupon code" },
        { status: 200 }
      );
    }

    const coupon = coupons[0];

    // Check expiry date if set
    if (coupon.date_expires) {
      const expiry = new Date(coupon.date_expires);
      if (expiry < new Date()) {
        return NextResponse.json(
          { valid: false, error: "This coupon has expired" },
          { status: 200 }
        );
      }
    }

    // Check usage limit if set
    if (
      coupon.usage_limit &&
      coupon.usage_count >= coupon.usage_limit
    ) {
      return NextResponse.json(
        { valid: false, error: "This coupon has reached its usage limit" },
        { status: 200 }
      );
    }

    return NextResponse.json({
      valid:         true,
      code:          coupon.code,
      discount_type: coupon.discount_type, // percent, fixed_cart, fixed_product
      amount:        coupon.amount,         // e.g. "10" for 10% or KES 10
      description:   coupon.description    ?? "",
      minimum_amount: coupon.minimum_amount ?? "0",
    });

  } catch (error) {
    console.error("Coupon validation error:", error);
    // Fall through to offline validation below
    return NextResponse.json(
      { valid: false, error: "Could not validate coupon" },
      { status: 200 }
    );
  }
}
