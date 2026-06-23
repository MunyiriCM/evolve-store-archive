"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { SlidersHorizontal, X } from "lucide-react";
import { formatPrice, getProductImage } from "@/lib/utils";
import type { WCProduct, WCCategory } from "@/types/woocommerce";

// ── Fallback Data ─────────────────────────────────────────
const FALLBACK_PRODUCTS: Partial<WCProduct>[] = [
  { id: 1,  name: "Field Tee",      slug: "field-tee",      price: "2800", categories: [{ id:1, name:"Tops",        slug:"tops"        }], tags: [{ id:1, name:"New",         slug:"new"         }], images: [{ id:1, src:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop", name:"", alt:"Field Tee"      }] },
  { id: 2,  name: "Ridge Crewneck", slug: "ridge-crewneck", price: "4200", categories: [{ id:1, name:"Tops",        slug:"tops"        }], tags: [],                                                                                                                                                                                                  images: [{ id:2, src:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop", name:"", alt:"Ridge Crewneck" }] },
  { id: 3,  name: "Drift Hoodie",   slug: "drift-hoodie",   price: "5600", categories: [{ id:2, name:"Outerwear",   slug:"outerwear"   }], tags: [{ id:2, name:"Best Seller",  slug:"best-seller" }], images: [{ id:3, src:"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop", name:"", alt:"Drift Hoodie"    }] },
  { id: 4,  name: "Harbor Jacket",  slug: "harbor-jacket",  price: "8900", categories: [{ id:2, name:"Outerwear",   slug:"outerwear"   }], tags: [],                                                                                                                                                                                                  images: [{ id:4, src:"https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop", name:"", alt:"Harbor Jacket"  }] },
  { id: 5,  name: "Switch Cargo",   slug: "switch-cargo",   price: "5100", categories: [{ id:3, name:"Bottoms",     slug:"bottoms"     }], tags: [{ id:1, name:"New",         slug:"new"         }], images: [{ id:5, src:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=600&auto=format&fit=crop", name:"", alt:"Switch Cargo"   }] },
  { id: 6,  name: "Pace Jogger",    slug: "pace-jogger",    price: "4400", categories: [{ id:3, name:"Bottoms",     slug:"bottoms"     }], tags: [],                                                                                                                                                                                                  images: [{ id:6, src:"https://images.unsplash.com/photo-1602293589930-45821b6d11ce?q=80&w=600&auto=format&fit=crop", name:"", alt:"Pace Jogger"    }] },
  { id: 7,  name: "Anchor Cap",     slug: "anchor-cap",     price: "1800", categories: [{ id:4, name:"Accessories", slug:"accessories" }], tags: [],                                                                                                                                                                                                  images: [{ id:7, src:"https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=600&auto=format&fit=crop", name:"", alt:"Anchor Cap"     }] },
  { id: 8,  name: "Wool Beanie",    slug: "wool-beanie",    price: "1500", categories: [{ id:4, name:"Accessories", slug:"accessories" }], tags: [{ id:2, name:"Best Seller",  slug:"best-seller" }], images: [{ id:8, src:"https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=600&auto=format&fit=crop", name:"", alt:"Wool Beanie"    }] },
  { id: 9,  name: "Surplus Vest",   slug: "surplus-vest",   price: "6200", categories: [{ id:2, name:"Outerwear",   slug:"outerwear"   }], tags: [],                                                                                                                                                                                                  images: [{ id:9, src:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop", name:"", alt:"Surplus Vest"   }] },
  { id: 10, name: "Linen Shirt",    slug: "linen-shirt",    price: "3900", categories: [{ id:1, name:"Tops",        slug:"tops"        }], tags: [],                                                                                                                                                                                                  images: [{ id:10,src:"https://images.unsplash.com/photo-1604644401890-0bd678c83788?q=80&w=600&auto=format&fit=crop", name:"", alt:"Linen Shirt"    }] },
  { id: 11, name: "Trail Shorts",   slug: "trail-shorts",   price: "3100", categories: [{ id:3, name:"Bottoms",     slug:"bottoms"     }], tags: [{ id:1, name:"New",         slug:"new"         }], images: [{ id:11,src:"https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=600&auto=format&fit=crop", name:"", alt:"Trail Shorts"   }] },
  { id: 12, name: "Canvas Tote",    slug: "canvas-tote",    price: "2200", categories: [{ id:4, name:"Accessories", slug:"accessories" }], tags: [],                                                                                                                                                                                                  images: [{ id:12,src:"https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=600&auto=format&fit=crop", name:"", alt:"Canvas Tote"    }] },
];

const FALLBACK_CATEGORIES: Partial<WCCategory>[] = [
  { id: 1, name: "Tops",        slug: "tops"        },
  { id: 2, name: "Outerwear",   slug: "outerwear"   },
  { id: 3, name: "Bottoms",     slug: "bottoms"     },
  { id: 4, name: "Accessories", slug: "accessories" },
];

const SORT_OPTIONS = [
  { value: "featured",    label: "Featured"           },
  { value: "date",        label: "Newest First"        },
  { value: "price",       label: "Price: Low to High"  },
  { value: "price-desc",  label: "Price: High to Low"  },
  { value: "title",       label: "Name: A–Z"           },
];

export default function ShopPage() {
  const [products,       setProducts]       = useState<Partial<WCProduct>[]>([]);
  const [categories,     setCategories]     = useState<Partial<WCCategory>[]>([]);
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeSort,     setActiveSort]     = useState("featured");
  const [sidebarOpen,    setSidebarOpen]    = useState(false);
  const [loading,        setLoading]        = useState(true);

  // ── Fetch products from WooCommerce API ───────────────
  // Falls back to mock data if API is unavailable
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string | number> = {
        per_page: 24,
        status:   "publish",
        orderby:  activeSort === "price-desc" ? "price" : activeSort === "featured" ? "menu_order" : activeSort,
        order:    activeSort === "price-desc" ? "desc" : "asc",
      };

      if (activeCategory !== "all") {
        // Find category id from slug
        const cat = categories.find((c) => c.slug === activeCategory);
        if (cat?.id) params.category = cat.id;
      }

      const res = await fetch(
        `/api/products?${new URLSearchParams(params as Record<string, string>)}`
      );

      if (!res.ok) throw new Error("API unavailable");
      const data = await res.json();
      setProducts(data.length > 0 ? data : FALLBACK_PRODUCTS);
    } catch {
      // API not available yet — use fallback data filtered by category
      let filtered = FALLBACK_PRODUCTS;
      if (activeCategory !== "all") {
        filtered = FALLBACK_PRODUCTS.filter((p) =>
          p.categories?.some((c) => c.slug === activeCategory)
        );
      }
      if (activeSort === "price")      filtered = [...filtered].sort((a, b) => Number(a.price) - Number(b.price));
      if (activeSort === "price-desc") filtered = [...filtered].sort((a, b) => Number(b.price) - Number(a.price));
      if (activeSort === "title")      filtered = [...filtered].sort((a, b) => (a.name ?? "").localeCompare(b.name ?? ""));
      setProducts(filtered);
    } finally {
      setLoading(false);
    }
  }, [activeCategory, activeSort, categories]);

  // ── Fetch categories ──────────────────────────────────
  useEffect(() => {
    async function fetchCategories() {
      try {
        const res = await fetch("/api/categories");
        if (!res.ok) throw new Error("API unavailable");
        const data = await res.json();
        setCategories(data.length > 0 ? data : FALLBACK_CATEGORIES);
      } catch {
        setCategories(FALLBACK_CATEGORIES);
      }
    }
    fetchCategories();
  }, []);

  // Re-fetch products when category or sort changes
  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Shop All</span>
      </div>

      {/* Page Header */}
      <div className="px-10 pt-10 pb-8 border-b border-brand-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
              SHOP ALL
            </h1>
            <p className="text-[13px] text-brand-muted mt-2">
              {loading ? "Loading..." : `${products.length} products`}
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setActiveCategory("all")}
              className={`text-[12px] font-medium tracking-[0.08em] uppercase px-4 py-2 border transition-all ${
                activeCategory === "all"
                  ? "bg-brand-dark text-white border-brand-dark"
                  : "bg-transparent text-brand-muted border-brand-border hover:border-brand-primary hover:text-brand-primary"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug ?? "")}
                className={`text-[12px] font-medium tracking-[0.08em] uppercase px-4 py-2 border transition-all ${
                  activeCategory === cat.slug
                    ? "bg-brand-dark text-white border-brand-dark"
                    : "bg-transparent text-brand-muted border-brand-border hover:border-brand-primary hover:text-brand-primary"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="flex">

        {/* Sidebar */}
        <aside className={`
          fixed md:sticky top-0 md:top-16 z-40 h-screen md:h-auto
          w-64 bg-brand-bg border-r border-brand-border
          px-7 py-8 overflow-y-auto
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden absolute top-4 right-4 text-brand-muted hover:text-brand-primary transition-colors"
          >
            <X size={20} />
          </button>

          {/* Price Range */}
          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-text mb-4">
              Price Range
            </h3>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                defaultValue={0}
                className="w-full px-3 py-2 border border-brand-border bg-white text-[13px] text-brand-text outline-none focus:border-brand-primary transition-colors"
              />
              <span className="text-brand-muted text-[12px]">—</span>
              <input
                type="number"
                placeholder="Max"
                defaultValue={10000}
                className="w-full px-3 py-2 border border-brand-border bg-white text-[13px] text-brand-text outline-none focus:border-brand-primary transition-colors"
              />
            </div>
          </div>

          {/* Colour Filter */}
          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-text mb-4">
              Colour
            </h3>
            <div className="flex gap-2 flex-wrap">
              {[
                { name: "Stone", hex: "#C8BFB0" },
                { name: "Ink",   hex: "#2C2C3A" },
                { name: "Clay",  hex: "#C46230" },
                { name: "Olive", hex: "#5C6040" },
              ].map((colour) => (
                <button
                  key={colour.name}
                  title={colour.name}
                  className="w-7 h-7 rounded-full border-2 border-transparent hover:border-brand-dark transition-all"
                  style={{ backgroundColor: colour.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-text mb-4">
              Size
            </h3>
            <div className="flex gap-2 flex-wrap">
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  className="w-10 h-10 border border-brand-border text-[11px] font-medium text-brand-muted hover:border-brand-primary hover:text-brand-primary transition-all"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={() => { setActiveCategory("all"); setActiveSort("featured"); }}
            className="text-[12px] text-brand-primary underline hover:text-brand-dark transition-colors"
          >
            Clear all filters
          </button>
        </aside>

        {/* Sidebar overlay — mobile */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 z-30 md:hidden"
          />
        )}

        {/* Main Content */}
        <main className="flex-1 px-8 py-7">

          {/* Toolbar */}
          <div className="flex items-center justify-between mb-7 pb-5 border-b border-brand-border">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden flex items-center gap-2 text-[12px] font-medium tracking-wide uppercase text-brand-text border border-brand-border px-4 py-2 hover:border-brand-primary transition-colors"
              >
                <SlidersHorizontal size={14} />
                Filters
              </button>
              <span className="text-[13px] text-brand-muted hidden md:block">
                {loading ? "Loading..." : `Showing ${products.length} products`}
              </span>
            </div>

            <select
              value={activeSort}
              onChange={(e) => setActiveSort(e.target.value)}
              className="px-4 py-2 border border-brand-border bg-white text-[12px] text-brand-text outline-none focus:border-brand-primary transition-colors cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>

          {/* Loading Skeleton */}
          {loading && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-brand-border mb-3" style={{ aspectRatio: "3/4" }} />
                  <div className="h-3 bg-brand-border rounded mb-2 w-1/3" />
                  <div className="h-4 bg-brand-border rounded mb-2 w-2/3" />
                  <div className="h-4 bg-brand-border rounded w-1/4" />
                </div>
              ))}
            </div>
          )}

          {/* Product Grid */}
          {!loading && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {products.map((product) => {
                const tag    = product.tags?.[0]?.name ?? "";
                const imgSrc = getProductImage(product.images ?? []);
                return (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group cursor-pointer"
                  >
                    <div className="relative overflow-hidden bg-[#EDE8E2] mb-3" style={{ aspectRatio: "3/4" }}>
                      <Image
                        src={imgSrc}
                        alt={product.name ?? ""}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {tag && (
                        <span className={`product-tag ${tag === "Best Seller" ? "bg-brand-dark" : "bg-brand-primary"}`}>
                          {tag}
                        </span>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 bg-brand-dark text-white text-center py-3 text-[11px] font-semibold tracking-widest uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        + Add to Cart
                      </div>
                    </div>
                    <p className="text-[11px] text-brand-muted tracking-widest uppercase mb-1">
                      {product.categories?.[0]?.name ?? ""}
                    </p>
                    <p className="text-[14px] font-medium text-brand-text mb-1">
                      {product.name}
                    </p>
                    <p className="text-[15px] font-semibold text-brand-dark">
                      {formatPrice(product.price ?? "0")}
                    </p>
                  </Link>
                );
              })}
            </div>
          )}

          {/* Empty State */}
          {!loading && products.length === 0 && (
            <div className="text-center py-20">
              <p className="text-brand-muted text-[14px]">No products found.</p>
              <button
                onClick={() => setActiveCategory("all")}
                className="mt-4 text-brand-primary text-[12px] underline hover:text-brand-dark transition-colors"
              >
                Clear filters
              </button>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}
