/**
 * Product Schema
 * ─────────────────────────────────────────────────────────
 * Defines the exact fields Kelvin will see and edit in the
 * Sanity Studio for each product. This mirrors the shape of
 * the existing Product type in lib/products-data.ts so the
 * site's code barely needs to change once connected.
 */

import { defineField, defineType } from "sanity";

// ── Colour Variant (nested object) ────────────────────────
// Each product can have multiple colours, each with its own
// front image and optional back image.
export const colourVariant = defineType({
  name: "colourVariant",
  title: "Colour",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Colour Name",
      type: "string",
      description: "e.g. Black, Red, Cream",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "hex",
      title: "Swatch Colour",
      type: "string",
      description: "Hex code shown as the small colour dot, e.g. #1A1A1A",
      validation: (Rule) => Rule.required().regex(/^#[0-9A-Fa-f]{6}$/, {
        name: "hex code",
        invert: false,
      }),
    }),
    defineField({
      name: "image",
      title: "Front Photo",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "backImage",
      title: "Back Photo (optional)",
      type: "image",
      options: { hotspot: true },
      description: "Only add this if you have a separate back-view photo for this colour",
    }),
  ],
  preview: {
    select: { title: "name", media: "image" },
  },
});

// ── Product (main document type) ──────────────────────────
export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Product Name",
      type: "string",
      description: "e.g. Classic Hoodie",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      description: "Auto-generated from the name — this becomes the product page URL",
      options: { source: "name", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "price",
      title: "Price (KES)",
      type: "number",
      description: "e.g. 2800",
      validation: (Rule) => Rule.required().positive(),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Tops",        value: "tops"        },
          { title: "Outerwear",   value: "outerwear"   },
          { title: "Accessories", value: "accessories" },
          { title: "Kids",        value: "kids"        },
        ],
        layout: "radio",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "tag",
      title: "Badge",
      type: "string",
      description: "Optional badge shown on the product card",
      options: {
        list: [
          { title: "None",        value: ""            },
          { title: "New",         value: "New"          },
          { title: "Best Seller", value: "Best Seller"  },
        ],
      },
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "sizes",
      title: "Available Sizes",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "S",         value: "S"          },
          { title: "M",         value: "M"          },
          { title: "L",         value: "L"          },
          { title: "XL",        value: "XL"         },
          { title: "XXL",       value: "XXL"        },
          { title: "One Size",  value: "One Size"   },
          { title: "3-4 Years", value: "3-4 Years"  },
          { title: "5-6 Years", value: "5-6 Years"  },
          { title: "7-8 Years", value: "7-8 Years"  },
          { title: "9-10 Years",value: "9-10 Years" },
        ],
      },
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "colours",
      title: "Colours",
      type: "array",
      of: [{ type: "colourVariant" }],
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "inStock",
      title: "In Stock",
      type: "boolean",
      description: "Turn off to hide this product from the shop without deleting it",
      initialValue: true,
    }),
    defineField({
      name: "menImage",
      title: "Men's View Photo Override (optional)",
      type: "image",
      description: "If set, this photo shows instead of the default colour when browsing the Men's page. Leave empty to use the normal colour photo.",
    }),
    defineField({
      name: "defaultImage",
      title: "Women's / Shop All Photo Override (optional)",
      type: "image",
      description: "If set, this photo shows on Women's view and Shop All instead of the default colour. Leave empty to use the normal colour photo.",
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "category",
      media: "colours.0.image",
    },
  },
});
