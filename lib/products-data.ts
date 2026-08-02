/**
 * Evolve Product Catalogue — Real Products
 * ─────────────────────────────────────────────────────────
 * Images live in: public/products/[filename]
 * Each colour has a "front" image (primary/used in listings
 * and swatches) and an optional "back" image (secondary,
 * shown as an extra thumbnail on the product page).
 *
 * "menImage" is an optional override — when set, the Men's
 * shop view (/shop?category=men) shows this image instead
 * of the product's normal display colour.
 *
 * "defaultImage" is an optional override — when set, it is
 * used on Women's view and Shop All instead of the product's
 * normal display colour. Used here as a temporary stand-in
 * while the real two-piece-set / waffle-polo photos are
 * being sorted out.
 */

export interface ProductColour {
  name:  string;
  hex:   string;
  image: string;
  back?: string;
}

export interface Product {
  id:            number;
  name:          string;
  slug:          string;
  price:         string;
  category:      string;
  categorySlug:  string;
  tag:           string;       // "New" | "Best Seller" | ""
  menImage?:     string;       // optional override for Men's shop view
  defaultImage?: string;       // optional override for Women's / Shop All
  colours:       ProductColour[];
  sizes:         string[];
  description:   string;
}

const COLOUR_HEX: Record<string, string> = {
  Black: "#1A1A1A", White: "#F5F5F0", Blue: "#3B5B7C", Red: "#B03030",
  Grey: "#8A8A85", Orange: "#DF7A26", Pink: "#D98BA8", Green: "#5C7A5C",
  Cream: "#E8DFC8", Purple: "#7A5C8A",
};

