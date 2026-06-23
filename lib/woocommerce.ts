/**
 * WooCommerce REST API Client
 * ─────────────────────────────────────────────────────────
 * All communication between the Next.js frontend and the
 * WooCommerce backend goes through this file.
 *
 * Environment variables needed in .env.local:
 *   NEXT_PUBLIC_WC_URL       = https://evolveke.com
 *   WC_CONSUMER_KEY          = ck_xxxxxxxxxxxxxxxx
 *   WC_CONSUMER_SECRET       = cs_xxxxxxxxxxxxxxxx
 *
 * Docs: https://woocommerce.github.io/woocommerce-rest-api-docs/
 */

import type {
  WCProduct,
  WCVariation,
  WCCategory,
  WCOrder,
} from "@/types/woocommerce";

// ── Config ────────────────────────────────────────────────
const BASE_URL = process.env.NEXT_PUBLIC_WC_URL    ?? "https://evolveke.com";
const KEY      = process.env.WC_CONSUMER_KEY       ?? "";
const SECRET   = process.env.WC_CONSUMER_SECRET    ?? "";

// ── URL Builder ───────────────────────────────────────────
// Appends auth credentials and any extra params to the URL.
// We use query-param auth (not HTTP Basic) because it works
// reliably across all hosting environments including Shujaa Host.
function buildUrl(
  endpoint: string,
  params: Record<string, string | number | boolean> = {}
): string {
  const url = new URL(`${BASE_URL}/wp-json/wc/v3/${endpoint}`);
  url.searchParams.set("consumer_key",    KEY);
  url.searchParams.set("consumer_secret", SECRET);
  Object.entries(params).forEach(([k, v]) =>
    url.searchParams.set(k, String(v))
  );
  return url.toString();
}

// ── Base Fetcher ──────────────────────────────────────────
// All API calls go through here.
// next: { revalidate: 60 } means Next.js caches the response
// for 60 seconds before fetching fresh data. This keeps the
// site fast without showing stale data for too long.
async function wcFetch<T>(
  endpoint: string,
  params?: Record<string, string | number | boolean>,
  options?: RequestInit
): Promise<T> {
  const res = await fetch(buildUrl(endpoint, params), {
    next: { revalidate: 60 },
    ...options,
  });

  if (!res.ok) {
    throw new Error(
      `WooCommerce API error on "${endpoint}": ${res.status} ${res.statusText}`
    );
  }

  return res.json() as Promise<T>;
}

// ─────────────────────────────────────────────────────────
// PRODUCTS
// ─────────────────────────────────────────────────────────

// Get all products — used on the shop page
// Accepts filter params like category, tag, per_page, page
// Example: getProducts({ category: "23", per_page: 12 })
export async function getProducts(
  params?: Record<string, string | number | boolean>
) {
  return wcFetch<WCProduct[]>("products", {
    per_page: 24,
    status:   "publish",
    ...params,
  });
}

// Get a single product by its WooCommerce ID
export async function getProduct(id: number) {
  return wcFetch<WCProduct>(`products/${id}`);
}

// Get a single product by its slug
// e.g. getProductBySlug("drift-hoodie")
// Used on the product page: /product/[slug]
export async function getProductBySlug(slug: string) {
  const products = await wcFetch<WCProduct[]>("products", {
    slug,
    status: "publish",
  });
  return products[0] ?? null;
}

// Get featured products — used on the homepage Best Sellers section
export async function getFeaturedProducts(limit = 4) {
  return wcFetch<WCProduct[]>("products", {
    featured:  true,
    per_page:  limit,
    status:    "publish",
  });
}

// Get products by tag — used for "New" and "Best Seller" filters
// Example: getProductsByTag("new-arrival")
export async function getProductsByTag(tag: string, limit = 12) {
  return wcFetch<WCProduct[]>("products", {
    tag,
    per_page: limit,
    status:   "publish",
  });
}

