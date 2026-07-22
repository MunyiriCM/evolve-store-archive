"use client";

import { use, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart, ChevronLeft, MessageCircle } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { PRODUCTS } from "@/lib/products-data";

export default function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);

  const product = PRODUCTS.find((p) => p.slug === slug) ?? PRODUCTS[0];

  const [selectedSize,   setSelectedSize]   = useState("");
  const [selectedColour, setSelectedColour] = useState(product.colours[0].name);
  const [showBack,       setShowBack]       = useState(false);
  const [added,          setAdded]          = useState(false);
  const [sizeError,      setSizeError]      = useState(false);

  const addItem         = useCartStore((s) => s.addItem);
  const toggleWishlist  = useWishlistStore((s) => s.toggleItem);
  const wishlisted      = useWishlistStore((s) => s.isWishlisted(product.id));

  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);
  const isWishlisted = mounted && wishlisted;

  const currentColour = product.colours.find((c) => c.name === selectedColour) ?? product.colours[0];
  const activeImage = showBack && currentColour.back ? currentColour.back : currentColour.image;

  const isOneSize = product.sizes[0] === "One Size";

  const related = PRODUCTS
    .filter((p) => p.categorySlug === product.categorySlug && p.slug !== product.slug)
    .slice(0, 4);
  const relatedFinal = related.length >= 4
    ? related
    : [...related, ...PRODUCTS.filter((p) => p.slug !== product.slug && !related.includes(p))].slice(0, 4);

  const whatsappMessage = "Hi, I have a question about the " + product.name;
  const whatsappUrl = "https://wa.me/2540141437239?text=" + encodeURIComponent(whatsappMessage);

  function handleColourChange(name: string) {
    setSelectedColour(name);
    setShowBack(false);
  }

  function handleAddToCart() {
    if (!isOneSize && !selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);

    addItem({
      productId: product.id,
      name:      product.name,
      price:     Number(product.price),
      quantity:  1,
      image:     currentColour.image,
      size:      isOneSize ? "One Size" : selectedSize,
      colour:    selectedColour,
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  function handleWishlistToggle() {
    toggleWishlist({
      id:    product.id,
      name:  product.name,
      slug:  product.slug,
      price: product.price,
      image: currentColour.image,
    });
  }

  return (
    <div className="bg-brand-bg min-h-screen">

      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-brand-primary transition-colors">Shop</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">{product.name}</span>
      </div>

      <div className="px-10 pt-6">
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-[12px] text-brand-muted hover:text-brand-primary transition-colors tracking-wide uppercase"
        >
          <ChevronLeft size={14} />
          Back to Shop
        </Link>
      </div>

      <div className="px-10 py-8 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">

        <div className="flex flex-col gap-4">
          <div className="relative overflow-hidden bg-[#EDE8E2]" style={{ aspectRatio: "3/4" }}>
            <Image
              src={activeImage}
              alt={product.name + " — " + selectedColour + (showBack ? " (back)" : "")}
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

          {currentColour.back && (
            <div className="flex gap-3">
              <button
                onClick={() => setShowBack(false)}
                className={`relative overflow-hidden flex-shrink-0 w-20 h-24 border-2 transition-all ${
                  !showBack ? "border-brand-dark" : "border-transparent hover:border-brand-muted"
                }`}
              >
                <Image src={currentColour.image} alt={product.name + " front"} fill className="object-cover" />
                <span className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-[9px] text-center py-0.5 tracking-widest uppercase">
                  Front
                </span>
              </button>
              <button
                onClick={() => setShowBack(true)}
                className={`relative overflow-hidden flex-shrink-0 w-20 h-24 border-2 transition-all ${
                  showBack ? "border-brand-dark" : "border-transparent hover:border-brand-muted"
                }`}
              >
                <Image src={currentColour.back} alt={product.name + " back"} fill className="object-cover" />
                <span className="absolute bottom-0 inset-x-0 bg-black/50 text-white text-[9px] text-center py-0.5 tracking-widest uppercase">
                  Back
                </span>
              </button>
            </div>
          )}
        </div>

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

          <div className="mb-6">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-brand-text mb-3">
              Colour — <span className="font-normal text-brand-muted">{selectedColour}</span>
            </p>
            <div className="flex gap-3">
              {product.colours.map((c) => (
                <button
                  key={c.name}
                  title={c.name}
                  onClick={() => handleColourChange(c.name)}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    selectedColour === c.name ? "border-brand-dark scale-110" : "border-transparent hover:border-brand-muted"
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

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
              <Link
                href="/sizing"
                className="text-[11px] text-brand-primary underline hover:text-brand-dark transition-colors"
              >
                Size Guide
              </Link>
            </div>
            <div className="flex gap-2 flex-wrap">
              {product.sizes.map((size) => (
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
              onClick={handleWishlistToggle}
              aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              className={`w-14 h-14 border flex items-center justify-center transition-all ${
                isWishlisted
                  ? "border-brand-primary text-brand-primary bg-brand-primary/5"
                  : "border-brand-border text-brand-dark hover:text-brand-primary hover:border-brand-primary"
              }`}
            >
              <Heart size={18} strokeWidth={1.8} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="border-t border-brand-border pt-6">
            <p className="text-[12px] font-semibold tracking-[0.12em] uppercase text-brand-text mb-3">
              About this product
            </p>
            <p className="text-[14px] text-brand-muted leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-6 bg-white border border-brand-border px-5 py-4 flex items-center justify-between gap-4">
            <p className="text-[12px] text-brand-muted leading-relaxed">
              Have a question about this product? Chat with us directly.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[12px] font-semibold tracking-widest uppercase text-brand-primary hover:text-brand-dark transition-colors whitespace-nowrap flex-shrink-0"
            >
              <MessageCircle size={16} />
              WhatsApp Us
            </a>
          </div>

        </div>
      </div>

      {relatedFinal.length > 0 && (
        <section className="px-10 py-16 border-t border-brand-border">
          <h2 className="font-display text-[36px] text-brand-dark leading-none tracking-wide mb-8">
            YOU MAY ALSO LIKE
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {relatedFinal.map((item) => (
              <Link key={item.id} href={`/product/${item.slug}`} className="group">
                <div className="relative overflow-hidden bg-[#EDE8E2] mb-3" style={{ aspectRatio: "3/4" }}>
                  <Image
                    src={item.colours[0].image}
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
      )}

    </div>
  );
}
