/**
 * GET /api/categories
 * ─────────────────────────────────────────────────────────
 * Returns all WooCommerce product categories.
 * Used by the shop sidebar and homepage category grid.
 */

import { NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_WC_URL ?? "";
const KEY      = process.env.WC_CONSUMER_KEY    ?? "";
const SECRET   = process.env.WC_CONSUMER_SECRET ?? "";

export async function GET() {
  try {
    const url = new URL(`${BASE_URL}/wp-json/wc/v3/products/categories`);
    url.searchParams.set("consumer_key",    KEY);
    url.searchParams.set("consumer_secret", SECRET);
    url.searchParams.set("per_page",        "50");
    url.searchParams.set("hide_empty",      "true");
    url.searchParams.set("orderby",         "count");
    url.searchParams.set("order",           "desc");

    const res = await fetch(url.toString(), {
      next: { revalidate: 300 }, // Cache categories for 5 minutes
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `WooCommerce error: ${res.status}` },
        { status: res.status }
      );
    }

    const categories = await res.json();

    // Filter out the default "Uncategorized" category
    const filtered = categories.filter(
      (cat: { slug: string }) => cat.slug !== "uncategorized"
    );

    return NextResponse.json(filtered, {
      headers: { "Cache-Control": "s-maxage=300, stale-while-revalidate" },
    });

  } catch (error) {
    console.error("Categories API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch categories" },
      { status: 500 }
    );
  }
}
