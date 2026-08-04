"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { getAllProducts, type Product } from "@/lib/sanityQueries";

const CATEGORY_DISPLAY = [
  { name: "Outerwear", slug: "outerwear",   image: "/products/classic-tee-white.jpg" },
  { name: "Tops",      slug: "tops",        image: "/products/classic-tee-black.jpg" },
  { name: "Kids",      slug: "kids",        image: "/products/kids-set.jpg"          },
];

// ── Hero Collage Images ────────────────────────────────────
// Kept as static local images since these are purely
// decorative and not tied to actual sellable products
const HERO_COLLAGE = [
  { src: "/products/classic-hoodie-black.jpg",       alt: "Classic Hoodie — Black"        },
  { src: "/products/short-sleeve-hoodie-orange.jpg",  alt: "Short Sleeve Hoodie — Orange"  },
  { src: "/products/classic-tee-blue.jpg",            alt: "Classic Tee — Blue"            },
  { src: "/products/sweatpants-red.jpg",              alt: "Classic Sweatpants — Red"      },
  { src: "/products/waffle-tee-pink.jpg",             alt: "Waffle Tee — Pink"             },
  { src: "/products/classic-hoodie-white.jpg",        alt: "Classic Hoodie — White"        },
];

// ── Curated Featured Picks ─────────────────────────────────
const FEATURED_PICKS = [
  { slug: "classic-tee",         colour: "Blue"   },
  { slug: "short-sleeve-hoodie", colour: "Orange" },
  { slug: "waffle-tee",          colour: "Pink"   },
  { slug: "classic-polo",        colour: "Cream"  },
];

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading,  setLoading]  = useState(true);

  useEffect(() => {
    getAllProducts()
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load products from Sanity:", err);
        setLoading(false);
      });
  }, []);

  const featured = FEATURED_PICKS
    .map((pick) => {
      const product = products.find((p) => p.slug === pick.slug);
      if (!product) return null;
      const colour = product.colours.find((c) => c.name === pick.colour) ?? product.colours[0];
      return { ...product, displayImage: colour.image, displayColour: colour.name };
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);

  return (
    <div className="bg-brand-bg">

      {/* ── HERO ───────────────────────────────────────── */}
      <section className="min-h-[88vh] grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        <div className="flex flex-col justify-end px-10 pb-16 pt-20 bg-brand-bg relative z-10">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-5">
            New Season Collection
          </p>

          <h1
            className="font-display leading-none text-brand-dark mb-6"
            style={{ fontSize: "clamp(80px, 10vw, 140px)" }}
          >
            ARE YOU<br />
            READY FOR<br />
            THE NEXT<br />
            <span style={{ WebkitTextStroke: "2px #C46230", color: "transparent" }}>
              CHAPTER
            </span>
          </h1>

          <p className="text-[15px] font-light leading-relaxed text-brand-muted max-w-[360px] mb-10">
            Premium streetwear built for those who move with intention.
            Crafted for East Africa&apos;s next generation.
          </p>

          <div className="flex gap-4 items-center">
            <Link href="/shop" className="btn-primary">Shop Collection</Link>
            <Link href="/about" className="btn-ghost">Our Story</Link>
          </div>
        </div>

        <div className="relative min-h-[50vw] md:min-h-0 grid grid-cols-3 grid-rows-2 gap-1 p-1 bg-brand-border">
          {HERO_COLLAGE.map((img, i) => (
            <div key={i} className="relative overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                priority={i < 3}
              />
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES ─────────────────────────────────── */}
      <section className="px-10 py-16 border-t border-brand-border">
        <p className="section-label">Shop by Category</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {CATEGORY_DISPLAY.map((cat) => {
            const count = products.filter((p) => p.categorySlug === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                className="group relative overflow-hidden"
                style={{ aspectRatio: "3/4" }}
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="font-display text-[32px] text-white leading-none tracking-wide">
                    {cat.name.toUpperCase()}
                  </p>
                  <p className="text-[11px] text-white/70 tracking-widest uppercase mt-1">
                    {loading ? "..." : `${count} ${count === 1 ? "style" : "styles"}`}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── FEATURED ───────────────────────────────────── */}
      <section className="px-10 py-16 border-t border-brand-border">

        <div className="flex items-end justify-between mb-9">
          <h2 className="font-display text-[48px] text-brand-dark leading-none tracking-wide">
            FEATURED
          </h2>
          <Link
            href="/shop"
            className="text-[12px] font-medium tracking-widest uppercase text-brand-primary border-b border-brand-primary pb-0.5 hover:text-brand-dark hover:border-brand-dark transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {featured.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden bg-[#EDE8E2] mb-3" style={{ aspectRatio: "3/4" }}>
                <Image
                  src={product.displayImage}
                  alt={`${product.name} — ${product.displayColour}`}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {product.tag && (
                  <span className={`product-tag ${product.tag === "Best Seller" ? "bg-brand-dark" : "bg-brand-primary"}`}>
                    {product.tag}
                  </span>
                )}

                <div className="absolute bottom-0 left-0 right-0 bg-brand-dark text-white text-center py-3 text-[11px] font-semibold tracking-widest uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  + Add to Cart
                </div>
              </div>

              <p className="text-[11px] text-brand-muted tracking-widest uppercase mb-1">
                {product.category}
              </p>
              <p className="text-[14px] font-medium text-brand-text mb-1">
                {product.name}
              </p>
              <p className="text-[15px] font-semibold text-brand-dark">
                {formatPrice(product.price)}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ── BRAND STRIP ────────────────────────────────── */}
      <section className="bg-brand-dark px-10 py-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center border-t border-brand-border">
        <div>
          <h2
            className="font-display leading-none text-white tracking-wide"
            style={{ fontSize: "clamp(48px, 6vw, 80px)" }}
          >
            BUILT<br />FOR<br />
            <span style={{ WebkitTextStroke: "1.5px #DF7A26", color: "transparent" }}>
              MOVERS
            </span>
          </h2>
        </div>
        <div>
          <p className="text-[15px] font-light leading-relaxed text-white/65 mb-8">
            EVOLVE is the lifestyle and merchandise brand of Evolution Nexus,
            created to inspire intentional growth and purposeful living.
            Every product is a reminder that becoming is a daily choice.
          </p>
          <p className="font-display text-[24px] text-brand-accent tracking-wide">
            BECOME. EVERYDAY.
          </p>
        </div>
      </section>

      {/* ── NEWSLETTER ─────────────────────────────────── */}
      <NewsletterSection />

    </div>
  );
}

// ── Newsletter Section ────────────────────────────────────
function NewsletterSection() {
  const [email,    setEmail]    = useState("");
  const [status,   setStatus]   = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/subscribe", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ email }),
      });
      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
        setErrorMsg(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again.");
    }
  }

  return (
    <section className="px-10 py-20 text-center border-t border-brand-border">
      <h2 className="font-display text-[52px] text-brand-dark leading-none tracking-wide mb-3">
        STAY IN THE LOOP
      </h2>
      <p className="text-[14px] text-brand-muted mb-8">
        New drops, exclusive offers, and early access — straight to your inbox.
      </p>

      {status === "success" ? (
        <p className="text-[14px] text-green-700 font-medium max-w-md mx-auto">
          You&apos;re subscribed! Check your inbox for a welcome email.
        </p>
      ) : (
        <form onSubmit={handleSubscribe} className="flex max-w-md mx-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="flex-1 px-5 py-3.5 border border-brand-border bg-white text-brand-text text-[14px] outline-none focus:border-brand-primary transition-colors placeholder:text-brand-muted"
          />
          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-primary whitespace-nowrap disabled:opacity-60"
          >
            {status === "loading" ? "..." : "Subscribe"}
          </button>
        </form>
      )}

      {status === "error" && (
        <p className="text-[12px] text-red-500 mt-3">{errorMsg}</p>
      )}
    </section>
  );
}
