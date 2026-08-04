/**
 * Sanity Product Queries
 * ─────────────────────────────────────────────────────────
 * Fetches product data from Sanity and reshapes it to match
 * the exact structure the site's pages already expect (the
 * same shape as the old lib/products-data.ts PRODUCTS array).
 *
 * This means homepage, shop page, and product pages can
 * switch from importing PRODUCTS to calling these functions
 * with minimal changes.
 */

import { client } from "./sanityClient";
import imageUrlBuilder from "@sanity/image-url";

const builder = imageUrlBuilder(client);

function urlFor(source: unknown) {
  return builder.image(source as never).url();
}

// ── Types matching the existing shape ─────────────────────
export interface ProductColour {
  name:  string;
  hex:   string;
  image: string;
  back?: string;
}

export interface Product {
  id:            string;  // Sanity uses string IDs, not numbers
  name:          string;
  slug:          string;
  price:         string;
  category:      string;
  categorySlug:  string;
  tag:           string;
  menImage?:     string;
  defaultImage?: string;
  colours:       ProductColour[];
  sizes:         string[];
  description:   string;
}

// Maps category slugs back to display names, matching the
// old lib/products-data.ts CATEGORIES list
const CATEGORY_NAMES: Record<string, string> = {
  tops:        "Tops",
  outerwear:   "Outerwear",
  accessories: "Accessories",
  kids:        "Kids",
};

// ── Raw Sanity document shape (before reshaping) ──────────
interface SanityColour {
  name: string;
  hex: string;
  image: { asset: { _ref: string } };
  backImage?: { asset: { _ref: string } };
}

interface SanityProduct {
  _id: string;
  name: string;
  slug: { current: string };
  price: number;
  category: string;
  tag?: string;
  description: string;
  sizes: string[];
  colours: SanityColour[];
  inStock: boolean;
  menImage?: { asset: { _ref: string } };
  defaultImage?: { asset: { _ref: string } };
}

// Converts a raw Sanity document into the shape pages expect
function reshapeProduct(doc: SanityProduct): Product {
  return {
    id:           doc._id,
    name:         doc.name,
    slug:         doc.slug.current,
    price:        String(doc.price),
    category:     CATEGORY_NAMES[doc.category] ?? doc.category,
    categorySlug: doc.category,
    tag:          doc.tag ?? "",
    colours: doc.colours.map((c) => ({
      name:  c.name,
      hex:   c.hex,
      image: urlFor(c.image),
      back:  c.backImage ? urlFor(c.backImage) : undefined,
    })),
    sizes:        doc.sizes,
    description:  doc.description,
    menImage:     doc.menImage ? urlFor(doc.menImage) : undefined,
    defaultImage: doc.defaultImage ? urlFor(doc.defaultImage) : undefined,
  };
}

// ── Fetch all in-stock products ───────────────────────────
export async function getAllProducts(): Promise<Product[]> {
  const query = `*[_type == "product" && inStock == true] | order(_createdAt asc)`;
  const docs: SanityProduct[] = await client.fetch(query);
  return docs.map(reshapeProduct);
}

// ── Fetch a single product by slug ────────────────────────
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const query = `*[_type == "product" && slug.current == $slug][0]`;
  const doc: SanityProduct | null = await client.fetch(query, { slug });
  return doc ? reshapeProduct(doc) : null;
}

// ── Category list — kept static since it rarely changes ──
export const CATEGORIES = [
  { name: "All",         slug: "all"         },
  { name: "Tops",        slug: "tops"        },
  { name: "Outerwear",   slug: "outerwear"   },
  { name: "Accessories", slug: "accessories" },
  { name: "Kids",        slug: "kids"        },
];
