// ─────────────────────────────────────────────────────────
// WooCommerce REST API v3 — TypeScript Types
// These match exactly what the WooCommerce API returns
// Docs: https://woocommerce.github.io/woocommerce-rest-api-docs/
// ─────────────────────────────────────────────────────────


// ── Images ───────────────────────────────────────────────
// Every product and category can have multiple images
export interface WCImage {
  id: number;
  src: string;   // the actual image URL
  name: string;
  alt: string;   // alt text for accessibility
}


// ── Attributes ───────────────────────────────────────────
// Size, Colour, etc. on a variable product
export interface WCAttribute {
  id: number;
  name: string;       // e.g. "Size" or "Colour"
  position: number;
  visible: boolean;
  variation: boolean; // true means this attribute creates variants
  options: string[];  // e.g. ["XS", "S", "M", "L", "XL"]
}


// ── Categories ───────────────────────────────────────────
// Men, Women, Kids, Sportswear, Accessories
export interface WCCategory {
  id: number;
  name: string;        // e.g. "Men"
  slug: string;        // e.g. "men" — used in URLs
  parent: number;      // 0 if top-level, otherwise parent category id
  description: string;
  count: number;       // how many products in this category
  image: WCImage | null;
}


// ── Product ───────────────────────────────────────────────
// The main product object returned by the WooCommerce API
export interface WCProduct {
  id: number;
  name: string;         // e.g. "Drift Hoodie"
  slug: string;         // e.g. "drift-hoodie" — used in URLs
  type: "simple" | "variable" | "grouped" | "external";
  status: "publish" | "draft" | "pending" | "private";
  featured: boolean;
  description: string;       // long HTML description
  short_description: string; // brief summary
  sku: string;               // stock keeping unit code
  price: string;             // current price e.g. "5600"
  regular_price: string;     // original price before any sale
  sale_price: string;        // discounted price if on sale
  on_sale: boolean;
  purchasable: boolean;
  stock_status: "instock" | "outofstock" | "onbackorder";
  stock_quantity: number | null;
  manage_stock: boolean;
  categories: Pick<WCCategory, "id" | "name" | "slug">[];
  tags: { id: number; name: string; slug: string }[];
  images: WCImage[];
  attributes: WCAttribute[];
  variations: number[];  // array of variation IDs for variable products
  average_rating: string;
  rating_count: number;
}


// ── Variation ────────────────────────────────────────────
// A specific variant of a variable product
// e.g. "Drift Hoodie — Size M, Colour Clay"
export interface WCVariation {
  id: number;
  sku: string;
  price: string;
  regular_price: string;
  sale_price: string;
  on_sale: boolean;
  stock_status: "instock" | "outofstock" | "onbackorder";
  stock_quantity: number | null;
  image: WCImage | null;
  attributes: {
    id: number;
    name: string;   // e.g. "Size"
    option: string; // e.g. "M"
  }[];
}


// ── Order Address ────────────────────────────────────────
// Billing and shipping address on an order
export interface WCOrderAddress {
  first_name: string;
  last_name: string;
  company?: string;
  address_1: string;
  address_2?: string;
  city: string;
  state?: string;
  postcode?: string;
  country: string;   // e.g. "KE" for Kenya
  email?: string;
  phone?: string;
}


// ── Order Line Item ──────────────────────────────────────
// A single product inside an order
export interface WCOrderLineItem {
  product_id: number;
  variation_id?: number;
  quantity: number;
  name?: string;
  price?: number;
}


// ── Order ────────────────────────────────────────────────
// A full customer order
export interface WCOrder {
  id: number;
  number: string;        // order number shown to customer e.g. "#1042"
  status: string;        // "pending", "processing", "completed" etc.
  currency: string;      // "KES"
  total: string;         // total amount as string e.g. "5600"
  billing: WCOrderAddress;
  shipping: WCOrderAddress;
  line_items: WCOrderLineItem[];
  payment_method: string;       // e.g. "pesapal"
  payment_method_title: string; // e.g. "Pesapal"
  customer_note?: string;
}


// ── Cart Item ────────────────────────────────────────────
// This is NOT from WooCommerce — it lives in the browser
// It's what we store in Zustand (the cart state manager)
export interface CartItem {
  productId: number;
  variationId?: number;
  name: string;          // e.g. "Drift Hoodie"
  price: number;         // stored as number for easy maths
  quantity: number;
  image: string;         // image URL
  size?: string;         // e.g. "M"
  colour?: string;       // e.g. "Clay"
}