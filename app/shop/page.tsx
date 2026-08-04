"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { SlidersHorizontal, X, Loader2 } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { getAllProducts, CATEGORIES, type Product } from "@/lib/sanityQueries";

const SORT_OPTIONS = [
  { value: "featured",   label: "Featured"            },
  { value: "price-asc",  label: "Price: Low to High"  },
  { value: "price-desc", label: "Price: High to Low"  },
  { value: "name-asc",   label: "Name: A–Z"           },
  { value: "newest",     label: "Newest First"         },
];

const COLOUR_HEX: Record<string, string> = {
  Black: "#1A1A1A", White: "#F5F5F0", Blue: "#3B5B7C", Red: "#B03030",
  Grey: "#8A8A85", Orange: "#DF7A26", Pink: "#D98BA8", Green: "#5C7A5C",
  Cream: "#E8DFC8", Purple: "#7A5C8A",
};

const ALL_SIZES = ["S", "M", "L", "XL", "XXL"];

const SHOP_DISPLAY_COLOURS: Record<string, string> = {
  "two-piece-set":         "Red",
  "short-sleeve-hoodie":   "Pink",
  "sweater-hoodie":        "Black",
  "classic-tee":           "Blue",
  "waffle-tee":            "Pink",
  "classic-polo":          "Cream",
  "waffle-polo":           "Pink",
  "kids-heavy-hoodie":     "Blue",
  "kids-polo":             "Blue",
  "kids-waffle-tee":       "Grey",
  "kids-waffle-polo":      "White",
};

function getShopImage(product: Product) {
  const preferredName = SHOP_DISPLAY_COLOURS[product.slug];
  const match = product.colours.find((c) => c.name === preferredName);
  return match ?? product.colours[0];
}

const CATEGORY_ALIASES: Record<string, string> = {
  men:        "adult-clothing",
  women:      "adult-clothing",
  sportswear: "adult-clothing",
};

