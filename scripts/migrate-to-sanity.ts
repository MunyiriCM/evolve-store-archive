/**
 * Migrate Products to Sanity
 * ─────────────────────────────────────────────────────────
 * One-time script that reads every product from
 * lib/products-data.ts, uploads all associated photos to
 * Sanity, and creates a matching product document for each
 * one — including every colour variant.
 *
 * Run with:
 *   npx tsx scripts/migrate-to-sanity.ts
 *
 * Safe to re-run — it will create duplicate products if run
 * twice, so only run this once against a clean/empty dataset.
 */

import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
import { createClient } from "@sanity/client";
import fs from "fs";
import path from "path";
import { PRODUCTS } from "../lib/products-data";

const client = createClient({
  projectId:  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset:    process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2024-01-01",
  token:      process.env.SANITY_API_TOKEN,
  useCdn:     false, // must be false for writes
});

const PUBLIC_DIR = path.join(process.cwd(), "public");

// ── Upload a single image file to Sanity, return an image field ──
async function uploadImage(relativePath: string) {
  const fullPath = path.join(PUBLIC_DIR, relativePath);

  if (!fs.existsSync(fullPath)) {
    console.warn(`  ⚠ Missing file, skipping: ${relativePath}`);
    return null;
  }

  const buffer = fs.readFileSync(fullPath);
  const filename = path.basename(relativePath);

  const asset = await client.assets.upload("image", buffer, { filename });

  return {
    _type: "image",
    asset: {
      _type: "reference",
      _ref: asset._id,
    },
  };
}

async function migrateProduct(product: (typeof PRODUCTS)[number]) {
  console.log(`\nMigrating: ${product.name}`);

  // Upload every colour's front and back images
  const colours = [];
  for (const colour of product.colours) {
    console.log(`  Uploading colour: ${colour.name}`);
    const image = await uploadImage(colour.image.replace(/^\//, ""));
    const backImage = colour.back
      ? await uploadImage(colour.back.replace(/^\//, ""))
      : null;

    if (!image) continue; // skip colour entirely if front image missing

    colours.push({
      _type: "colourVariant",
      _key: colour.name.toLowerCase().replace(/\s+/g, "-"),
      name: colour.name,
      hex: colour.hex,
      image,
      ...(backImage ? { backImage } : {}),
    });
  }

  // Upload optional Men's/Women's view overrides
  const menImage = product.menImage
    ? await uploadImage(product.menImage.replace(/^\//, ""))
    : undefined;

  const defaultImage = product.defaultImage
    ? await uploadImage(product.defaultImage.replace(/^\//, ""))
    : undefined;

  // Create the product document
  const doc = {
    _type: "product",
    name: product.name,
    slug: { _type: "slug", current: product.slug },
    price: Number(product.price),
    category: product.categorySlug,
    tag: product.tag || "",
    description: product.description,
    sizes: product.sizes,
    colours,
    inStock: true,
    ...(menImage ? { menImage } : {}),
    ...(defaultImage ? { defaultImage } : {}),
  };

  const result = await client.create(doc);
  console.log(`  ✓ Created: ${result._id}`);
}

async function main() {
  console.log(`Starting migration of ${PRODUCTS.length} products...`);

  for (const product of PRODUCTS) {
    try {
      await migrateProduct(product);
    } catch (err) {
      console.error(`  ✗ Failed to migrate ${product.name}:`, err);
    }
  }

  console.log("\nMigration complete. Check your Sanity Studio to verify.");
}

main();