export const PRODUCTS: Product[] = [

  {
    id: 1,
    name: "2 Piece Set",
    slug: "two-piece-set",
    price: "4500",
    category: "Outerwear",
    categorySlug: "outerwear",
    tag: "Best Seller",
    menImage: "/products/classic-hoodie-black.jpg",
    defaultImage: "/products/classic-hoodie-red.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Our Classic Hoodie and Sweatpants, together as a matching set. Heavyweight cotton-fleece throughout, with a kangaroo pocket, adjustable drawstring hood, and tapered sweatpants leg for a coordinated, comfortable look.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/two-piece-set-black.jpg" },
      { name: "Blue",  hex: COLOUR_HEX.Blue,  image: "/products/two-piece-set-blue.jpg"  },
      { name: "Red",   hex: COLOUR_HEX.Red,   image: "/products/two-piece-set-red.jpg"   },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/two-piece-set-white.jpg" },
    ],
  },

  {
    id: 2,
    name: "Short Sleeve Hoodie",
    slug: "short-sleeve-hoodie",
    price: "2200",
    category: "Outerwear",
    categorySlug: "outerwear",
    tag: "New",
    menImage: "/products/short-sleeve-hoodie-orange.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A lightweight take on the classic hoodie, built for warmer days. Short sleeves, relaxed fit, and the same soft fleece feel you know.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/short-sleeve-hoodie-black.jpg",  back: "/products/short-sleeve-hoodie-black-back.jpg"  },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/short-sleeve-hoodie-white.jpg",  back: "/products/short-sleeve-hoodie-white-back.jpg"  },
      { name: "Orange",hex: COLOUR_HEX.Orange,image: "/products/short-sleeve-hoodie-orange.jpg", back: "/products/short-sleeve-hoodie-orange-back.jpg" },
      { name: "Pink",  hex: COLOUR_HEX.Pink,  image: "/products/short-sleeve-hoodie-pink.jpg",   back: "/products/short-sleeve-hoodie-pink-back.jpg"   },
      { name: "Green", hex: COLOUR_HEX.Green, image: "/products/short-sleeve-hoodie-green.jpg",  back: "/products/short-sleeve-hoodie-green-back.jpg"  },
    ],
  },

  {
    id: 4,
    name: "Classic Tee",
    slug: "classic-tee",
    price: "1500",
    category: "Tops",
    categorySlug: "tops",
    tag: "Best Seller",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A wardrobe essential. 100% cotton, relaxed fit, reinforced stitching. Wear it alone or layer it under the Classic Hoodie.",
    colours: [
      { name: "Black",  hex: COLOUR_HEX.Black,  image: "/products/classic-tee-black.jpg",  back: "/products/classic-tee-black-back.jpg"  },
      { name: "Blue",   hex: COLOUR_HEX.Blue,   image: "/products/classic-tee-blue.jpg",   back: "/products/classic-tee-blue-back.jpg"   },
      { name: "Green",  hex: COLOUR_HEX.Green,  image: "/products/classic-tee-green.jpg",  back: "/products/classic-tee-green-back.jpg"  },
      { name: "Orange", hex: COLOUR_HEX.Orange, image: "/products/classic-tee-orange.jpg", back: "/products/classic-tee-orange-back.jpg" },
      { name: "Purple", hex: "#7A5C8A",         image: "/products/classic-tee-purple.jpg", back: "/products/classic-tee-purple-back.jpg" },
      { name: "White",  hex: COLOUR_HEX.White,  image: "/products/classic-tee-white.jpg",  back: "/products/classic-tee-white-back.jpg"  },
    ],
  },

  {
    id: 5,
    name: "Waffle Tee",
    slug: "waffle-tee",
    price: "1500",
    category: "Tops",
    categorySlug: "tops",
    tag: "New",
    menImage: "/products/waffle-tee-white.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A textured waffle-knit tee with a premium, elevated feel. Slightly heavier weight than our Classic Tee for a more structured look.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/waffle-tee-black.jpg", back: "/products/waffle-tee-black-back.jpg" },
      { name: "Grey",  hex: COLOUR_HEX.Grey,  image: "/products/waffle-tee-grey.jpg",  back: "/products/waffle-tee-grey-back.jpg"  },
      { name: "Pink",  hex: COLOUR_HEX.Pink,  image: "/products/waffle-tee-pink.jpg",  back: "/products/waffle-tee-pink-back.jpg"  },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/waffle-tee-white.jpg", back: "/products/waffle-tee-white-back.jpg" },
    ],
  },

  {
    id: 6,
    name: "Classic Polo",
    slug: "classic-polo",
    price: "1650",
    category: "Tops",
    categorySlug: "tops",
    tag: "",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A smart-casual polo shirt in breathable piqué cotton. Ribbed collar and cuffs with a clean, tailored fit.",
    colours: [
      { name: "Cream", hex: COLOUR_HEX.Cream, image: "/products/polo-cream.jpg", back: "/products/polo-cream-back.jpg" },
      { name: "Green", hex: COLOUR_HEX.Green, image: "/products/polo-green.jpg", back: "/products/polo-green-back.jpg" },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/polo-white.jpg", back: "/products/polo-white-back.jpg" },
      { name: "Grey",  hex: COLOUR_HEX.Grey,  image: "/products/polo-grey.jpg",  back: "/products/polo-grey-back.jpg"  },
      { name: "Red",   hex: COLOUR_HEX.Red,   image: "/products/polo-red.jpg",   back: "/products/polo-red-back.jpg"   },
    ],
  },

  // ── Accessories — only the Cap belongs here ──────────────
  {
    id: 7,
    name: "Evolve Cap",
    slug: "evolve-cap",
    price: "700",
    category: "Accessories",
    categorySlug: "accessories",
    tag: "",
    sizes: ["One Size"],
    description: "An adjustable six-panel cap with embroidered Evolve branding. One size fits most, with a strap-back closure.",
    colours: [
      { name: "White", hex: COLOUR_HEX.White, image: "/products/evolve-cap.jpg", back: "/products/evolve-cap-back.jpg" },
      { name: "Cream", hex: COLOUR_HEX.Cream, image: "/products/evolve-cap-cream.jpg" },
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/evolve-cap-black.jpg", back: "/products/evolve-cap-black-back.jpg" },
      { name: "Blue",  hex: COLOUR_HEX.Blue,  image: "/products/evolve-cap-blue.jpg",  back: "/products/evolve-cap-blue-back.jpg"  },
    ],
  },

  {
    id: 8,
    name: "Kids Hoodie & Pants Set",
    slug: "kids-hoodie-pants-set",
    price: "2500",
    category: "Kids",
    categorySlug: "kids",
    tag: "New",
    sizes: ["3-4 Years", "5-6 Years", "7-8 Years", "9-10 Years"],
    description: "A matching hoodie and sweatpants set for kids, made from the same soft fleece as our adult range. Built for play, made to last.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/kids-set.jpg" },
    ],
  },

  // ── Kids Heavy Hoodie (standalone) ────────────────────────
  {
    id: 9,
    name: "Kids Heavy Hoodie",
    slug: "kids-heavy-hoodie",
    price: "2500",
    category: "Kids",
    categorySlug: "kids",
    tag: "New",
    sizes: ["3-4 Years", "5-6 Years", "7-8 Years", "9-10 Years"],
    description: "A heavyweight fleece hoodie for kids, matching the same quality and construction as our adult Classic Hoodie. Kangaroo pocket, drawstring hood, ribbed cuffs.",
    colours: [
      { name: "Blue",  hex: COLOUR_HEX.Blue,  image: "/products/kids-hoodie-blue.jpg",  back: "/products/kids-hoodie-blue-back.jpg"  },
      { name: "Grey",  hex: COLOUR_HEX.Grey,  image: "/products/kids-hoodie-grey.jpg",  back: "/products/kids-hoodie-grey-back.jpg"  },
      { name: "Green", hex: COLOUR_HEX.Green, image: "/products/kids-hoodie-green.jpg", back: "/products/kids-hoodie-green-back.jpg" },
      { name: "Red",   hex: COLOUR_HEX.Red,   image: "/products/kids-hoodie-red.jpg",   back: "/products/kids-hoodie-red-back.jpg"   },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/kids-hoodie-white.jpg", back: "/products/kids-hoodie-white-back.jpg" },
    ],
  },



  // ── Kids Polo ──────────────────────────────────────────────
  {
    id: 11,
    name: "Kids Polo",
    slug: "kids-polo",
    price: "1000",
    category: "Kids",
    categorySlug: "kids",
    tag: "",
    sizes: ["3-4 Years", "5-6 Years", "7-8 Years", "9-10 Years"],
    description: "A smart-casual polo shirt for kids in breathable piqué cotton. Same clean, tailored look as our adult Classic Polo.",
    colours: [
      { name: "Blue",  hex: COLOUR_HEX.Blue,  image: "/products/kids-polo-blue.jpg"  },
      { name: "Green", hex: COLOUR_HEX.Green, image: "/products/kids-polo-green.jpg" },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/kids-polo-white.jpg" },
      { name: "Grey",  hex: COLOUR_HEX.Grey,  image: "/products/kids-polo-grey.jpg", back: "/products/kids-polo-grey-back.jpg" },
    ],
  },

  // ── Kids Waffle Tee ────────────────────────────────────────
  {
    id: 12,
    name: "Kids Waffle Tee",
    slug: "kids-waffle-tee",
    price: "1000",
    category: "Kids",
    categorySlug: "kids",
    tag: "New",
    sizes: ["3-4 Years", "5-6 Years", "7-8 Years", "9-10 Years"],
    description: "A textured waffle-knit tee for kids, matching the same premium feel as our adult Waffle Tee.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/kids-waffle-black.jpg", back: "/products/kids-waffle-black-back.jpg" },
      { name: "Grey",  hex: COLOUR_HEX.Grey,  image: "/products/kids-waffle-grey.jpg",  back: "/products/kids-waffle-grey-back.jpg"  },
      { name: "Green", hex: COLOUR_HEX.Green, image: "/products/kids-waffle-green.jpg", back: "/products/kids-waffle-green-back.jpg" },
      { name: "Red",   hex: COLOUR_HEX.Red,   image: "/products/kids-waffle-red.jpg",   back: "/products/kids-waffle-red-back.jpg"   },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/kids-waffle-white.jpg", back: "/products/kids-waffle-white-back.jpg" },
    ],
  },

  // ── Adult Sweater Hoodie ───────────────────────────────────
  {
    id: 13,
    name: "Sweater Hoodie",
    slug: "sweater-hoodie",
    price: "2500",
    category: "Outerwear",
    categorySlug: "outerwear",
    tag: "New",
    menImage: "/products/classic-hoodie-red.jpg",
    defaultImage: "/products/short-sleeve-hoodie-green.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A quarter-zip sweater hoodie with a refined, elevated look. Soft fleece interior, structured collar, and a relaxed fit for smart-casual everyday wear.",
    colours: [
      { name: "Black",  hex: COLOUR_HEX.Black,  image: "/products/sweater-hoodie-black.jpg"  },
      { name: "Green",  hex: COLOUR_HEX.Green,  image: "/products/sweater-hoodie-green.jpg"  },
      { name: "Red",    hex: COLOUR_HEX.Red,    image: "/products/sweater-hoodie-red.jpg"    },
      { name: "Cream",  hex: COLOUR_HEX.Cream,  image: "/products/sweater-hoodie-cream.jpg"  },
      { name: "Purple", hex: "#7A5C8A",         image: "/products/sweater-hoodie-purple.jpg" },
      { name: "White",  hex: COLOUR_HEX.White,  image: "/products/sweater-hoodie-white.jpg"  },
    ],
  },

  // ── Adult Waffle Polo ──────────────────────────────────────
  {
    id: 14,
    name: "Waffle Polo",
    slug: "waffle-polo",
    price: "2200",
    category: "Tops",
    categorySlug: "tops",
    tag: "New",
    menImage: "/products/polo-grey.jpg",
    defaultImage: "/products/polo-green.jpg",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A textured waffle-knit polo, combining the structured collar of our Classic Polo with the premium feel of waffle fabric.",
    colours: [
      { name: "Pink", hex: COLOUR_HEX.Pink, image: "/products/waffle-polo-pink.jpg", back: "/products/waffle-polo-pink-back.jpg" },
    ],
  },

  // ── Kids Waffle Polo ───────────────────────────────────────
{
    id: 15,
    name: "Kids Waffle Polo",
    slug: "kids-waffle-polo",
    price: "1000",
    category: "Kids",
    categorySlug: "kids",
    tag: "New",
    sizes: ["3-4 Years", "5-6 Years", "7-8 Years", "9-10 Years"],
    description: "A textured waffle-knit polo for kids, matching the structured collar and premium feel of our adult Waffle Polo.",
    colours: [
      { name: "White", hex: COLOUR_HEX.White, image: "/products/kids-polo-white.jpg" },
    ],
  },

  {
    id: 16,
    name: "Heavy Hoodie",
    slug: "heavy-hoodie",
    price: "4500",
    category: "Outerwear",
    categorySlug: "outerwear",
    tag: "",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A heavyweight cotton-fleece hoodie built for everyday wear. Features a kangaroo pocket, adjustable drawstring hood, and ribbed cuffs for a comfortable, lasting fit. Sold individually — pair it with our Classic Sweatpants or get both as our 2 Piece Set.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/classic-hoodie-black.jpg", back: "/products/classic-hoodie-black-back.jpg" },
      { name: "Blue",  hex: COLOUR_HEX.Blue,  image: "/products/classic-hoodie-blue.jpg",  back: "/products/classic-hoodie-blue-back.jpg"  },
      { name: "Red",   hex: COLOUR_HEX.Red,   image: "/products/classic-hoodie-red.jpg",   back: "/products/classic-hoodie-red-back.jpg"   },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/classic-hoodie-white.jpg", back: "/products/classic-hoodie-white-back.jpg" },
    ],
  },
];

// ── Category list for shop page tabs ──────────────────────
// NOTE: "Men" and "Women" are intentionally left out for now —
// the catalogue is unisex until gendered model photos are added.
export const CATEGORIES = [
  { name: "All",         slug: "all"         },
  { name: "Tops",        slug: "tops"        },
  { name: "Outerwear",   slug: "outerwear"   },
  { name: "Accessories", slug: "accessories" },
  { name: "Kids",        slug: "kids"        },
];