function ShopContent() {
  const searchParams = useSearchParams();
  const urlCategory = searchParams.get("category");

  const [allProducts,    setAllProducts]    = useState<Product[]>([]);
  const [loading,        setLoading]        = useState(true);
  const [loadError,      setLoadError]      = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [genderView,     setGenderView]     = useState<"men" | "women" | null>(null);
  const [activeSort,     setActiveSort]     = useState("featured");
  const [activeColours,  setActiveColours]  = useState<string[]>([]);
  const [activeSizes,    setActiveSizes]    = useState<string[]>([]);
  const [priceMin,       setPriceMin]       = useState(0);
  const [priceMax,       setPriceMax]       = useState(10000);
  const [sidebarOpen,    setSidebarOpen]    = useState(false);

  // ── Fetch products from Sanity on load ────────────────
  useEffect(() => {
    getAllProducts()
      .then((products) => {
        setAllProducts(products);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load products from Sanity:", err);
        setLoadError(true);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!urlCategory) return;

    if (urlCategory === "men" || urlCategory === "women") {
      setGenderView(urlCategory);
    } else {
      setGenderView(null);
    }

    const resolved = CATEGORY_ALIASES[urlCategory] ?? urlCategory;
    const validSlugs = [...CATEGORIES.map((c) => c.slug), "adult-clothing"];
    if (validSlugs.includes(resolved)) {
      setActiveCategory(resolved);
    }
  }, [urlCategory]);

  const ALL_COLOURS = useMemo(
    () => Array.from(new Set(allProducts.flatMap((p) => p.colours.map((c) => c.name)))),
    [allProducts]
  );

  const products = useMemo(() => {
    let list = [...allProducts];

    if (activeCategory === "adult-clothing") {
      list = list.filter((p) => p.categorySlug !== "accessories" && p.categorySlug !== "kids");
    } else if (activeCategory !== "all") {
      list = list.filter((p) => p.categorySlug === activeCategory);
    }
    if (activeColours.length > 0) {
      list = list.filter((p) => p.colours.some((c) => activeColours.includes(c.name)));
    }
    if (activeSizes.length > 0) {
      list = list.filter((p) => p.sizes.some((s) => activeSizes.includes(s)));
    }
    list = list.filter((p) => Number(p.price) >= priceMin && Number(p.price) <= priceMax);

    if (activeSort === "price-asc")  list = [...list].sort((a, b) => Number(a.price) - Number(b.price));
    if (activeSort === "price-desc") list = [...list].sort((a, b) => Number(b.price) - Number(a.price));
    if (activeSort === "name-asc")   list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    if (activeSort === "newest")     list = [...list].sort((a) => (a.tag === "New" ? -1 : 1));

    return list;
  }, [allProducts, activeCategory, activeSort, activeColours, activeSizes, priceMin, priceMax]);

  function toggleColour(colour: string) {
    setActiveColours((prev) => prev.includes(colour) ? prev.filter((c) => c !== colour) : [...prev, colour]);
  }
  function toggleSize(size: string) {
    setActiveSizes((prev) => prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]);
  }
  function clearFilters() {
    setActiveCategory("all");
    setGenderView(null);
    setActiveSort("featured");
    setActiveColours([]);
    setActiveSizes([]);
    setPriceMin(0);
    setPriceMax(10000);
  }

  if (loadError) {
    return (
      <div className="bg-brand-bg min-h-screen flex items-center justify-center px-10 text-center">
        <p className="text-[14px] text-brand-muted">
          We couldn&apos;t load products right now. Please refresh the page or try again shortly.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen">

      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">
          {genderView ? `${genderView === "men" ? "Men" : "Women"}'s Shop` : "Shop All"}
        </span>
      </div>

      <div className="px-10 pt-10 pb-8 border-b border-brand-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
              {genderView ? `${genderView === "men" ? "MEN'S" : "WOMEN'S"} SHOP` : "SHOP ALL"}
            </h1>
            <p className="text-[13px] text-brand-muted mt-2">
              {loading ? "Loading..." : `${products.length} products`}
            </p>
          </div>

          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => { setActiveCategory(cat.slug); setGenderView(null); }}
                className={`text-[12px] font-medium tracking-[0.08em] uppercase px-4 py-2 border transition-all ${
                  activeCategory === cat.slug && !genderView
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

      <div className="flex">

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

          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-text mb-4">
              Price Range
            </h3>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={priceMin}
                onChange={(e) => setPriceMin(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-brand-border bg-white text-[13px] text-brand-text outline-none focus:border-brand-primary transition-colors"
              />
              <span className="text-brand-muted text-[12px]">—</span>
              <input
                type="number"
                value={priceMax}
                onChange={(e) => setPriceMax(Number(e.target.value) || 10000)}
                className="w-full px-3 py-2 border border-brand-border bg-white text-[13px] text-brand-text outline-none focus:border-brand-primary transition-colors"
              />
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-text mb-4">
              Colour
            </h3>
            <div className="flex gap-2 flex-wrap">
              {ALL_COLOURS.map((colour) => (
                <button
                  key={colour}
                  title={colour}
                  onClick={() => toggleColour(colour)}
                  className={`w-7 h-7 rounded-full border-2 transition-all ${
                    activeColours.includes(colour) ? "border-brand-dark scale-110" : "border-transparent hover:border-brand-muted"
                  }`}
                  style={{ backgroundColor: COLOUR_HEX[colour] ?? "#ccc" }}
                />
              ))}
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-brand-text mb-4">
              Size
            </h3>
            <div className="flex gap-2 flex-wrap">
              {ALL_SIZES.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`w-10 h-10 border text-[11px] font-medium transition-all ${
                    activeSizes.includes(size)
                      ? "bg-brand-dark text-white border-brand-dark"
                      : "border-brand-border text-brand-muted hover:border-brand-primary hover:text-brand-primary"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={clearFilters}
            className="text-[12px] text-brand-primary underline hover:text-brand-dark transition-colors"
          >
            Clear all filters
          </button>
        </aside>

        {sidebarOpen && (
          <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black/40 z-30 md:hidden" />
        )}

        <main className="flex-1 px-8 py-7">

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

          {loading && (
            <div className="flex items-center justify-center py-24">
              <Loader2 size={28} className="text-brand-primary animate-spin" />
            </div>
          )}

          {!loading && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              {products.map((product) => {
                const menOverride = product.menImage;
                const defaultOverride = product.defaultImage;

                const displayColour =
                  genderView === "men" && menOverride
                    ? { ...getShopImage(product), image: menOverride }
                    : defaultOverride
                      ? { ...getShopImage(product), image: defaultOverride }
                      : getShopImage(product);

                const genderLabel = genderView === "men" ? "MEN'S" : genderView === "women" ? "WOMEN'S" : null;

                return (
                  <Link
                    key={product.id}
                    href={`/product/${product.slug}`}
                    className="group cursor-pointer"
                  >
                    <div className="relative overflow-hidden bg-[#EDE8E2] mb-3" style={{ aspectRatio: "3/4" }}>
                      <Image
                        src={displayColour.image}
                        alt={`${product.name} — ${displayColour.name}`}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />

                      {genderLabel && (
                        <span className="absolute top-3 left-3 bg-brand-dark text-white text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1">
                          {genderLabel}
                        </span>
                      )}
                      {product.tag && (
                        <span
                          className={`absolute left-3 text-[10px] font-semibold tracking-widest uppercase px-2.5 py-1 text-white ${
                            product.tag === "Best Seller" ? "bg-brand-mid" : "bg-brand-primary"
                          }`}
                          style={{ top: genderLabel ? "44px" : "12px" }}
                        >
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
                      {genderLabel ? `${genderView === "men" ? "Men's" : "Women's"} ${product.name}` : product.name}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-[15px] font-semibold text-brand-dark">
                        {formatPrice(product.price)}
                      </p>
                      <div className="flex gap-1">
                        {product.colours.slice(0, 4).map((c) => (
                          <span
                            key={c.name}
                            className="w-3 h-3 rounded-full border border-black/10"
                            style={{ backgroundColor: c.hex }}
                            title={c.name}
                          />
                        ))}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}

          {!loading && products.length === 0 && (
            <div className="text-center py-20">
              <p className="text-brand-muted text-[14px]">No products match your filters.</p>
              <button
                onClick={clearFilters}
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

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="bg-brand-bg min-h-screen" />}>
      <ShopContent />
    </Suspense>
  );
}
