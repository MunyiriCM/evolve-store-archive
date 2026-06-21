"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";
import { SlidersHorizontal, X } from "lucide-react";

// ── Mock Products ─────────────────────────────────────────
// Matches the CSV data provided by the client
// Will be replaced with WooCommerce API calls in Phase 3
const ALL_PRODUCTS = [
  { id: 1,  name: "Field Tee",      cat: "Tops",        price: "2800", colour: "Stone", tag: "New",         image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop" },
  { id: 2,  name: "Ridge Crewneck", cat: "Tops",        price: "4200", colour: "Ink",   tag: "",            image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop" },
  { id: 3,  name: "Drift Hoodie",   cat: "Outerwear",   price: "5600", colour: "Clay",  tag: "Best Seller", image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=600&auto=format&fit=crop" },
  { id: 4,  name: "Harbor Jacket",  cat: "Outerwear",   price: "8900", colour: "Olive", tag: "",            image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=600&auto=format&fit=crop" },
  { id: 5,  name: "Switch Cargo",   cat: "Bottoms",     price: "5100", colour: "Stone", tag: "New",         image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=600&auto=format&fit=crop" },
  { id: 6,  name: "Pace Jogger",    cat: "Bottoms",     price: "4400", colour: "Ink",   tag: "",            image: "https://images.unsplash.com/photo-1602293589930-45821b6d11ce?q=80&w=600&auto=format&fit=crop" },
  { id: 7,  name: "Anchor Cap",     cat: "Accessories", price: "1800", colour: "Clay",  tag: "",            image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=600&auto=format&fit=crop" },
  { id: 8,  name: "Wool Beanie",    cat: "Accessories", price: "1500", colour: "Stone", tag: "Best Seller", image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=600&auto=format&fit=crop" },
  { id: 9,  name: "Surplus Vest",   cat: "Outerwear",   price: "6200", colour: "Olive", tag: "",            image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop" },
  { id: 10, name: "Linen Shirt",    cat: "Tops",        price: "3900", colour: "Stone", tag: "",            image: "https://images.unsplash.com/photo-1604644401890-0bd678c83788?q=80&w=600&auto=format&fit=crop" },
  { id: 11, name: "Trail Shorts",   cat: "Bottoms",     price: "3100", colour: "Clay",  tag: "New",         image: "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?q=80&w=600&auto=format&fit=crop" },
  { id: 12, name: "Canvas Tote",    cat: "Accessories", price: "2200", colour: "Ink",   tag: "",            image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=600&auto=format&fit=crop" },
];

const CATEGORIES = ["All", "Tops", "Outerwear", "Bottoms", "Accessories"];
const SORT_OPTIONS = [
  { value: "featured",   label: "Featured"          },
  { value: "price-asc",  label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "name-asc",   label: "Name: A–Z"          },
  { value: "newest",     label: "Newest First"        },
];

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeSort, setActiveSort]         = useState("featured");
  const [sidebarOpen, setSidebarOpen]       = useState(false);

  // ── Filter ───────────────────────────────────────────
  let products = activeCategory === "All"
    ? ALL_PRODUCTS
    : ALL_PRODUCTS.filter((p) => p.cat === activeCategory);

  // ── Sort ─────────────────────────────────────────────
  if (activeSort === "price-asc")  products = [...products].sort((a, b) => Number(a.price) - Number(b.price));
  if (activeSort === "price-desc") products = [...products].sort((a, b) => Number(b.price) - Number(a.price));
  if (activeSort === "name-asc")   products = [...products].sort((a, b) => a.name.localeCompare(b.name));
  if (activeSort === "newest")     products = [...products].sort((a) => a.tag === "New" ? -1 : 1);

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* ── Breadcrumb ───────────────────────────────── */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Shop All</span>
      </div>

      {/* ── Page Header ──────────────────────────────── */}
      <div className="px-10 pt-10 pb-8 border-b border-brand-border">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">

          <div>
            <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
              SHOP ALL
            </h1>
            <p className="text-[13px] text-brand-muted mt-2">
              {products.length} products
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[12px] font-medium tracking-[0.08em] uppercase
                            px-4 py-2 border transition-all duration-200
                            ${activeCategory === cat
                              ? "bg-brand-dark text-white border-brand-dark"
                              : "bg-transparent text-brand-muted border-brand-border hover:border-brand-primary hover:text-brand-primary"
                            }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Layout: Sidebar + Grid ────────────────────── */}
      <div className="flex">

        {/* ── Sidebar ────────────────────────────────── */}
        {/* Desktop: always visible. Mobile: toggles open */}
        <aside className={`
          fixed md:sticky top-0 md:top-16 z-40 h-screen md:h-auto
          w-64 bg-brand-bg border-r border-brand-border
          px-7 py-8 overflow-y-auto
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}>
          {/* Mobile close button */}
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden absolute top-4 right-4 text-brand-muted
                       hover:text-brand-primary transition-colors"
          >
            <X size={20} />
          </button>

          {/* Price Range */}
          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase
                           text-brand-text mb-4">
              Price Range
            </h3>
            <div className="flex items-center gap-2">
              <input
                type="number"
                placeholder="Min"
                defaultValue={0}
                className="w-full px-3 py-2 border border-brand-border bg-white
                           text-[13px] text-brand-text outline-none
                           focus:border-brand-primary transition-colors"
              />
              <span className="text-brand-muted text-[12px]">—</span>
              <input
                type="number"
                placeholder="Max"
                defaultValue={10000}
                className="w-full px-3 py-2 border border-brand-border bg-white
                           text-[13px] text-brand-text outline-none
                           focus:border-brand-primary transition-colors"
              />
            </div>
          </div>

          {/* Colour Filter */}
          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase
                           text-brand-text mb-4">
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
                  className="w-7 h-7 rounded-full border-2 border-transparent
                             hover:border-brand-dark transition-all"
                  style={{ backgroundColor: colour.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase
                           text-brand-text mb-4">
              Size
            </h3>
            <div className="flex gap-2 flex-wrap">
              {["XS", "S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  className="w-10 h-10 border border-brand-border text-[11px]
                             font-medium text-brand-muted
                             hover:border-brand-primary hover:text-brand-primary
                             transition-all"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Tags Filter */}
          <div className="mb-8">
            <h3 className="text-[11px] font-semibold tracking-[0.15em] uppercase
                           text-brand-text mb-4">
              Tags
            </h3>
            <div className="flex flex-col gap-3">
              {["New Arrivals", "Best Seller"].map((tag) => (
                <label key={tag} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-brand-primary cursor-pointer"
                  />
                  <span className="text-[13px] text-brand-muted">{tag}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Clear Filters */}
          <button
            onClick={() => {
              setActiveCategory("All");
              setActiveSort("featured");
            }}
            className="text-[12px] text-brand-primary underline
                       hover:text-brand-dark transition-colors"
          >
            Clear all filters
          </button>
        </aside>

        {/* Sidebar Overlay — mobile only */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/40 z-30 md:hidden"
          />
        )}

        {/* ── Main Content ───────────────────────────── */}
        <main className="flex-1 px-8 py-7">

          {/* Toolbar */}
          <div className="flex items-center justify-between mb-7 pb-5
                          border-b border-brand-border">
            <div className="flex items-center gap-4">
              {/* Mobile filter toggle */}
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden flex items-center gap-2 text-[12px]
                           font-medium tracking-wide uppercase text-brand-text
                           border border-brand-border px-4 py-2
                           hover:border-brand-primary transition-colors"
              >
                <SlidersHorizontal size={14} />
                Filters
              </button>
              <span className="text-[13px] text-brand-muted hidden md:block">
                Showing {products.length} products
              </span>
            </div>

            {/* Sort Dropdown */}
            <select
              value={activeSort}
              onChange={(e) => setActiveSort(e.target.value)}
              className="px-4 py-2 border border-brand-border bg-white
                         text-[12px] text-brand-text outline-none
                         focus:border-brand-primary transition-colors
                         cursor-pointer"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.id}`}
                className="group cursor-pointer"
              >
                {/* Image */}
                <div
                  className="relative overflow-hidden bg-[#EDE8E2] mb-3"
                  style={{ aspectRatio: "3/4" }}
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-500
                               group-hover:scale-105"
                  />

                  {/* Tag */}
                  {product.tag && (
                    <span className={`product-tag ${product.tag === "Best Seller" ? "bg-brand-dark" : "bg-brand-primary"}`}>
                      {product.tag}
                    </span>
                  )}

                  {/* Quick Add */}
                  <div className="absolute bottom-0 left-0 right-0 bg-brand-dark
                                  text-white text-center py-3 text-[11px]
                                  font-semibold tracking-widest uppercase
                                  translate-y-full group-hover:translate-y-0
                                  transition-transform duration-300">
                    + Add to Cart
                  </div>
                </div>

                {/* Info */}
                <p className="text-[11px] text-brand-muted tracking-widest uppercase mb-1">
                  {product.cat}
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

          {/* Empty State */}
          {products.length === 0 && (
            <div className="text-center py-20">
              <p className="text-brand-muted text-[14px]">
                No products match your filters.
              </p>
              <button
                onClick={() => setActiveCategory("All")}
                className="mt-4 text-brand-primary text-[12px] underline
                           hover:text-brand-dark transition-colors"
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
