import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";

// ── Product Data ─────────────────────────────────────────
// Temporary mock data matching the CSV products
// These will be replaced with real WooCommerce API calls
// in Phase 3 when WooCommerce is set up on Shujaa Host
const FEATURED_PRODUCTS = [
  {
    id: 1,
    name: "Drift Hoodie",
    slug: "drift-hoodie",
    price: "5600",
    category: "Outerwear",
    colour: "Clay",
    tag: "Best Seller",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Field Tee",
    slug: "field-tee",
    price: "2800",
    category: "Tops",
    colour: "Stone",
    tag: "New",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Wool Beanie",
    slug: "wool-beanie",
    price: "1500",
    category: "Accessories",
    colour: "Stone",
    tag: "Best Seller",
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=600&auto=format&fit=crop",
  },
  {
    id: 4,
    name: "Switch Cargo",
    slug: "switch-cargo",
    price: "5100",
    category: "Bottoms",
    colour: "Stone",
    tag: "New",
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=600&auto=format&fit=crop",
  },
];

const CATEGORIES = [
  {
    name: "MEN",
    slug: "men",
    count: "24 styles",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "WOMEN",
    slug: "women",
    count: "28 styles",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "KIDS",
    slug: "kids",
    count: "16 styles",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=600&auto=format&fit=crop",
  },
  {
    name: "SPORT",
    slug: "sportswear",
    count: "12 styles",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=600&auto=format&fit=crop",
  },
];

export default function HomePage() {
  return (
    <div className="bg-brand-bg">

      {/* ── HERO ───────────────────────────────────────── */}
      <section className="min-h-[88vh] grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        {/* Left — Text Content */}
        <div className="flex flex-col justify-end px-10 pb-16 pt-20 bg-brand-bg relative z-10">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-5">
            New Season — 2025 Collection
          </p>

          <h1 className="font-display leading-none text-brand-dark mb-6"
              style={{ fontSize: "clamp(80px, 10vw, 140px)" }}>
            DON&apos;T<br />
            JUST<br />
            <span style={{
              WebkitTextStroke: "2px #C46230",
              color: "transparent",
            }}>
              EXIST
            </span>
          </h1>

          <p className="text-[15px] font-light leading-relaxed text-brand-muted max-w-[360px] mb-10">
            Premium streetwear built for those who move with intention.
            Crafted for East Africa&apos;s next generation.
          </p>

          <div className="flex gap-4 items-center">
            <Link href="/shop" className="btn-primary">
              Shop Collection
            </Link>
            <Link href="/about" className="btn-ghost">
              Our Story
            </Link>
          </div>
        </div>

        {/* Right — Hero Image */}
        <div className="relative min-h-[50vw] md:min-h-0">
          <Image
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=900&auto=format&fit=crop"
            alt="Evolve — new season collection"
            fill
            className="object-cover"
            priority
          />
          {/* Gradient overlay blending image into left panel */}
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-transparent to-transparent md:block hidden" />

          {/* New Drop Badge */}
          <div className="absolute bottom-10 right-10 bg-brand-primary text-white
                          w-24 h-24 rounded-full flex flex-col items-center
                          justify-center font-display text-[13px] tracking-wide
                          text-center leading-tight">
            NEW<br />DROP<br />2025
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ─────────────────────────────────── */}
      <section className="px-10 py-16 border-t border-brand-border">
        <p className="section-label">Shop by Category</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => (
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
                className="object-cover transition-transform duration-500
                           group-hover:scale-105"
              />
              {/* Dark gradient overlay at bottom */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 to-transparent" />

              {/* Category name and count */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display text-[32px] text-white leading-none tracking-wide">
                  {cat.name}
                </p>
                <p className="text-[11px] text-white/70 tracking-widest uppercase mt-1">
                  {cat.count}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── BEST SELLERS ───────────────────────────────── */}
      <section className="px-10 py-16 border-t border-brand-border">

        {/* Section Header */}
        <div className="flex items-end justify-between mb-9">
          <h2 className="font-display text-[48px] text-brand-dark leading-none tracking-wide">
            BEST SELLERS
          </h2>
          <Link
            href="/shop"
            className="text-[12px] font-medium tracking-widest uppercase
                       text-brand-primary border-b border-brand-primary pb-0.5
                       hover:text-brand-dark hover:border-brand-dark transition-colors"
          >
            View All
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {FEATURED_PRODUCTS.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="group cursor-pointer"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden bg-[#EDE8E2] mb-3"
                   style={{ aspectRatio: "3/4" }}>
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-500
                             group-hover:scale-105"
                />

                {/* Tag — New or Best Seller */}
                <span className={`product-tag ${product.tag === "Best Seller" ? "bg-brand-dark" : "bg-brand-primary"}`}>
                  {product.tag}
                </span>

                {/* Quick Add — slides up on hover */}
                <div className="absolute bottom-0 left-0 right-0 bg-brand-dark
                                text-white text-center py-3 text-[11px]
                                font-semibold tracking-widest uppercase
                                translate-y-full group-hover:translate-y-0
                                transition-transform duration-300">
                  + Add to Cart
                </div>
              </div>

              {/* Product Info */}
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

        {/* Left — Large Headline */}
        <div>
          <h2 className="font-display leading-none text-white tracking-wide"
              style={{ fontSize: "clamp(48px, 6vw, 80px)" }}>
            BUILT<br />
            FOR<br />
            <span style={{
              WebkitTextStroke: "1.5px #DF7A26",
              color: "transparent",
            }}>
              MOVERS
            </span>
          </h2>
        </div>

        {/* Right — Body Text and Stats */}
        <div>
          <p className="text-[15px] font-light leading-relaxed text-white/65 mb-8">
            Evolve is more than clothing — it&apos;s a statement of intent.
            Every piece is crafted for East Africa&apos;s next generation:
            those who move with purpose, live with ambition, and refuse
            to be defined by anyone else&apos;s limits.
          </p>

          {/* Stats Row */}
          <div className="flex gap-10">
            <div>
              <p className="font-display text-[36px] text-brand-accent leading-none">
                12K+
              </p>
              <p className="text-[11px] text-white/50 tracking-widest uppercase mt-1">
                Customers
              </p>
            </div>
            <div>
              <p className="font-display text-[36px] text-brand-accent leading-none">
                EA
              </p>
              <p className="text-[11px] text-white/50 tracking-widest uppercase mt-1">
                5 Countries
              </p>
            </div>
            <div>
              <p className="font-display text-[36px] text-brand-accent leading-none">
                30+
              </p>
              <p className="text-[11px] text-white/50 tracking-widest uppercase mt-1">
                Styles
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ─────────────────────────────────── */}
      <section className="px-10 py-20 text-center border-t border-brand-border">
        <h2 className="font-display text-[52px] text-brand-dark leading-none tracking-wide mb-3">
          STAY IN THE LOOP
        </h2>
        <p className="text-[14px] text-brand-muted mb-8">
          New drops, exclusive offers, and early access — straight to your inbox.
        </p>

        <div className="flex max-w-md mx-auto">
          <input
            type="email"
            placeholder="Your email address"
            className="flex-1 px-5 py-3.5 border border-brand-border
                       bg-white text-brand-text text-[14px]
                       outline-none focus:border-brand-primary
                       transition-colors placeholder:text-brand-muted"
          />
          <button className="btn-primary whitespace-nowrap">
            Subscribe
          </button>
        </div>
      </section>

    </div>
  );
}
