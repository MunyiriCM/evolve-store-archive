"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart, ChevronLeft } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";

const MOCK_PRODUCTS: Record<string, {
  id: number;
  name: string;
  slug: string;
  price: string;
  category: string;
  description: string;
  sizes: string[];
  colours: { name: string; hex: string }[];
  tag: string;
  images: string[];
}> = {
  "drift-hoodie": {
    id: 3,
    name: "Drift Hoodie",
    slug: "drift-hoodie",
    price: "5600",
    category: "Outerwear",
    tag: "Best Seller",
    description: "The Drift Hoodie is built for those who move with purpose. Crafted from a heavyweight cotton-fleece blend, it offers warmth without bulk. Features a kangaroo pocket, adjustable drawstring hood, and ribbed cuffs. A staple piece for East Africa's next generation.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Clay",  hex: "#C46230" },
      { name: "Stone", hex: "#C8BFB0" },
      { name: "Ink",   hex: "#2C2C3A" },
    ],
    images: [
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop",
    ],
  },
  "field-tee": {
    id: 1,
    name: "Field Tee",
    slug: "field-tee",
    price: "2800",
    category: "Tops",
    tag: "New",
    description: "The Field Tee is a clean essential built to last. Made from 100% organic cotton with a relaxed fit and reinforced stitching. Versatile enough to wear alone or layer under the Drift Hoodie.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Stone", hex: "#C8BFB0" },
      { name: "Ink",   hex: "#2C2C3A" },
    ],
    images: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=900&auto=format&fit=crop",
    ],
  },
  "wool-beanie": {
    id: 8,
    name: "Wool Beanie",
    slug: "wool-beanie",
    price: "1500",
    category: "Accessories",
    tag: "Best Seller",
    description: "A clean, minimal beanie knitted from a merino wool blend. Sits just above the ears for a contemporary fit. One size fits most.",
    sizes: ["One Size"],
    colours: [
      { name: "Stone", hex: "#C8BFB0" },
      { name: "Ink",   hex: "#2C2C3A" },
    ],
    images: [
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=900&auto=format&fit=crop",
    ],
  },
  "switch-cargo": {
    id: 5,
    name: "Switch Cargo",
    slug: "switch-cargo",
    price: "5100",
    category: "Bottoms",
    tag: "New",
    description: "The Switch Cargo reimagines utility wear for the modern city. Six pockets, tapered leg, and an adjustable waistband. Made from a durable cotton-twill blend that softens with every wash.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colours: [
      { name: "Stone", hex: "#C8BFB0" },
      { name: "Olive", hex: "#5C6040" },
    ],
    images: [
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=900&auto=format&fit=crop",
    ],
  },
};

