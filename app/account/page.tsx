"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Package, Heart, User, MapPin, LogOut,
  ChevronRight, ShoppingBag, Eye
} from "lucide-react";
import { formatPrice } from "@/lib/utils";

// ── Mock Data ─────────────────────────────────────────────
// In Phase 3 these will come from WooCommerce customer API
const MOCK_ORDERS = [
  {
    id: "EV001234",
    date: "15 Jun 2025",
    status: "Delivered",
    total: 5600,
    items: 1,
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "EV001180",
    date: "2 Jun 2025",
    status: "Processing",
    total: 7600,
    items: 2,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=200&auto=format&fit=crop",
  },
  {
    id: "EV001092",
    date: "18 May 2025",
    status: "Delivered",
    total: 1500,
    items: 1,
    image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=200&auto=format&fit=crop",
  },
];

const MOCK_WISHLIST = [
  {
    id: 4,
    name: "Harbor Jacket",
    slug: "harbor-jacket",
    price: "8900",
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 6,
    name: "Pace Jogger",
    slug: "pace-jogger",
    price: "4400",
    image: "https://images.unsplash.com/photo-1602293589930-45821b6d11ce?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: 12,
    name: "Canvas Tote",
    slug: "canvas-tote",
    price: "2200",
    image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=400&auto=format&fit=crop",
  },
];

// ── Status Badge Colours ──────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const colours: Record<string, string> = {
    Delivered:  "bg-green-100 text-green-700",
    Processing: "bg-amber-100 text-amber-700",
    Shipped:    "bg-blue-100 text-blue-700",
    Cancelled:  "bg-red-100 text-red-600",
  };
  return (
    <span className={`text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded-sm ${colours[status] ?? "bg-brand-border text-brand-muted"}`}>
      {status}
    </span>
  );
}

type Tab = "orders" | "wishlist" | "profile" | "addresses";

