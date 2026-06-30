"use client";

import { use, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart, ChevronLeft } from "lucide-react";
import { formatPrice, getProductImage } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import type { WCProduct, WCVariation } from "@/types/woocommerce";

// ── Fallback Products ─────────────────────────────────────
const FALLBACK: Record<string, Partial<WCProduct>> = {
  "drift-hoodie": {
    id: 3, name: "Drift Hoodie", slug: "drift-hoodie", price: "5600",
    categories: [{ id:2, name:"Outerwear", slug:"outerwear" }],
    tags: [{ id:2, name:"Best Seller", slug:"best-seller" }],
    description: "<p>The Drift Hoodie is built for those who move with purpose. Crafted from a heavyweight cotton-fleece blend, it offers warmth without bulk. Features a kangaroo pocket, adjustable drawstring hood, and ribbed cuffs.</p>",
    images: [{ id:1, src:"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=900&auto=format&fit=crop", name:"", alt:"Drift Hoodie" }, { id:2, src:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop", name:"", alt:"Drift Hoodie 2" }],
    attributes: [{ id:1, name:"Size", position:0, visible:true, variation:true, options:["XS","S","M","L","XL"] }, { id:2, name:"Colour", position:1, visible:true, variation:true, options:["Clay","Stone","Ink"] }],
    variations: [],
  },
  "field-tee": {
    id: 1, name: "Field Tee", slug: "field-tee", price: "2800",
    categories: [{ id:1, name:"Tops", slug:"tops" }],
    tags: [{ id:1, name:"New", slug:"new" }],
    description: "<p>The Field Tee is a clean essential built to last. Made from 100% organic cotton with a relaxed fit and reinforced stitching.</p>",
    images: [{ id:1, src:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=900&auto=format&fit=crop", name:"", alt:"Field Tee" }],
    attributes: [{ id:1, name:"Size", position:0, visible:true, variation:true, options:["XS","S","M","L","XL"] }, { id:2, name:"Colour", position:1, visible:true, variation:true, options:["Stone","Ink"] }],
    variations: [],
  },
  "wool-beanie": {
    id: 8, name: "Wool Beanie", slug: "wool-beanie", price: "1500",
    categories: [{ id:4, name:"Accessories", slug:"accessories" }],
    tags: [{ id:2, name:"Best Seller", slug:"best-seller" }],
    description: "<p>A clean minimal beanie knitted from a merino wool blend. Sits just above the ears for a contemporary fit.</p>",
    images: [{ id:1, src:"https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=900&auto=format&fit=crop", name:"", alt:"Wool Beanie" }],
    attributes: [{ id:1, name:"Size", position:0, visible:true, variation:true, options:["One Size"] }, { id:2, name:"Colour", position:1, visible:true, variation:true, options:["Stone","Ink"] }],
    variations: [],
  },
  "switch-cargo": {
    id: 5, name: "Switch Cargo", slug: "switch-cargo", price: "5100",
    categories: [{ id:3, name:"Bottoms", slug:"bottoms" }],
    tags: [{ id:1, name:"New", slug:"new" }],
    description: "<p>The Switch Cargo reimagines utility wear for the modern city. Six pockets, tapered leg, and an adjustable waistband.</p>",
    images: [{ id:1, src:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=900&auto=format&fit=crop", name:"", alt:"Switch Cargo" }],
    attributes: [{ id:1, name:"Size", position:0, visible:true, variation:true, options:["XS","S","M","L","XL"] }, { id:2, name:"Colour", position:1, visible:true, variation:true, options:["Stone","Olive"] }],
    variations: [],
  },
};

const FALLBACK_RELATED = [
  { id:1,  name:"Field Tee",    slug:"field-tee",    price:"2800", images:[{ id:1, src:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop", name:"", alt:"Field Tee"    }] },
  { id:8,  name:"Wool Beanie",  slug:"wool-beanie",  price:"1500", images:[{ id:1, src:"https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=600&auto=format&fit=crop", name:"", alt:"Wool Beanie"  }] },
  { id:5,  name:"Switch Cargo", slug:"switch-cargo", price:"5100", images:[{ id:1, src:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=600&auto=format&fit=crop", name:"", alt:"Switch Cargo" }] },
  { id:3,  name:"Drift Hoodie", slug:"drift-hoodie", price:"5600", images:[{ id:1, src:"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop", name:"", alt:"Drift Hoodie" }] },
];

// ── Colour Swatches ───────────────────────────────────────
const COLOUR_MAP: Record<string, string> = {
  Clay:  "#C46230",
  Stone: "#C8BFB0",
  Ink:   "#2C2C3A",
  Olive: "#5C6040",
};

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  const [product,        setProduct]        = useState<Partial<WCProduct> | null>(null);
  const [variations,     setVariations]     = useState<WCVariation[]>([]);
  const [related,        setRelated]        = useState<Partial<WCProduct>[]>([]);
  const [loading,        setLoading]        = useState(true);
  const [selectedSize,   setSelectedSize]   = useState("");
  const [selectedColour, setSelectedColour] = useState("");
  const [activeImage,    setActiveImage]    = useState(0);
  const [added,          setAdded]          = useState(false);
  const [sizeError,      setSizeError]      = useState(false);

  const addItem = useCartStore((s) => s.addItem);
  const toggleWishlist  = useWishlistStore((s) => s.toggleItem);
  const isWishlisted    = useWishlistStore((s) => s.isWishlisted(product?.id ?? 0));

  // ── Fetch product data ────────────────────────────────
  useEffect(() => {
    async function fetchProduct() {
      setLoading(true);
      try {
        const res = await fetch(`/api/products/${slug}`);
        if (!res.ok) throw new Error("API unavailable");
        const data: WCProduct = await res.json();
        setProduct(data);

        // Set default colour to first option
        const colourAttr = data.attributes?.find(
          (a) => a.name.toLowerCase() === "colour"
        );
        if (colourAttr?.options?.[0]) {
          setSelectedColour(colourAttr.options[0]);
        }

        // Fetch variations if product is variable type
        if (data.type === "variable" && data.id) {
          const varRes = await fetch(`/api/products/${slug}/variations`);
          if (varRes.ok) setVariations(await varRes.json());
        }

        // Fetch related products
        if (data.id) {
          const relRes = await fetch(`/api/products/${slug}/related`);
          if (relRes.ok) setRelated(await relRes.json());
        }
      } catch {
        // API not available — use fallback data
        const fallback = FALLBACK[slug] ?? FALLBACK["drift-hoodie"];
        setProduct(fallback);
        const colourAttr = fallback.attributes?.find(
          (a) => a.name.toLowerCase() === "colour"
        );
        if (colourAttr?.options?.[0]) {
          setSelectedColour(colourAttr.options[0]);
        }
        setRelated(
          FALLBACK_RELATED.filter((r) => r.slug !== slug) as Partial<WCProduct>[]
        );
      } finally {
        setLoading(false);
      }
    }
    fetchProduct();
  }, [slug]);

  // ── Add to Cart ───────────────────────────────────────
  function handleAddToCart() {
    if (!product) return;
    const sizes = product.attributes?.find(
      (a) => a.name.toLowerCase() === "size"
    )?.options ?? [];
    const isOneSize = sizes[0] === "One Size";

    if (!isOneSize && !selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);

    // Find matching variation if product has variations
    const matchedVariation = variations.find((v) =>
      v.attributes.every((attr) => {
        if (attr.name.toLowerCase() === "size")   return attr.option === selectedSize;
        if (attr.name.toLowerCase() === "colour") return attr.option === selectedColour;
        return true;
      })
    );

    addItem({
      productId:   product.id!,
      variationId: matchedVariation?.id,
      name:        product.name!,
      price:       Number(matchedVariation?.price ?? product.price ?? 0),
      quantity:    1,
      image:       getProductImage(product.images ?? []),
      size:        isOneSize ? "One Size" : selectedSize,
      colour:      selectedColour,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  // ── Loading State ─────────────────────────────────────
  if (loading) {
    return (
      <div className="bg-brand-bg min-h-screen px-10 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto animate-pulse">
          <div className="bg-brand-border" style={{ aspectRatio: "3/4" }} />
          <div className="flex flex-col gap-4">
            <div className="h-3 bg-brand-border rounded w-1/4" />
            <div className="h-12 bg-brand-border rounded w-3/4" />
            <div className="h-6 bg-brand-border rounded w-1/4" />
            <div className="h-px bg-brand-border" />
            <div className="h-4 bg-brand-border rounded w-1/2" />
            <div className="h-4 bg-brand-border rounded w-1/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  const sizes = product.attributes?.find(
    (a) => a.name.toLowerCase() === "size"
  )?.options ?? [];
  const colours = product.attributes?.find(
    (a) => a.name.toLowerCase() === "colour"
  )?.options ?? [];
  const tag     = product.tags?.[0]?.name ?? "";
  const catName = product.categories?.[0]?.name ?? "";

  // Strip HTML from WooCommerce description
  const description = product.description
    ? product.description.replace(/<[^>]*>/g, "").trim()
    : "";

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
        <Link href="/shop" className="inline-flex items-center gap-2 text-[12px] text-brand-muted hover:text-brand-primary transition-colors tracking-wide uppercase">
          <ChevronLeft size={14} />
          Back to Shop
        </Link>
      </div>

      {/* Main Layout */}
      <div className="px-10 py-8 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">

        {/* Left: Images */}
        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden bg-[#EDE8E2]" style={{ aspectRatio: "3/4" }}>
            <Image
              src={product.images?.[activeImage]?.src ?? getProductImage(product.images ?? [])}
              alt={product.name ?? ""}
              fill
              className="object-cover"
              priority
            />
            {tag && (
              <span className={`product-tag ${tag === "Best Seller" ? "bg-brand-dark" : "bg-brand-primary"}`}>
                {tag}
              </span>
            )}
          </div>

          {/* Thumbnail Strip */}
          {(product.images?.length ?? 0) > 1 && (
            <div className="flex gap-3">
              {product.images?.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`relative overflow-hidden flex-shrink-0 w-20 h-24 border-2 transition-all ${activeImage === i ? "border-brand-dark" : "border-transparent hover:border-brand-muted"}`}
                >
                  <Image src={img.src} alt={img.alt || product.name || ""} fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col">
          <p className="text-[11px] text-brand-muted tracking-widest uppercase mb-3">{catName}</p>

          <h1 className="font-display text-[52px] text-brand-dark leading-none tracking-wide mb-4">
            {product.name?.toUpperCase()}
          </h1>

          <p className="text-[24px] font-semibold text-brand-dark mb-6">
            {formatPrice(product.price ?? "0")}
          </p>

          <div className="border-t border-brand-border mb-6" />

          {/* Colour Selector */}
          {colours.length > 0 && (
            <div className="mb-6">
              <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-brand-text mb-3">
                Colour — <span className="font-normal text-brand-muted">{selectedColour}</span>
              </p>
              <div className="flex gap-3">
                {colours.map((colour) => (
                  <button
                    key={colour}
                    title={colour}
                    onClick={() => setSelectedColour(colour)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColour === colour ? "border-brand-dark scale-110" : "border-transparent hover:border-brand-muted"}`}
                    style={{ backgroundColor: COLOUR_MAP[colour] ?? "#ccc" }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {sizes.length > 0 && (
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
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => { setSelectedSize(size); setSizeError(false); }}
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
          )}

          {/* Add to Cart + Wishlist */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              className={`flex-1 flex items-center justify-center gap-3 py-4 text-[13px] font-semibold tracking-widest uppercase transition-all duration-200 ${
                added ? "bg-green-700 text-white" : "bg-brand-primary text-white hover:bg-brand-dark"
              }`}
            >
              <ShoppingBag size={16} />
              {added ? "Added to Cart ✓" : "Add to Cart"}
            </button>
            <button
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              onClick={() => {
                if (!product) return;
                toggleWishlist({
                  id:    product.id!,
                  name:  product.name!,
                  slug:  product.slug!,
                  price: product.price ?? "0",
                  image: getProductImage(product.images ?? []),
                });
              }}
              className={`w-14 h-14 border flex items-center justify-center transition-all ${
                isWishlisted
                  ? "border-brand-primary text-brand-primary bg-brand-primary/5"
                  : "border-brand-border text-brand-dark hover:text-brand-primary hover:border-brand-primary"
              }`}
            >
              <Heart
                size={18}
                strokeWidth={1.8}
                fill={isWishlisted ? "currentColor" : "none"}
              />
            </button>
          </div>

          {/* Description */}
          {description && (
            <div className="border-t border-brand-border pt-6">
              <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-brand-text mb-3">
                About this product
              </p>
              <p className="text-[14px] text-brand-muted leading-relaxed">{description}</p>
            </div>
          )}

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
      {related.length > 0 && (
        <section className="px-10 py-16 border-t border-brand-border">
          <h2 className="font-display text-[36px] text-brand-dark leading-none tracking-wide mb-8">
            YOU MAY ALSO LIKE
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.filter((r) => r.slug !== slug).slice(0, 4).map((item) => (
              <Link key={item.id} href={`/product/${item.slug}`} className="group">
                <div className="relative overflow-hidden bg-[#EDE8E2] mb-3" style={{ aspectRatio: "3/4" }}>
                  <Image
                    src={getProductImage(item.images ?? [])}
                    alt={item.name ?? ""}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="text-[14px] font-medium text-brand-text mb-1">{item.name}</p>
                <p className="text-[15px] font-semibold text-brand-dark">{formatPrice(item.price ?? "0")}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
