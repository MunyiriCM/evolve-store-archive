"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Heart, User, ShoppingBag, Menu } from "lucide-react";
import { useCartStore } from "@/store/cartStore";

const NAV_LINKS = [
  { label: "Men",         href: "/shop?category=men"         },
  { label: "Women",       href: "/shop?category=women"       },
  { label: "Kids",        href: "/shop?category=kids"        },
  { label: "Sportswear",  href: "/shop?category=sportswear"  },
  { label: "Accessories", href: "/shop?category=accessories" },
  { label: "Sale",        href: "/shop?tag=sale"             },
];

export default function Navbar() {
  const totalItems = useCartStore((s) => s.totalItems());

  // Fix hydration mismatch — only show cart count after
  // the component has mounted in the browser.
  // On the server we don't know the cart contents yet
  // because they live in localStorage.
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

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
          <button aria-label="Search" className="text-brand-dark hover:text-brand-primary transition-colors hidden sm:block">
            <Search size={18} strokeWidth={1.8} />
          </button>

          <Link href="/account/wishlist" aria-label="Wishlist" className="text-brand-dark hover:text-brand-primary transition-colors hidden sm:block">
            <Heart size={18} strokeWidth={1.8} />
          </Link>

          <Link href="/account" aria-label="My Account" className="text-brand-dark hover:text-brand-primary transition-colors hidden sm:block">
            <User size={18} strokeWidth={1.8} />
          </Link>

          {/* Cart Button */}
          <Link
            href="/cart"
            className="relative bg-brand-dark text-white text-[12px] font-medium tracking-[0.1em] uppercase px-5 py-2.5 hover:bg-brand-primary transition-colors flex items-center gap-2"
          >
            <ShoppingBag size={14} />
            Cart
            {/* Only render badge after mounting to avoid hydration mismatch */}
            {mounted && totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-brand-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          {/* Mobile Hamburger */}
          <button aria-label="Open menu" className="text-brand-dark hover:text-brand-primary transition-colors md:hidden">
            <Menu size={22} strokeWidth={1.8} />
          </button>
        </div>

      </nav>
    </>
  );
}
