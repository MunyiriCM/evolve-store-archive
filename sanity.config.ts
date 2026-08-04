/**
 * Sanity Studio Configuration
 * ─────────────────────────────────────────────────────────
 * This defines the Studio itself — the editing interface
 * Kelvin will use to add and manage products. It runs
 * embedded inside the Next.js app at /studio.
 */

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!;
const dataset   = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";

export default defineConfig({
  name:  "evolve-store",
  title: "Evolve Store — Product Manager",

  projectId,
  dataset,

  basePath: "/studio",

  plugins: [
    structureTool(),
    visionTool(), // lets you test queries directly in the Studio — useful for us, safe to leave in
  ],

  schema: {
    types: schemaTypes,
  },
});
