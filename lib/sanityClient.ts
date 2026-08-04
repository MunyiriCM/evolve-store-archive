/**
 * Sanity Client Configuration
 * ─────────────────────────────────────────────────────────
 * This connects the Next.js frontend to the Sanity project
 * that will hold all product data (name, price, colours,
 * images, sizes, stock status, etc).
 *
 * Environment variables required in .env.local:
 *   NEXT_PUBLIC_SANITY_PROJECT_ID = 3q7r3cyp
 *   NEXT_PUBLIC_SANITY_DATASET    = production
 */

import { createClient } from "next-sanity";

export const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset:   process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
  apiVersion: "2024-01-01", // locks the API shape so future Sanity updates don't break queries
  useCdn:    true,           // faster reads — cached globally, fine for a product catalogue
});