export default function AccountPage() {
  const [activeTab, setActiveTab] = useState<Tab>("orders");
  const [wishlist,  setWishlist]  = useState(MOCK_WISHLIST);

  // ── Profile form state ────────────────────────────────
  const [profile, setProfile] = useState({
    firstName: "Mark",
    lastName:  "Ciira",
    email:     "mark@example.com",
    phone:     "+254 712 345 678",
  });
  const [profileSaved, setProfileSaved] = useState(false);

  function saveProfile() {
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  }

  function removeFromWishlist(id: number) {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  }

  const SIDEBAR_LINKS: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "orders",    label: "My Orders",   icon: <Package size={16} />  },
    { id: "wishlist",  label: "Wishlist",    icon: <Heart size={16} />    },
    { id: "profile",   label: "My Profile",  icon: <User size={16} />     },
    { id: "addresses", label: "Addresses",   icon: <MapPin size={16} />   },
  ];

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">My Account</span>
      </div>

      {/* Page Header */}
      <div className="px-10 pt-10 pb-6 border-b border-brand-border">
        <p className="text-[11px] text-brand-muted tracking-widest uppercase mb-1">
          Welcome back
        </p>
        <h1 className="font-display text-[52px] text-brand-dark leading-none tracking-wide">
          {profile.firstName.toUpperCase()} {profile.lastName.toUpperCase()}
        </h1>
      </div>

      {/* Layout */}
      <div className="px-10 py-10 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-10">

        {/* Sidebar */}
        <aside>
          <nav className="flex flex-col gap-1">
            {SIDEBAR_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => setActiveTab(link.id)}
                className={`flex items-center gap-3 px-4 py-3 text-[13px] font-medium
                            text-left transition-all border-l-2 ${
                  activeTab === link.id
                    ? "border-brand-primary text-brand-primary bg-white"
                    : "border-transparent text-brand-muted hover:text-brand-text hover:border-brand-muted"
                }`}
              >
                {link.icon}
                {link.label}
                {activeTab === link.id && (
                  <ChevronRight size={14} className="ml-auto" />
                )}
              </button>
            ))}

            {/* Divider */}
            <div className="border-t border-brand-border my-3" />

            {/* Sign Out */}
            <button className="flex items-center gap-3 px-4 py-3 text-[13px] font-medium text-brand-muted hover:text-red-500 transition-colors text-left border-l-2 border-transparent">
              <LogOut size={16} />
              Sign Out
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main>

          {/* ── Orders Tab ─────────────────────────── */}
          {activeTab === "orders" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                MY ORDERS
              </h2>

              {MOCK_ORDERS.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingBag size={40} className="text-brand-border mx-auto mb-4" strokeWidth={1} />
                  <p className="text-[14px] text-brand-muted mb-6">You have no orders yet.</p>
                  <Link href="/shop" className="btn-primary">Start Shopping</Link>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {MOCK_ORDERS.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white border border-brand-border p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                    >
                      {/* Order Image */}
                      <div className="relative w-16 h-20 flex-shrink-0 overflow-hidden bg-[#EDE8E2]">
                        <Image src={order.image} alt={`Order ${order.id}`} fill className="object-cover" />
                      </div>

                      {/* Order Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                          <p className="text-[13px] font-semibold text-brand-text">
                            Order #{order.id}
                          </p>
                          <StatusBadge status={order.status} />
                        </div>
                        <p className="text-[12px] text-brand-muted mb-1">{order.date}</p>
                        <p className="text-[12px] text-brand-muted">
                          {order.items} item{order.items > 1 ? "s" : ""} · {formatPrice(order.total)}
                        </p>
                      </div>

                      {/* View Button */}
                      <button className="flex items-center gap-2 text-[12px] font-medium text-brand-primary hover:text-brand-dark transition-colors tracking-wide uppercase flex-shrink-0">
                        <Eye size={14} />
                        View
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Wishlist Tab ────────────────────────── */}
          {activeTab === "wishlist" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                WISHLIST
              </h2>

              {wishlist.length === 0 ? (
                <div className="text-center py-20">
                  <Heart size={40} className="text-brand-border mx-auto mb-4" strokeWidth={1} />
                  <p className="text-[14px] text-brand-muted mb-6">Your wishlist is empty.</p>
                  <Link href="/shop" className="btn-primary">Browse Products</Link>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                  {wishlist.map((item) => (
                    <div key={item.id} className="group relative">
                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full
                                   bg-white/90 text-brand-muted hover:text-red-500
                                   transition-colors flex items-center justify-center
                                   opacity-0 group-hover:opacity-100"
                        aria-label="Remove from wishlist"
                      >
                        ×
                      </button>

                      <Link href={`/product/${item.slug}`}>
                        <div
                          className="relative overflow-hidden bg-[#EDE8E2] mb-3"
                          style={{ aspectRatio: "3/4" }}
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          {/* Quick shop overlay */}
                          <div className="absolute bottom-0 left-0 right-0 bg-brand-dark text-white text-center py-3 text-[11px] font-semibold tracking-widest uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                            View Product
                          </div>
                        </div>
                        <p className="text-[14px] font-medium text-brand-text mb-1">{item.name}</p>
                        <p className="text-[15px] font-semibold text-brand-dark">{formatPrice(item.price)}</p>
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* ── Profile Tab ─────────────────────────── */}
          {activeTab === "profile" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                MY PROFILE
              </h2>

              <div className="bg-white border border-brand-border p-7 max-w-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <ProfileField
                    label="First Name"
                    value={profile.firstName}
                    onChange={(v) => setProfile((p) => ({ ...p, firstName: v }))}
                  />
                  <ProfileField
                    label="Last Name"
                    value={profile.lastName}
                    onChange={(v) => setProfile((p) => ({ ...p, lastName: v }))}
                  />
                </div>
                <div className="mb-5">
                  <ProfileField
                    label="Email Address"
                    type="email"
                    value={profile.email}
                    onChange={(v) => setProfile((p) => ({ ...p, email: v }))}
                  />
                </div>
                <div className="mb-8">
                  <ProfileField
                    label="Phone Number"
                    type="tel"
                    value={profile.phone}
                    onChange={(v) => setProfile((p) => ({ ...p, phone: v }))}
                  />
                </div>

                <button
                  onClick={saveProfile}
                  className={`btn-primary transition-all ${profileSaved ? "bg-green-700" : ""}`}
                >
                  {profileSaved ? "Saved ✓" : "Save Changes"}
                </button>
              </div>

              {/* Change Password */}
              <div className="bg-white border border-brand-border p-7 max-w-lg mt-5">
                <h3 className="font-display text-[22px] text-brand-dark leading-none tracking-wide mb-6">
                  CHANGE PASSWORD
                </h3>
                <div className="flex flex-col gap-5 mb-6">
                  <ProfileField label="Current Password" type="password" value="" onChange={() => {}} />
                  <ProfileField label="New Password"     type="password" value="" onChange={() => {}} />
                  <ProfileField label="Confirm Password" type="password" value="" onChange={() => {}} />
                </div>
                <button className="btn-dark">Update Password</button>
              </div>
            </div>
          )}

          {/* ── Addresses Tab ───────────────────────── */}
          {activeTab === "addresses" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                MY ADDRESSES
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Default Address */}
                <div className="bg-white border-2 border-brand-dark p-6 relative">
                  <span className="absolute top-3 right-3 text-[10px] font-semibold tracking-widest uppercase bg-brand-dark text-white px-2 py-0.5">
                    Default
                  </span>
                  <p className="text-[13px] font-semibold text-brand-text mb-2">
                    {profile.firstName} {profile.lastName}
                  </p>
                  <p className="text-[13px] text-brand-muted leading-relaxed">
                    123 Westlands Avenue<br />
                    Nairobi, Nairobi County<br />
                    Kenya<br />
                    {profile.phone}
                  </p>
                  <button className="mt-4 text-[11px] text-brand-primary underline hover:text-brand-dark transition-colors">
                    Edit
                  </button>
                </div>

                {/* Add New Address */}
                <button className="bg-white border-2 border-dashed border-brand-border p-6 flex flex-col items-center justify-center gap-3 text-brand-muted hover:border-brand-primary hover:text-brand-primary transition-all min-h-[160px]">
                  <span className="text-3xl leading-none">+</span>
                  <span className="text-[12px] font-medium tracking-wide uppercase">
                    Add New Address
                  </span>
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

// ── Reusable Profile Field ────────────────────────────────
function ProfileField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-2">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 border border-brand-border bg-brand-bg text-[14px] text-brand-text outline-none focus:border-brand-primary transition-colors"
      />
    </div>
  );
}
