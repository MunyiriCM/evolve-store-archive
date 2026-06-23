/**
 * GET /api/products/[slug]
 * GET /api/products/[slug]/variations
 * GET /api/products/[slug]/related
 * ─────────────────────────────────────────────────────────
 * Fetches a single product by slug, its variations,
 * or its related products.
 */

import { NextRequest, NextResponse } from "next/server";

const BASE_URL = process.env.NEXT_PUBLIC_WC_URL ?? "";
const KEY      = process.env.WC_CONSUMER_KEY    ?? "";
const SECRET   = process.env.WC_CONSUMER_SECRET ?? "";

function wcUrl(endpoint: string) {
  const url = new URL(`${BASE_URL}/wp-json/wc/v3/${endpoint}`);
  url.searchParams.set("consumer_key",    KEY);
  url.searchParams.set("consumer_secret", SECRET);
  return url.toString();
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ slug: string[] }> }
) {
  // params.slug is an array because this is a catch-all route
  // /api/products/drift-hoodie          → slug = ["drift-hoodie"]
  // /api/products/drift-hoodie/variations → slug = ["drift-hoodie", "variations"]
  // /api/products/drift-hoodie/related    → slug = ["drift-hoodie", "related"]
  const { slug } = await params;
  const [productSlug, subRoute] = slug;

  try {
    // Step 1: Get the product by slug to find its ID
    const productRes = await fetch(
      wcUrl(`products?slug=${productSlug}&status=publish`),
      { next: { revalidate: 60 } }
    );

    if (!productRes.ok) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    const products = await productRes.json();
    const product  = products[0];

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    // Step 2: Return what was requested
    if (subRoute === "variations") {
      // Fetch all variations for this product
      const varRes = await fetch(
        wcUrl(`products/${product.id}/variations?per_page=100`),
        { next: { revalidate: 60 } }
      );
      const variations = await varRes.json();
      return NextResponse.json(variations);
    }

    if (subRoute === "related") {
      // Fetch related products using WooCommerce related IDs
      const relatedIds: number[] = product.related_ids?.slice(0, 4) ?? [];
      if (relatedIds.length === 0) {
        // Fall back to products in the same category
        const catId = product.categories?.[0]?.id;
        if (catId) {
          const catRes = await fetch(
            wcUrl(`products?category=${catId}&per_page=5&exclude=${product.id}`),
            { next: { revalidate: 60 } }
          );
          const catProducts = await catRes.json();
          return NextResponse.json(catProducts.slice(0, 4));
        }
        return NextResponse.json([]);
      }

      // Fetch each related product in parallel
      const relatedProducts = await Promise.all(
        relatedIds.map((id) =>
          fetch(wcUrl(`products/${id}`), { next: { revalidate: 60 } })
            .then((r) => r.json())
            .catch(() => null)
        )
      );

      return NextResponse.json(relatedProducts.filter(Boolean));
    }

    // Default — return the full product object
    return NextResponse.json(product, {
      headers: { "Cache-Control": "s-maxage=60, stale-while-revalidate" },
    });

  } catch (error) {
    console.error("Product API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch product" },
      { status: 500 }
    );
  }
}
