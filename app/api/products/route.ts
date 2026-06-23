/**
 * GET /api/products
 * ─────────────────────────────────────────────────────────
 * Proxies requests to WooCommerce products endpoint.
 * Keeps the API keys on the server — never exposed to the browser.
 *
 * Accepts these query params:
 *   per_page   — number of products to return (default 24)
 *   category   — category ID to filter by
 *   tag        — tag slug to filter by
 *   orderby    — sort field (menu_order, date, price, title)
 *   order      — asc or desc
 *   featured   — true to get featured products only
 *   page       — page number for pagination
 */

import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_WC_URL    ?? "";
const KEY      = process.env.WC_CONSUMER_KEY       ?? "";
const SECRET   = process.env.WC_CONSUMER_SECRET    ?? "";

export async function GET(request: NextRequest) {
  try {
    // Forward all query params from the frontend to WooCommerce
    const incoming = request.nextUrl.searchParams;
    const url      = new URL(`${BASE_URL}/wp-json/wc/v3/products`);

    // Add auth
    url.searchParams.set("consumer_key",    KEY);
    url.searchParams.set("consumer_secret", SECRET);

    // Add defaults
    url.searchParams.set("status",   "publish");
    url.searchParams.set("per_page", incoming.get("per_page") ?? "24");

    // Forward optional filters
    const forwardParams = [
      "category", "tag", "orderby", "order",
      "featured", "page", "slug", "search",
    ];
    forwardParams.forEach((param) => {
      const value = incoming.get(param);
      if (value) url.searchParams.set(param, value);
    });

    const res = await fetch(url.toString(), {
      next: { revalidate: 60 }, // Cache for 60 seconds
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `WooCommerce error: ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();

    // Forward the total count header so the frontend
    // knows how many products exist for pagination
    const total     = res.headers.get("X-WP-Total")      ?? "0";
    const totalPages = res.headers.get("X-WP-TotalPages") ?? "1";

    return NextResponse.json(data, {
      headers: {
        "X-WP-Total":       total,
        "X-WP-TotalPages":  totalPages,
        "Cache-Control":    "s-maxage=60, stale-while-revalidate",
      },
    });

  } catch (error) {
    console.error("Products API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}
