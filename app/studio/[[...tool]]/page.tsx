/**
 * Studio Route
 * ─────────────────────────────────────────────────────────
 * This embeds the Sanity Studio at /studio inside the Next.js
 * app. Kelvin will log in here to add and edit products.
 *
 * The [[...tool]] catch-all is required by Sanity — it lets
 * the Studio handle its own internal routing (different
 * screens for documents, media, vision tool, etc).
 */
"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";

export default function StudioPage() {
  return <NextStudio config={config} />;
}

