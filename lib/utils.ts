// ─────────────────────────────────────────────────────────
// Utility Functions
// Small reusable helpers used across the project
// ─────────────────────────────────────────────────────────


// ── Format Price ─────────────────────────────────────────
// Converts a raw number into a readable KES price string
//
// Usage:
//   formatPrice(5600)        → "KES 5,600"
//   formatPrice("5600")      → "KES 5,600"
//   formatPrice(5600, "USD") → "USD 5,600"
//
export function formatPrice(
  amount: number | string,
  currency = "KES"
): string {
  const num = typeof amount === "string" ? parseFloat(amount) : amount;
  return `${currency} ${num.toLocaleString("en-KE", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}


// ── Parse Price ───────────────────────────────────────────
// Converts a WooCommerce price string into a plain number
// WooCommerce returns prices as strings e.g. "5600.00"
// We need numbers for maths in the cart
//
// Usage:
//   parsePrice("5600.00") → 5600
//   parsePrice("")        → 0
//
export function parsePrice(price: string): number {
  return parseFloat(price) || 0;
}


// ── Truncate Text ─────────────────────────────────────────
// Shortens long text and adds "…" at the end
// Used on product cards where description space is limited
//
// Usage:
//   truncate("This is a very long description", 20) → "This is a very long…"
//
export function truncate(text: string, length = 100): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trimEnd() + "…";
}


// ── Strip HTML ────────────────────────────────────────────
// Removes HTML tags from WooCommerce product descriptions
// WooCommerce stores descriptions as HTML e.g. "<p>Great hoodie</p>"
// We need plain text in some places like meta descriptions
//
// Usage:
//   stripHtml("<p>Great <strong>hoodie</strong></p>") → "Great hoodie"
//
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, "");
}


// ── Product URL ───────────────────────────────────────────
// Builds the internal URL for a product page
// Keeps URL structure consistent across the whole app
//
// Usage:
//   productUrl("drift-hoodie") → "/product/drift-hoodie"
//
export function productUrl(slug: string): string {
  return `/product/${slug}`;
}


// ── Category URL ─────────────────────────────────────────
// Builds the URL for a shop category page
//
// Usage:
//   categoryUrl("men") → "/shop?category=men"
//
export function categoryUrl(slug: string): string {
  return `/shop?category=${slug}`;
}


// ── Get Product Image ─────────────────────────────────────
// Safely gets the first image from a WooCommerce product
// Returns a fallback if the product has no images
//
// Usage:
//   getProductImage(product.images) → "https://..."
//   getProductImage([])             → "/images/placeholder.jpg"
//
export function getProductImage(
  images: { src: string }[],
  fallback = "/images/placeholder.jpg"
): string {
  return images?.[0]?.src ?? fallback;
}


// ── Class Names ───────────────────────────────────────────
// Merges class names together, filtering out falsy values
// Useful for conditional classes on components
//
// Usage:
//   cn("btn-primary", isActive && "opacity-50") → "btn-primary opacity-50"
//   cn("btn-primary", false)                    → "btn-primary"
//
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}