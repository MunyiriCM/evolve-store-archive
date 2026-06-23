import Link from "next/link";
import Image from "next/image";
import { formatPrice, getProductImage } from "@/lib/utils";
import { getProducts, getCategories } from "@/lib/woocommerce";
import type { WCProduct, WCCategory } from "@/types/woocommerce";

// ── Fallback Data ─────────────────────────────────────────
// Used when WooCommerce API is not yet available.
// Once WooCommerce is live these will never be shown.
const FALLBACK_PRODUCTS = [
  { id: 1,  name: "Drift Hoodie",  slug: "drift-hoodie",  price: "5600", categories: [{ name: "Outerwear" }], tags: [{ name: "Best Seller" }], images: [{ src: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop", alt: "Drift Hoodie" }] },
  { id: 2,  name: "Field Tee",     slug: "field-tee",     price: "2800", categories: [{ name: "Tops"      }], tags: [{ name: "New"         }], images: [{ src: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop", alt: "Field Tee"    }] },
  { id: 8,  name: "Wool Beanie",   slug: "wool-beanie",   price: "1500", categories: [{ name: "Accessories"}], tags: [{ name: "Best Seller" }], images: [{ src: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=600&auto=format&fit=crop", alt: "Wool Beanie"  }] },
  { id: 5,  name: "Switch Cargo",  slug: "switch-cargo",  price: "5100", categories: [{ name: "Bottoms"   }], tags: [{ name: "New"         }], images: [{ src: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=600&auto=format&fit=crop", alt: "Switch Cargo" }] },
];

const FALLBACK_CATEGORIES = [
  { id: 1, name: "Men",   slug: "men",       count: 24, image: { src: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=600&auto=format&fit=crop", alt: "Men" } },
  { id: 2, name: "Women", slug: "women",     count: 28, image: { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop", alt: "Women" } },
  { id: 3, name: "Kids",  slug: "kids",      count: 16, image: { src: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?q=80&w=600&auto=format&fit=crop", alt: "Kids" } },
  { id: 4, name: "Sport", slug: "sportswear",count: 12, image: { src: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=600&auto=format&fit=crop", alt: "Sport" } },
];

// ── Data Fetching ─────────────────────────────────────────
// These run on the server at request time.
// If the API call fails we fall back to mock data so the
// page never breaks — important during development.
async function fetchFeaturedProducts(): Promise<WCProduct[]> {
  try {
    const products = await getProducts({ featured: true, per_page: 4 });
    if (products.length > 0) return products;
    // If no featured products set yet, get latest 4
    return await getProducts({ per_page: 4, orderby: "date", order: "desc" });
  } catch {
    return FALLBACK_PRODUCTS as unknown as WCProduct[];
  }
}

async function fetchCategories(): Promise<WCCategory[]> {
  try {
    const cats = await getCategories();
    // Filter out the default "Uncategorized" category WooCommerce creates
    return cats.filter((c) => c.slug !== "uncategorized").slice(0, 4);
  } catch {
    return FALLBACK_CATEGORIES as unknown as WCCategory[];
  }
}

// ── Page Component ────────────────────────────────────────
// This is a Server Component — it fetches data on the server
// and renders HTML. No "use client" needed.
export default async function HomePage() {
  // Fetch both in parallel for better performance
  const [products, categories] = await Promise.all([
    fetchFeaturedProducts(),
    fetchCategories(),
  ]);

  return (
    <div className="bg-brand-bg">

      {/* ── HERO ───────────────────────────────────────── */}
      <section className="min-h-[88vh] grid grid-cols-1 md:grid-cols-2 overflow-hidden">

        {/* Left — Text Content */}
        <div className="flex flex-col justify-end px-10 pb-16 pt-20 bg-brand-bg relative z-10">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-5">
            New Season — 2025 Collection
          </p>

          <h1
            className="font-display leading-none text-brand-dark mb-6"
            style={{ fontSize: "clamp(80px, 10vw, 140px)" }}
          >
            DON&apos;T<br />
            JUST<br />
            <span style={{ WebkitTextStroke: "2px #C46230", color: "transparent" }}>
              EXIST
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

        {/* Right — Hero Image */}
        <div className="relative min-h-[50vw] md:min-h-0">
          <Image
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=900&auto=format&fit=crop"
            alt="Evolve — new season collection"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-transparent to-transparent hidden md:block" />
          <div className="absolute bottom-10 right-10 bg-brand-primary text-white w-24 h-24 rounded-full flex flex-col items-center justify-center font-display text-[13px] tracking-wide text-center leading-tight">
            NEW<br />DROP<br />2025
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ─────────────────────────────────── */}
      <section className="px-10 py-16 border-t border-brand-border">
        <p className="section-label">Shop by Category</p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.slug}`}
              className="group relative overflow-hidden"
              style={{ aspectRatio: "3/4" }}
            >
              {/* Category Image */}
              {cat.image ? (
                <Image
                  src={cat.image.src}
                  alt={cat.image.alt || cat.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                // Fallback if no image set in WooCommerce
                <div className="w-full h-full bg-brand-border" />
              )}

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/75 to-transparent" />

              {/* Category Name */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <p className="font-display text-[32px] text-white leading-none tracking-wide">
                  {cat.name.toUpperCase()}
                </p>
                <p className="text-[11px] text-white/70 tracking-widest uppercase mt-1">
                  {cat.count} {cat.count === 1 ? "style" : "styles"}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── BEST SELLERS ───────────────────────────────── */}
      <section className="px-10 py-16 border-t border-brand-border">

        <div className="flex items-end justify-between mb-9">
          <h2 className="font-display text-[48px] text-brand-dark leading-none tracking-wide">
            BEST SELLERS
          </h2>
          <Link
            href="/shop"
            className="text-[12px] font-medium tracking-widest uppercase text-brand-primary border-b border-brand-primary pb-0.5 hover:text-brand-dark hover:border-brand-dark transition-colors"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {products.map((product) => {
            // Get the first tag — "New", "Best Seller" etc.
            const tag     = product.tags?.[0]?.name ?? "";
            const imgSrc  = getProductImage(product.images);
            const catName = product.categories?.[0]?.name ?? "";

            return (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden bg-[#EDE8E2] mb-3" style={{ aspectRatio: "3/4" }}>
                  <Image
                    src={imgSrc}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Tag Badge */}
                  {tag && (
                    <span className={`product-tag ${tag === "Best Seller" ? "bg-brand-dark" : "bg-brand-primary"}`}>
                      {tag}
                    </span>
                  )}

                  {/* Quick Add */}
                  <div className="absolute bottom-0 left-0 right-0 bg-brand-dark text-white text-center py-3 text-[11px] font-semibold tracking-widest uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    + Add to Cart
                  </div>
                </div>

                <p className="text-[11px] text-brand-muted tracking-widest uppercase mb-1">
                  {catName}
                </p>
                <p className="text-[14px] font-medium text-brand-text mb-1">
                  {product.name}
                </p>
                <p className="text-[15px] font-semibold text-brand-dark">
                  {formatPrice(product.price)}
                </p>
              </Link>
            );
          })}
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
            Evolve is more than clothing — it&apos;s a statement of intent.
            Every piece is crafted for East Africa&apos;s next generation:
            those who move with purpose, live with ambition, and refuse
            to be defined by anyone else&apos;s limits.
          </p>
          <div className="flex gap-10">
            <div>
              <p className="font-display text-[36px] text-brand-accent leading-none">12K+</p>
              <p className="text-[11px] text-white/50 tracking-widest uppercase mt-1">Customers</p>
            </div>
            <div>
              <p className="font-display text-[36px] text-brand-accent leading-none">EA</p>
              <p className="text-[11px] text-white/50 tracking-widest uppercase mt-1">5 Countries</p>
            </div>
            <div>
              <p className="font-display text-[36px] text-brand-accent leading-none">30+</p>
              <p className="text-[11px] text-white/50 tracking-widest uppercase mt-1">Styles</p>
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
            className="flex-1 px-5 py-3.5 border border-brand-border bg-white text-brand-text text-[14px] outline-none focus:border-brand-primary transition-colors placeholder:text-brand-muted"
          />
          <button className="btn-primary whitespace-nowrap">Subscribe</button>
        </div>
      </section>

    </div>
  );
}
