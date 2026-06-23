"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Package, Heart, User, MapPin, LogOut,
  ChevronRight, ShoppingBag, Eye, Loader2
} from "lucide-react";
import { formatPrice, getProductImage } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────
interface Order {
  id:     number;
  number: string;
  status: string;
  total:  string;
  date:   string;
  items:  number;
  image:  string;
}

interface WishlistItem {
  id:    number;
  name:  string;
  slug:  string;
  price: string;
  image: string;
}

interface Address {
  first_name: string;
  last_name:  string;
  address_1:  string;
  address_2:  string;
  city:       string;
  state:      string;
  country:    string;
  phone:      string;
}

// ── Fallback Data ─────────────────────────────────────────
const FALLBACK_ORDERS: Order[] = [
  { id: 1, number: "1234", status: "completed", total: "5600", date: "2025-06-15", items: 1, image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=200&auto=format&fit=crop" },
  { id: 2, number: "1180", status: "processing", total: "7600", date: "2025-06-02", items: 2, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=200&auto=format&fit=crop" },
  { id: 3, number: "1092", status: "completed", total: "1500", date: "2025-05-18", items: 1, image: "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?q=80&w=200&auto=format&fit=crop" },
];

const FALLBACK_WISHLIST: WishlistItem[] = [
  { id: 4,  name: "Harbor Jacket", slug: "harbor-jacket", price: "8900", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=400&auto=format&fit=crop" },
  { id: 6,  name: "Pace Jogger",   slug: "pace-jogger",   price: "4400", image: "https://images.unsplash.com/photo-1602293589930-45821b6d11ce?q=80&w=400&auto=format&fit=crop" },
  { id: 12, name: "Canvas Tote",   slug: "canvas-tote",   price: "2200", image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?q=80&w=400&auto=format&fit=crop" },
];

// ── Status Badge ──────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    completed:  "bg-green-100 text-green-700",
    processing: "bg-amber-100 text-amber-700",
    shipped:    "bg-blue-100 text-blue-700",
    cancelled:  "bg-red-100 text-red-600",
    pending:    "bg-gray-100 text-gray-600",
    "on-hold":  "bg-purple-100 text-purple-600",
  };
  const label = status.charAt(0).toUpperCase() + status.slice(1).replace("-", " ");
  return (
    <span className={`text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded-sm ${map[status] ?? "bg-brand-border text-brand-muted"}`}>
      {label}
    </span>
  );
}

type Tab = "orders" | "wishlist" | "profile" | "addresses";

export default function AccountPage() {
  const [activeTab,    setActiveTab]    = useState<Tab>("orders");
  const [orders,       setOrders]       = useState<Order[]>([]);
  const [wishlist,     setWishlist]     = useState<WishlistItem[]>(FALLBACK_WISHLIST);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [profileSaved, setProfileSaved] = useState(false);
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  // ── Profile State ─────────────────────────────────────
  const [profile, setProfile] = useState({
    firstName:       "Mark",
    lastName:        "Ciira",
    email:           "mark@example.com",
    phone:           "+254 712 345 678",
    currentPassword: "",
    newPassword:     "",
    confirmPassword: "",
  });

  // ── Address State ─────────────────────────────────────
  const [address, setAddress] = useState<Address>({
    first_name: "Mark",
    last_name:  "Ciira",
    address_1:  "123 Westlands Avenue",
    address_2:  "",
    city:       "Nairobi",
    state:      "Nairobi",
    country:    "Kenya",
    phone:      "+254 712 345 678",
  });

  // ── Fetch Orders ──────────────────────────────────────
  useEffect(() => {
    async function fetchOrders() {
      setOrdersLoading(true);
      try {
        const res = await fetch(
          `/api/orders?email=${encodeURIComponent(profile.email)}`
        );
        if (!res.ok) throw new Error("API unavailable");
        const data = await res.json();

        if (data && data.length > 0) {
          const mapped: Order[] = data.map((o: {
            id: number;
            number: string;
            status: string;
            total: string;
            date_created: string;
            line_items: { quantity: number; image?: { src: string } }[];
          }) => ({
            id:     o.id,
            number: o.number,
            status: o.status,
            total:  o.total,
            date:   new Date(o.date_created).toLocaleDateString("en-KE", {
              day: "numeric", month: "short", year: "numeric",
            }),
            items: o.line_items?.reduce(
              (sum: number, item: { quantity: number }) => sum + item.quantity, 0
            ) ?? 1,
            image: o.line_items?.[0]?.image?.src ?? FALLBACK_ORDERS[0].image,
          }));
          setOrders(mapped);
        } else {
          setOrders(FALLBACK_ORDERS);
        }
      } catch {
        setOrders(FALLBACK_ORDERS);
      } finally {
        setOrdersLoading(false);
      }
    }

    if (activeTab === "orders") fetchOrders();
  }, [activeTab, profile.email]);

  // ── Save Profile ──────────────────────────────────────
  async function saveProfile() {
    // In Phase 3 this will call WooCommerce customer update API
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  }

  // ── Change Password ───────────────────────────────────
  function changePassword() {
    setPasswordError("");
    if (!profile.newPassword) {
      setPasswordError("Please enter a new password.");
      return;
    }
    if (profile.newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      return;
    }
    if (profile.newPassword !== profile.confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }
    setPasswordSaved(true);
    setProfile((p) => ({ ...p, currentPassword: "", newPassword: "", confirmPassword: "" }));
    setTimeout(() => setPasswordSaved(false), 2500);
  }

  // ── Remove from Wishlist ──────────────────────────────
  function removeFromWishlist(id: number) {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  }

  const SIDEBAR_LINKS: { id: Tab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { id: "orders",    label: "My Orders",  icon: <Package size={16} />, badge: orders.length },
    { id: "wishlist",  label: "Wishlist",   icon: <Heart size={16} />,   badge: wishlist.length },
    { id: "profile",   label: "My Profile", icon: <User size={16} />   },
    { id: "addresses", label: "Addresses",  icon: <MapPin size={16} />  },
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
        <p className="text-[11px] text-brand-muted tracking-widest uppercase mb-1">Welcome back</p>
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
                className={`flex items-center gap-3 px-4 py-3 text-[13px] font-medium text-left transition-all border-l-2 ${
                  activeTab === link.id
                    ? "border-brand-primary text-brand-primary bg-white"
                    : "border-transparent text-brand-muted hover:text-brand-text hover:border-brand-muted"
                }`}
              >
                {link.icon}
                {link.label}
                {link.badge !== undefined && link.badge > 0 && (
                  <span className="ml-auto text-[10px] bg-brand-border text-brand-muted px-1.5 py-0.5 rounded-full">
                    {link.badge}
                  </span>
                )}
                {activeTab === link.id && <ChevronRight size={14} className="ml-auto" />}
              </button>
            ))}

            <div className="border-t border-brand-border my-3" />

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

              {ordersLoading ? (
                <div className="flex items-center justify-center py-20">
                  <Loader2 size={32} className="text-brand-primary animate-spin" />
                </div>
              ) : orders.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingBag size={40} className="text-brand-border mx-auto mb-4" strokeWidth={1} />
                  <p className="text-[14px] text-brand-muted mb-6">You have no orders yet.</p>
                  <Link href="/shop" className="btn-primary">Start Shopping</Link>
                </div>
              ) : (
                <div className="flex flex-col gap-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-white border border-brand-border p-5 flex flex-col sm:flex-row items-start sm:items-center gap-5"
                    >
                      <div className="relative w-16 h-20 flex-shrink-0 overflow-hidden bg-[#EDE8E2]">
                        <Image src={order.image} alt={`Order #${order.number}`} fill className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-3 mb-1 flex-wrap">
                          <p className="text-[13px] font-semibold text-brand-text">
                            Order #{order.number}
                          </p>
                          <StatusBadge status={order.status} />
                        </div>
                        <p className="text-[12px] text-brand-muted mb-1">{order.date}</p>
                        <p className="text-[12px] text-brand-muted">
                          {order.items} item{order.items !== 1 ? "s" : ""} · {formatPrice(order.total)}
                        </p>
                      </div>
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
                      <button
                        onClick={() => removeFromWishlist(item.id)}
                        className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-white/90 text-brand-muted hover:text-red-500 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 text-lg leading-none"
                        aria-label="Remove from wishlist"
                      >
                        ×
                      </button>
                      <Link href={`/product/${item.slug}`}>
                        <div className="relative overflow-hidden bg-[#EDE8E2] mb-3" style={{ aspectRatio: "3/4" }}>
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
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

              {/* Personal Info */}
              <div className="bg-white border border-brand-border p-7 max-w-lg mb-5">
                <h3 className="font-display text-[22px] text-brand-dark leading-none tracking-wide mb-6">
                  PERSONAL INFORMATION
                </h3>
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
              <div className="bg-white border border-brand-border p-7 max-w-lg">
                <h3 className="font-display text-[22px] text-brand-dark leading-none tracking-wide mb-6">
                  CHANGE PASSWORD
                </h3>
                <div className="flex flex-col gap-5 mb-2">
                  <ProfileField
                    label="Current Password"
                    type="password"
                    value={profile.currentPassword}
                    onChange={(v) => setProfile((p) => ({ ...p, currentPassword: v }))}
                    placeholder="Enter current password"
                  />
                  <ProfileField
                    label="New Password"
                    type="password"
                    value={profile.newPassword}
                    onChange={(v) => setProfile((p) => ({ ...p, newPassword: v }))}
                    placeholder="Min. 8 characters"
                  />
                  <ProfileField
                    label="Confirm New Password"
                    type="password"
                    value={profile.confirmPassword}
                    onChange={(v) => setProfile((p) => ({ ...p, confirmPassword: v }))}
                    placeholder="Repeat new password"
                  />
                </div>
                {passwordError && (
                  <p className="text-[12px] text-red-500 mb-4">{passwordError}</p>
                )}
                {passwordSaved && (
                  <p className="text-[12px] text-green-600 mb-4">Password updated successfully ✓</p>
                )}
                <button onClick={changePassword} className="btn-dark mt-2">
                  Update Password
                </button>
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
                  <p className="text-[13px] font-semibold text-brand-text mb-3">
                    {address.first_name} {address.last_name}
                  </p>
                  <div className="flex flex-col gap-1">
                    <ProfileField
                      label="Address Line 1"
                      value={address.address_1}
                      onChange={(v) => setAddress((a) => ({ ...a, address_1: v }))}
                    />
                    <ProfileField
                      label="Address Line 2"
                      value={address.address_2}
                      onChange={(v) => setAddress((a) => ({ ...a, address_2: v }))}
                      placeholder="Optional"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <ProfileField
                        label="City"
                        value={address.city}
                        onChange={(v) => setAddress((a) => ({ ...a, city: v }))}
                      />
                      <ProfileField
                        label="County"
                        value={address.state}
                        onChange={(v) => setAddress((a) => ({ ...a, state: v }))}
                      />
                    </div>
                    <ProfileField
                      label="Phone"
                      type="tel"
                      value={address.phone}
                      onChange={(v) => setAddress((a) => ({ ...a, phone: v }))}
                    />
                  </div>
                  <button className="btn-primary mt-5 text-[11px] py-2.5 px-5">
                    Save Address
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
  label, value, onChange, type = "text", placeholder,
}: {
  label: string; value: string; onChange: (v: string) => void;
  type?: string; placeholder?: string;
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
        placeholder={placeholder}
        className="w-full px-4 py-3 border border-brand-border bg-brand-bg text-[14px] text-brand-text outline-none focus:border-brand-primary transition-colors placeholder:text-brand-muted"
      />
    </div>
  );
}