// Get all variations for a variable product
// e.g. Drift Hoodie → XS/Clay, S/Clay, M/Clay etc.
// Used on the product page to build the size and colour selectors
export async function getProductVariations(productId: number) {
  return wcFetch<WCVariation[]>(`products/${productId}/variations`, {
    per_page: 100,
    status:   "publish",
  });
}

// Get related products — used at the bottom of the product page
// WooCommerce returns related product IDs on the product object.
// We fetch each one individually (max 3).
export async function getRelatedProducts(
  relatedIds: number[],
  limit = 3
): Promise<WCProduct[]> {
  const ids = relatedIds.slice(0, limit);
  const promises = ids.map((id) => getProduct(id));
  const results  = await Promise.allSettled(promises);
  return results
    .filter((r): r is PromiseFulfilledResult<WCProduct> => r.status === "fulfilled")
    .map((r) => r.value);
}

// ─────────────────────────────────────────────────────────
// CATEGORIES
// ─────────────────────────────────────────────────────────

// Get all product categories — used in the shop sidebar
// and the homepage category grid
export async function getCategories() {
  return wcFetch<WCCategory[]>("products/categories", {
    per_page:   50,
    hide_empty: true,
    orderby:    "count",
    order:      "desc",
  });
}

// Get a single category by slug
// Used to get the category ID from the URL param
// e.g. /shop?category=men → getCategoryBySlug("men")
export async function getCategoryBySlug(slug: string) {
  const categories = await wcFetch<WCCategory[]>("products/categories", {
    slug,
  });
  return categories[0] ?? null;
}

// ─────────────────────────────────────────────────────────
// ORDERS
// ─────────────────────────────────────────────────────────

// Create a new order — called when customer clicks Place Order
// on the checkout page. WooCommerce creates the order with
// status "pending" and Pesapal handles the payment separately.
export async function createOrder(
  order: Partial<WCOrder>
): Promise<WCOrder> {
  const res = await fetch(buildUrl("orders"), {
    method:  "POST",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify(order),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({}));
    throw new Error(
      `Failed to create order: ${res.status} — ${JSON.stringify(error)}`
    );
  }

  return res.json() as Promise<WCOrder>;
}

// Get a single order by ID — used on the account orders page
export async function getOrder(id: number) {
  return wcFetch<WCOrder>(`orders/${id}`);
}

// Get all orders for a customer by email
// Used on the account dashboard to show order history
export async function getCustomerOrders(email: string) {
  return wcFetch<WCOrder[]>("orders", {
    search:   email,
    per_page: 20,
  });
}

// Update order status — called by Pesapal webhook after payment
// e.g. updateOrderStatus(1042, "processing")
export async function updateOrderStatus(
  orderId: number,
  status: string
): Promise<WCOrder> {
  const res = await fetch(buildUrl(`orders/${orderId}`), {
    method:  "PUT",
    headers: { "Content-Type": "application/json" },
    body:    JSON.stringify({ status }),
  });

  if (!res.ok) {
    throw new Error(`Failed to update order ${orderId}: ${res.status}`);
  }

  return res.json() as Promise<WCOrder>;
}

// ─────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────

// Build a WooCommerce order line item from a cart item
// Converts our CartItem format into what WooCommerce expects
export function buildLineItem(item: {
  productId:   number;
  variationId?: number;
  quantity:    number;
  name:        string;
  price:       number;
}) {
  return {
    product_id:   item.productId,
    variation_id: item.variationId ?? 0,
    quantity:     item.quantity,
    name:         item.name,
    price:        item.price,
  };
}

// Build a WooCommerce address from checkout form data
export function buildAddress(form: {
  firstName: string;
  lastName:  string;
  email?:    string;
  phone?:    string;
  address1:  string;
  address2?: string;
  city:      string;
  county:    string;
}) {
  return {
    first_name: form.firstName,
    last_name:  form.lastName,
    email:      form.email      ?? "",
    phone:      form.phone      ?? "",
    address_1:  form.address1,
    address_2:  form.address2   ?? "",
    city:       form.city,
    state:      form.county,
    country:    "KE",
  };
}