const RELATED = [
  { id: 1, name: "Field Tee",    slug: "field-tee",    price: "2800", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop" },
  { id: 8, name: "Wool Beanie",  slug: "wool-beanie",  price: "1500", image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=600&auto=format&fit=crop" },
  { id: 5, name: "Switch Cargo", slug: "switch-cargo", price: "5100", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=600&auto=format&fit=crop" },
  { id: 3, name: "Drift Hoodie", slug: "drift-hoodie", price: "5600", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop" },
];

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  // Next.js 15 — params is a Promise, unwrap with React.use()
  const { slug } = use(params);
  const product = MOCK_PRODUCTS[slug] ?? MOCK_PRODUCTS["drift-hoodie"];

  const [selectedSize,   setSelectedSize]   = useState("");
  const [selectedColour, setSelectedColour] = useState(product.colours[0].name);
  const [activeImage,    setActiveImage]    = useState(0);
  const [added,          setAdded]          = useState(false);
  const [sizeError,      setSizeError]      = useState(false);

  const addItem = useCartStore((s) => s.addItem);

  function handleAddToCart() {
    if (product.sizes[0] !== "One Size" && !selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);

    addItem({
      productId:  product.id,
      name:       product.name,
      price:      Number(product.price),
      quantity:   1,
      image:      product.images[0],
      size:       selectedSize || "One Size",
      colour:     selectedColour,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-brand-primary transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">{product.name}</span>
      </div>

      {/* Back Link */}
      <div className="px-10 pt-6">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-[12px] text-brand-muted hover:text-brand-primary transition-colors tracking-wide uppercase"
        >
          <ChevronLeft size={14} />
          Back to Shop
        </Link>
      </div>

      {/* Main Product Layout */}
      <div className="px-10 py-8 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">

        {/* Left: Images */}
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden bg-[#EDE8E2]" style={{ aspectRatio: "3/4" }}>
            <Image
              src={product.images[activeImage]}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
            {product.tag && (
              <span className={`product-tag ${product.tag === "Best Seller" ? "bg-brand-dark" : "bg-brand-primary"}`}>
                {product.tag}
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative overflow-hidden flex-shrink-0 w-20 h-24 border-2 transition-all ${activeImage === i ? "border-brand-dark" : "border-transparent hover:border-brand-muted"}`}
                >
                  <Image src={img} alt={`${product.name} view ${i + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col">

          <p className="text-[11px] text-brand-muted tracking-widest uppercase mb-3">
            {product.category}
          </p>

          <h1 className="font-display text-[52px] text-brand-dark leading-none tracking-wide mb-4">
            {product.name.toUpperCase()}
          </h1>

          <p className="text-[24px] font-semibold text-brand-dark mb-6">
            {formatPrice(product.price)}
          </p>

          <div className="border-t border-brand-border mb-6" />

          {/* Colour Selector */}
          <div className="mb-6">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-brand-text mb-3">
              Colour — <span className="font-normal text-brand-muted">{selectedColour}</span>
            </p>
            <div className="flex gap-3">
              {product.colours.map((colour) => (
                <button
                  key={colour.name}
                  title={colour.name}
                  onClick={() => setSelectedColour(colour.name)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColour === colour.name ? "border-brand-dark scale-110" : "border-transparent hover:border-brand-muted"}`}
                  style={{ backgroundColor: colour.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-brand-text">
                Size
                {sizeError && (
                  <span className="ml-2 text-red-500 font-normal normal-case tracking-normal">
                    — Please select a size
                  </span>
                )}
              </p>
              <button className="text-[11px] text-brand-primary underline hover:text-brand-dark transition-colors">
                Size Guide
              </button>
            </div>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    setSelectedSize(size);
                    setSizeError(false);
                  }}
                  className={`px-4 py-2.5 border text-[12px] font-medium transition-all min-w-[52px] ${
                    selectedSize === size
                      ? "bg-brand-dark text-white border-brand-dark"
                      : sizeError
                        ? "border-red-400 text-brand-muted hover:border-brand-primary"
                        : "border-brand-border text-brand-muted hover:border-brand-primary hover:text-brand-primary"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart + Wishlist */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-3 py-4 text-[13px] font-semibold tracking-widest uppercase transition-all duration-200 ${
                added
                  ? "bg-green-700 text-white"
                  : "bg-brand-primary text-white hover:bg-brand-dark"
              }`}
            >
              <ShoppingBag size={16} />
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>

            <button
              aria-label="Add to wishlist"
              className="w-14 h-14 border border-brand-border flex items-center justify-center text-brand-dark hover:text-brand-primary hover:border-brand-primary transition-all"
            >
              <Heart size={18} strokeWidth={1.8} />
            </button>
          </div>

          {/* Description */}
          <div className="border-t border-brand-border pt-6">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-brand-text mb-3">
              About this product
            </p>
            <p className="text-[14px] text-brand-muted leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Shipping Note */}
          <div className="mt-6 bg-white border border-brand-border px-5 py-4">
            <p className="text-[12px] text-brand-muted leading-relaxed">
              🚚 <span className="font-medium text-brand-text">Free delivery</span> on orders over KES 10,000.
              Standard delivery 2–5 business days within Kenya.
              Returns accepted within 24 hours of delivery.
            </p>
          </div>

        </div>
      </div>

      {/* Related Products */}
      <section className="px-10 py-16 border-t border-brand-border">
        <h2 className="font-display text-[36px] text-brand-dark leading-none tracking-wide mb-8">
          YOU MAY ALSO LIKE
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {RELATED.filter((r) => r.slug !== slug).map((item) => (
            <Link key={item.id} href={`/product/${item.slug}`} className="group">
              <div className="relative overflow-hidden bg-[#EDE8E2] mb-3" style={{ aspectRatio: "3/4" }}>
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="text-[14px] font-medium text-brand-text mb-1">{item.name}</p>
              <p className="text-[15px] font-semibold text-brand-dark">{formatPrice(item.price)}</p>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}
