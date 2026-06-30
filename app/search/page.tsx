"use client";

import { Suspense, useState, useEffect, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Search, X, Loader2 } from "lucide-react";
import { formatPrice, getProductImage } from "@/lib/utils";
import type { WCProduct } from "@/types/woocommerce";

// ── Fallback search through mock products ─────────────────
const MOCK_PRODUCTS = [
  { id:1,  name:"Field Tee",      slug:"field-tee",      price:"2800", categories:[{id:1,name:"Tops",       slug:"tops"       }], tags:[{id:1,name:"New",        slug:"new"        }], images:[{id:1,src:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop",name:"",alt:"Field Tee"      }] },
  { id:2,  name:"Ridge Crewneck", slug:"ridge-crewneck", price:"4200", categories:[{id:1,name:"Tops",       slug:"tops"       }], tags:[],                                                                                                                                                                                                  images:[{id:2,src:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",name:"",alt:"Ridge Crewneck"}] },
  { id:3,  name:"Drift Hoodie",   slug:"drift-hoodie",   price:"5600", categories:[{id:2,name:"Outerwear",  slug:"outerwear"  }], tags:[{id:2,name:"Best Seller",slug:"best-seller"}], images:[{id:3,src:"https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop",name:"",alt:"Drift Hoodie"    }] },
  { id:4,  name:"Harbor Jacket",  slug:"harbor-jacket",  price:"8900", categories:[{id:2,name:"Outerwear",  slug:"outerwear"  }], tags:[],                                                                                                                                                                                                  images:[{id:4,src:"https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop",name:"",alt:"Harbor Jacket"  }] },
  { id:5,  name:"Switch Cargo",   slug:"switch-cargo",   price:"5100", categories:[{id:3,name:"Bottoms",    slug:"bottoms"    }], tags:[{id:1,name:"New",        slug:"new"        }], images:[{id:5,src:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=600&auto=format&fit=crop",name:"",alt:"Switch Cargo"   }] },
  { id:6,  name:"Pace Jogger",    slug:"pace-jogger",    price:"4400", categories:[{id:3,name:"Bottoms",    slug:"bottoms"    }], tags:[],                                                                                                                                                                                                  images:[{id:6,src:"https://images.unsplash.com/photo-1602293589930-45821b6d11ce?q=80&w=600&auto=format&fit=crop",name:"",alt:"Pace Jogger"    }] },
  { id:7,  name:"Anchor Cap",     slug:"anchor-cap",     price:"1800", categories:[{id:4,name:"Accessories",slug:"accessories"}], tags:[],                                                                                                                                                                                                  images:[{id:7,src:"https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=600&auto=format&fit=crop",name:"",alt:"Anchor Cap"     }] },
  { id:8,  name:"Wool Beanie",    slug:"wool-beanie",    price:"1500", categories:[{id:4,name:"Accessories",slug:"accessories"}], tags:[{id:2,name:"Best Seller",slug:"best-seller"}], images:[{id:8,src:"https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=600&auto=format&fit=crop",name:"",alt:"Wool Beanie"    }] },
  { id:9,  name:"Surplus Vest",   slug:"surplus-vest",   price:"6200", categories:[{id:2,name:"Outerwear",  slug:"outerwear"  }], tags:[],                                                                                                                                                                                                  images:[{id:9,src:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop",name:"",alt:"Surplus Vest"   }] },
  { id:10, name:"Linen Shirt",    slug:"linen-shirt",    price:"3900", categories:[{id:1,name:"Tops",       slug:"tops"       }], tags:[],                                                                                                                                                                                                  images:[{id:10,src:"https://images.unsplash.com/photo-1604644401890-0bd678c83788?q=80&w=600&auto=format&fit=crop",name:"",alt:"Linen Shirt"    }] },
  { id:11, name:"Trail Shorts",   slug:"trail-shorts",   price:"3100", categories:[{id:3,name:"Bottoms",    slug:"bottoms"    }], tags:[{id:1,name:"New",        slug:"new"        }], images:[{id:11,src:"https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=600&auto=format&fit=crop",name:"",alt:"Trail Shorts"   }] },
  { id:12, name:"Canvas Tote",    slug:"canvas-tote",    price:"2200", categories:[{id:4,name:"Accessories",slug:"accessories"}], tags:[],                                                                                                                                                                                                  images:[{id:12,src:"https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=600&auto=format&fit=crop",name:"",alt:"Canvas Tote"    }] },
];

function mockSearch(query: string) {
  const q = query.toLowerCase();
  return MOCK_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.categories.some((c) => c.name.toLowerCase().includes(q)) ||
      p.tags.some((t) => t.name.toLowerCase().includes(q))
  ) as unknown as WCProduct[];
}

const POPULAR = ["Hoodie", "Tee", "Cargo", "Beanie", "Jacket", "Accessories"];

// ── Inner component that uses useSearchParams ─────────────
// Must be wrapped in <Suspense> by the parent — this is
// required by Next.js for any component using useSearchParams
// when the page is statically prerendered at build time.
function SearchContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";

  const [query,    setQuery]    = useState(initialQuery);
  const [results,  setResults]  = useState<WCProduct[]>([]);
  const [loading,  setLoading]  = useState(false);
  const [searched, setSearched] = useState(false);

  const runSearch = useCallback(async (q: string) => {
    if (q.trim().length < 2) { setResults([]); setSearched(false); return; }
    setLoading(true);
    setSearched(true);

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q.trim())}`);
      if (!res.ok) throw new Error("API unavailable");
      const data = await res.json();
      setResults(Array.isArray(data) && data.length > 0 ? data : mockSearch(q));
    } catch {
      setResults(mockSearch(q));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (initialQuery) runSearch(initialQuery);
  }, [initialQuery, runSearch]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    runSearch(query);
    window.history.pushState({}, "", `/search?q=${encodeURIComponent(query)}`);
  }

  function clearSearch() {
    setQuery("");
    setResults([]);
    setSearched(false);
    window.history.pushState({}, "", "/search");
  }

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Search</span>
      </div>

      {/* Search Header */}
      <div className="px-10 pt-12 pb-8 border-b border-brand-border">
        <h1 className="font-display text-[52px] text-brand-dark leading-none tracking-wide mb-8">
          SEARCH
        </h1>

        <form onSubmit={handleSubmit} className="max-w-2xl">
          <div className="flex items-center border-2 border-brand-dark bg-white focus-within:border-brand-primary transition-colors">
            <Search size={18} className="ml-5 text-brand-muted flex-shrink-0" strokeWidth={1.8} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for products..."
              autoFocus
              className="flex-1 px-4 py-4 text-[16px] text-brand-text bg-transparent outline-none placeholder:text-brand-muted"
            />
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                className="mr-3 text-brand-muted hover:text-brand-primary transition-colors"
                aria-label="Clear search"
              >
                <X size={16} />
              </button>
            )}
            <button
              type="submit"
              className="bg-brand-dark text-white px-8 py-4 text-[12px] font-semibold tracking-widest uppercase hover:bg-brand-primary transition-colors flex-shrink-0"
            >
              Search
            </button>
          </div>
        </form>

        {!searched && (
          <div className="mt-6 flex items-center gap-3 flex-wrap">
            <span className="text-[12px] text-brand-muted tracking-wide">Popular:</span>
            {POPULAR.map((term) => (
              <button
                key={term}
                onClick={() => { setQuery(term); runSearch(term); }}
                className="text-[12px] text-brand-text border border-brand-border px-3 py-1.5 hover:border-brand-primary hover:text-brand-primary transition-all"
              >
                {term}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results */}
      <div className="px-10 py-10">

        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="text-brand-primary animate-spin" />
          </div>
        )}

        {!loading && searched && (
          <>
            <p className="text-[13px] text-brand-muted mb-8">
              {results.length === 0
                ? `No results for "${query}"`
                : `${results.length} result${results.length !== 1 ? "s" : ""} for "${query}"`
              }
            </p>

            {results.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                {results.map((product) => {
                  const tag    = product.tags?.[0]?.name ?? "";
                  const imgSrc = getProductImage(product.images ?? []);
                  const cat    = product.categories?.[0]?.name ?? "";
                  return (
                    <Link key={product.id} href={`/product/${product.slug}`} className="group cursor-pointer">
                      <div className="relative overflow-hidden bg-[#EDE8E2] mb-3" style={{ aspectRatio: "3/4" }}>
                        <Image
                          src={imgSrc}
                          alt={product.name}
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
                      <p className="text-[11px] text-brand-muted tracking-widest uppercase mb-1">{cat}</p>
                      <p className="text-[14px] font-medium text-brand-text mb-1">{product.name}</p>
                      <p className="text-[15px] font-semibold text-brand-dark">{formatPrice(product.price)}</p>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-16">
                <p className="font-display text-[36px] text-brand-dark leading-none tracking-wide mb-4">
                  NO RESULTS FOUND
                </p>
                <p className="text-[14px] text-brand-muted mb-8 max-w-sm mx-auto">
                  We could not find anything matching &quot;{query}&quot;.
                  Try a different search term or browse our categories.
                </p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <button onClick={clearSearch} className="btn-ghost">Clear Search</button>
                  <Link href="/shop" className="btn-primary">Browse All Products</Link>
                </div>
                <div className="mt-10">
                  <p className="text-[12px] text-brand-muted tracking-widest uppercase mb-4">Try searching for</p>
                  <div className="flex justify-center gap-3 flex-wrap">
                    {POPULAR.map((term) => (
                      <button
                        key={term}
                        onClick={() => { setQuery(term); runSearch(term); }}
                        className="text-[12px] text-brand-text border border-brand-border px-3 py-1.5 hover:border-brand-primary hover:text-brand-primary transition-all"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {!loading && !searched && (
          <div className="text-center py-16">
            <p className="text-[14px] text-brand-muted">
              Start typing above to search our collection.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ── Page Export ───────────────────────────────────────────
// Wraps SearchContent in Suspense — required because it uses
// useSearchParams(), which needs a Suspense boundary during
// static prerendering at build time. Without this the
// production build fails even though `npm run dev` works fine.
export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="bg-brand-bg min-h-screen flex items-center justify-center">
          <Loader2 size={32} className="text-brand-primary animate-spin" />
        </div>
      }
    >
      <SearchContent />
    </Suspense>
  );
}
