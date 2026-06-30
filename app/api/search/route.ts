/**
 * GET /api/search?q=hoodie
 * ─────────────────────────────────────────────────────────
 * Searches WooCommerce products by name, description and SKU.
 * Returns matching products sorted by relevance.
 */

import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_WC_URL ?? "";
const KEY      = process.env.WC_CONSUMER_KEY    ?? "";
const SECRET   = process.env.WC_CONSUMER_SECRET ?? "";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.trim();

  if (!query || query.length < 2) {
    return NextResponse.json(
      { error: "Search query must be at least 2 characters" },
      { status: 400 }
    );
  }

  try {
    const url = new URL(`${BASE_URL}/wp-json/wc/v3/products`);
    url.searchParams.set("consumer_key",    KEY);
    url.searchParams.set("consumer_secret", SECRET);
    url.searchParams.set("search",          query);
    url.searchParams.set("status",          "publish");
    url.searchParams.set("per_page",        "20");

    const res = await fetch(url.toString(), {
      next: { revalidate: 30 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: "Search unavailable" },
        { status: res.status }
      );
    }

    const products = await res.json();
    return NextResponse.json(products);

  } catch (error) {
    console.error("Search API error:", error);
    return NextResponse.json(
      { error: "Search failed" },
      { status: 500 }
    );
  }
}
