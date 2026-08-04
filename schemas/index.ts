/**
 * Schema Index
 * ─────────────────────────────────────────────────────────
 * Combines all schema types into one list that Sanity Studio
 * uses to build the editing interface.
 */

import { product } from "./product";
import { colourVariant } from "./product";

export const schemaTypes = [product, colourVariant];