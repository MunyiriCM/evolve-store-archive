"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, Heart, User, ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";

const NAV_LINKS = [
  { label: "Men",              href: "/shop?category=men"         },
  { label: "Women",            href: "/shop?category=women"       },
  { label: "Kids",             href: "/shop?category=kids"        },
  { label: "Sportswear",       href: "/shop?category=sportswear"  },
  { label: "Accessories",      href: "/shop?category=accessories" },
  { label: "Other Products",   href: "/other-products"            },
];

export default function Navbar() {
  const router     = useRouter();
  const totalItems = useCartStore((s) => s.totalItems());
  const totalWishlist = useWishlistStore((s) => s.totalItems());
  
  const [mounted,       setMounted]       = useState(false);
  const [searchOpen,    setSearchOpen]    = useState(false);
  const [searchQuery,   setSearchQuery]   = useState("");
  const [mobileOpen,    setMobileOpen]    = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { setMounted(true); }, []);

  // Focus search input when opened
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 50);
    }
  }, [searchOpen]);

  // Close search on Escape key
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim().length < 2) return;
    setSearchOpen(false);
    setSearchQuery("");
    router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
  }

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-brand-dark text-white text-center py-2.5 text-[11px] tracking-widest uppercase">
        Free delivery on orders over KES 10,000&nbsp;&nbsp;|&nbsp;&nbsp;
        <Link href="/shop" className="text-brand-accent hover:underline transition-all">
          Shop New Arrivals →
        </Link>
      </div>

      {/* Main Nav */}
      <nav className="sticky top-0 z-50 bg-brand-bg border-b border-brand-border px-10 flex items-center justify-between h-16">

        {/* Logo */}
        <Link href="/" className="font-display text-[28px] tracking-[0.08em] text-brand-dark hover:text-brand-primary transition-colors">
          EV<span className="text-brand-primary">O</span>LVE
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-8 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[12px] font-medium tracking-[0.12em] uppercase text-brand-muted hover:text-brand-primary transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-5">

          {/* Search Icon — opens inline search bar */}
          <button
            aria-label="Search"
            onClick={() => setSearchOpen((o) => !o)}
            className={`transition-colors hidden sm:block ${searchOpen ? "text-brand-primary" : "text-brand-dark hover:text-brand-primary"}`}
          >
            <Search size={18} strokeWidth={1.8} />
          </button>

          {/* Wishlist */}
          <Link
            href="/account"
            aria-label="Wishlist"
            className="relative text-brand-dark hover:text-brand-primary transition-colors hidden sm:block"
          >
            <Heart size={18} strokeWidth={1.8} />
            {mounted && totalWishlist > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalWishlist}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link
            href="/account"
            aria-label="My Account"
            className="text-brand-dark hover:text-brand-primary transition-colors hidden sm:block"
          >
            <User size={18} strokeWidth={1.8} />
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            className="relative bg-brand-dark text-white text-[12px] font-medium tracking-[0.1em] uppercase px-5 py-2.5 hover:bg-brand-primary transition-colors flex items-center gap-2"
          >
            <ShoppingBag size={14} />
            Cart
            {mounted && totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((o) => !o)}
            className="text-brand-dark hover:text-brand-primary transition-colors md:hidden"
          >
            {mobileOpen ? <X size={22} strokeWidth={1.8} /> : <Menu size={22} strokeWidth={1.8} />}
          </button>
        </div>
      </nav>

      {/* ── Inline Search Bar ─────────────────────────── */}
      {/* Drops down below the navbar when search icon clicked */}
      <div className={`sticky top-16 z-40 bg-white border-b border-brand-border transition-all duration-300 overflow-hidden ${searchOpen ? "max-h-20 opacity-100" : "max-h-0 opacity-0"}`}>
        <form onSubmit={handleSearch} className="flex items-center px-10 h-16 gap-4">
          <Search size={16} className="text-brand-muted flex-shrink-0" strokeWidth={1.8} />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products..."
            className="flex-1 text-[15px] text-brand-text outline-none bg-transparent placeholder:text-brand-muted"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="text-brand-muted hover:text-brand-primary transition-colors"
              aria-label="Clear"
            >
              <X size={14} />
            </button>
          )}
          <button
            type="submit"
            className="text-[12px] font-semibold tracking-widest uppercase text-brand-primary hover:text-brand-dark transition-colors"
          >
            Search
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="text-brand-muted hover:text-brand-primary transition-colors ml-2"
            aria-label="Close search"
          >
            <X size={16} />
          </button>
        </form>
      </div>

      {/* ── Mobile Menu ───────────────────────────────── */}
      {/* Full screen overlay on mobile */}
      <div className={`fixed inset-0 z-30 bg-brand-bg transition-transform duration-300 md:hidden ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}>

        {/* Mobile Header */}
        <div className="flex items-center justify-between px-8 h-16 border-b border-brand-border">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="font-display text-[24px] tracking-[0.08em] text-brand-dark"
          >
            EV<span className="text-brand-primary">O</span>LVE
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="text-brand-dark hover:text-brand-primary transition-colors"
            aria-label="Close menu"
          >
            <X size={22} strokeWidth={1.8} />
          </button>
        </div>

        {/* Mobile Search */}
        <div className="px-8 py-6 border-b border-brand-border">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (searchQuery.trim().length < 2) return;
              setMobileOpen(false);
              setSearchQuery("");
              router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            }}
            className="flex items-center border border-brand-border bg-white px-4 py-3 gap-3"
          >
            <Search size={16} className="text-brand-muted" strokeWidth={1.8} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="flex-1 text-[14px] text-brand-text outline-none bg-transparent placeholder:text-brand-muted"
            />
          </form>
        </div>

        {/* Mobile Nav Links */}
        <nav className="px-8 py-6">
          <ul className="flex flex-col gap-1 list-none">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-4 text-[20px] font-display tracking-[0.08em] text-brand-dark hover:text-brand-primary transition-colors border-b border-brand-border"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Account Links */}
        <div className="px-8 pt-2">
          <Link
            href="/account"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 py-3 text-[13px] font-medium text-brand-muted hover:text-brand-primary transition-colors"
          >
            <User size={16} />
            My Account
          </Link>
          <Link
            href="/account"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 py-3 text-[13px] font-medium text-brand-muted hover:text-brand-primary transition-colors"
          >
            <Heart size={16} />
            Wishlist
          </Link>
          <Link
            href="/cart"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 py-3 text-[13px] font-medium text-brand-muted hover:text-brand-primary transition-colors"
          >
            <ShoppingBag size={16} />
            Cart {mounted && totalItems > 0 && `(${totalItems})`}
          </Link>
        </div>
      </div>

      {/* Mobile menu backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/20 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
