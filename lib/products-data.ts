/**
 * Evolve Product Catalogue — Real Products
 * ─────────────────────────────────────────────────────────
 * This replaces all mock/Unsplash placeholder data across
 * the homepage, shop page and product pages.
 *
 * Images live in: public/products/[filename]
 * Referenced in code as: /products/[filename]
 *
 * This is temporary mock data matching the shape of the real
 * WooCommerce API response, used until WooCommerce is live.
 * Once WooCommerce is connected, this file becomes unnecessary
 * — the API routes take over.
 */

export interface Product {
  id:         number;
  name:       string;
  slug:       string;
  price:      string;
  category:   string;
  categorySlug: string;
  tag:        string;       // "New" | "Best Seller" | ""
  colours:    { name: string; hex: string; image: string }[];
  sizes:      string[];
  description: string;
}

// ── Colour hex reference ──────────────────────────────────
const COLOUR_HEX: Record<string, string> = {
  Black:  "#1A1A1A",
  White:  "#F5F5F0",
  Blue:   "#3B5B7C",
  Red:    "#B03030",
  Grey:   "#8A8A85",
  Orange: "#DF7A26",
  Pink:   "#D98BA8",
  Green:  "#5C7A5C",
  Cream:  "#E8DFC8",
};

export const PRODUCTS: Product[] = [

  // ── Classic Hoodie ──────────────────────────────────────
  {
    id: 1,
    name: "Classic Hoodie",
    slug: "classic-hoodie",
    price: "3500",
    category: "Outerwear",
    categorySlug: "outerwear",
    tag: "Best Seller",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A heavyweight cotton-fleece hoodie built for everyday wear. Features a kangaroo pocket, adjustable drawstring hood, and ribbed cuffs for a comfortable, lasting fit.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/classic-hoodie-black.jpg" },
      { name: "Blue",  hex: COLOUR_HEX.Blue,  image: "/products/classic-hoodie-blue.jpg"  },
      { name: "Red",   hex: COLOUR_HEX.Red,   image: "/products/classic-hoodie-red.jpg"   },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/classic-hoodie-white.jpg" },
    ],
  },

  // ── Short Sleeve Hoodie ─────────────────────────────────
  {
    id: 2,
    name: "Short Sleeve Hoodie",
    slug: "short-sleeve-hoodie",
    price: "3200",
    category: "Outerwear",
    categorySlug: "outerwear",
    tag: "New",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A lightweight take on the classic hoodie, built for warmer days. Short sleeves, relaxed fit, and the same soft fleece feel you know.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/short-sleeve-hoodie-black.jpg" },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/short-sleeve-hoodie-white.jpg" },
      { name: "Orange",hex: COLOUR_HEX.Orange,image: "/products/short-sleeve-hoodie-orange.jpg"},
      { name: "Pink",  hex: COLOUR_HEX.Pink,  image: "/products/short-sleeve-hoodie-pink.jpg"  },
      { name: "Green", hex: COLOUR_HEX.Green, image: "/products/short-sleeve-hoodie-green.jpg" },
    ],
  },

  // ── Classic Sweatpants ──────────────────────────────────
  {
    id: 3,
    name: "Classic Sweatpants",
    slug: "classic-sweatpants",
    price: "2800",
    category: "Bottoms",
    categorySlug: "bottoms",
    tag: "",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "Comfortable everyday sweatpants with an elastic waistband and tapered leg. Made from a soft cotton-blend fleece for all-day comfort.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/sweatpants-black.jpg" },
      { name: "Blue",  hex: COLOUR_HEX.Blue,  image: "/products/sweatpants-blue.jpg"  },
      { name: "Grey",  hex: COLOUR_HEX.Grey,  image: "/products/sweatpants-grey.jpg"  },
      { name: "Red",   hex: COLOUR_HEX.Red,   image: "/products/sweatpants-red.jpg"   },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/sweatpants-white.jpg" },
    ],
  },

  // ── Classic T-Shirt ─────────────────────────────────────
  {
    id: 4,
    name: "Classic Tee",
    slug: "classic-tee",
    price: "1800",
    category: "Tops",
    categorySlug: "tops",
    tag: "Best Seller",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A wardrobe essential. 100% cotton, relaxed fit, reinforced stitching. Wear it alone or layer it under the Classic Hoodie.",
    colours: [
      { name: "Black",  hex: COLOUR_HEX.Black,  image: "/products/classic-tee-black.jpg"  },
      { name: "Blue",   hex: COLOUR_HEX.Blue,   image: "/products/classic-tee-blue.jpg"   },
      { name: "Green",  hex: COLOUR_HEX.Green,  image: "/products/classic-tee-green.jpg"  },
      { name: "Orange", hex: COLOUR_HEX.Orange, image: "/products/classic-tee-orange.jpg" },
      { name: "Purple", hex: "#7A5C8A",         image: "/products/classic-tee-purple.jpg" },
      { name: "White",  hex: COLOUR_HEX.White,  image: "/products/classic-tee-white.jpg"  },
    ],
  },

  // ── Waffle T-Shirt ──────────────────────────────────────
  {
    id: 5,
    name: "Waffle Tee",
    slug: "waffle-tee",
    price: "1800",
    category: "Tops",
    categorySlug: "tops",
    tag: "New",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A textured waffle-knit tee with a premium, elevated feel. Slightly heavier weight than our Classic Tee for a more structured look.",
    colours: [
      { name: "Black", hex: COLOUR_HEX.Black, image: "/products/waffle-tee-black.jpg" },
      { name: "Grey",  hex: COLOUR_HEX.Grey,  image: "/products/waffle-tee-grey.jpg"  },
      { name: "Pink",  hex: COLOUR_HEX.Pink,  image: "/products/waffle-tee-pink.jpg"  },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/waffle-tee-white.jpg" },
    ],
  },

  // ── Polo Shirt ──────────────────────────────────────────
  {
    id: 6,
    name: "Classic Polo",
    slug: "classic-polo",
    price: "2400",
    category: "Tops",
    categorySlug: "tops",
    tag: "",
    sizes: ["S", "M", "L", "XL", "XXL"],
    description: "A smart-casual polo shirt in breathable piqué cotton. Ribbed collar and cuffs with a clean, tailored fit.",
    colours: [
      { name: "Cream", hex: COLOUR_HEX.Cream, image: "/products/polo-cream.jpg" },
      { name: "Green", hex: COLOUR_HEX.Green, image: "/products/polo-green.jpg" },
      { name: "White", hex: COLOUR_HEX.White, image: "/products/polo-white.jpg" },
      { name: "Grey",  hex: COLOUR_HEX.Grey,  image: "/products/polo-grey.jpg"  },
      { name: "Red",   hex: COLOUR_HEX.Red,   image: "/products/polo-red.jpg"   },
    ],
  },

  // ── Evolve Cap ──────────────────────────────────────────
  {
    id: 7,
    name: "Evolve Cap",
    slug: "evolve-cap",
    price: "1000",
    category: "Accessories",
    categorySlug: "accessories",
    tag: "",
    sizes: ["One Size"],
    description: "An adjustable six-panel cap with embroidered Evolve branding. One size fits most, with a strap-back closure.",
    colours: [
      { name: "White", hex: COLOUR_HEX.White, image: "/products/evolve-cap.jpg" },
    ],
  },

  // ── Kids Hoodie & Pants Set ─────────────────────────────
  {
    id: 8,
    name: "Kids Hoodie & Pants Set",
    slug: "kids-hoodie-pants-set",
    price: "3000",
    category: "Kids",
    categorySlug: "kids",
    tag: "New",
    sizes: ["3-4Y", "5-6Y", "7-8Y", "9-10Y"],
    description: "A matching hoodie and sweatpants set for kids, made from the same soft fleece as our adult range. Built for play, made to last.",
    colours: [
      { name: "Set", hex: COLOUR_HEX.Grey, image: "/products/kids-set.jpg" },
    ],
  },

];

// ── Category list for shop page tabs ──────────────────────
export const CATEGORIES = [
  { name: "All",         slug: "all"         },
  { name: "Tops",        slug: "tops"        },
  { name: "Outerwear",   slug: "outerwear"   },
  { name: "Bottoms",     slug: "bottoms"     },
  { name: "Accessories", slug: "accessories" },
  { name: "Kids",        slug: "kids"        },
];
