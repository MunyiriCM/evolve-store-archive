"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight, Tag, X, MessageCircle } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";

// ── Offline fallback coupons ──────────────────────────────
const OFFLINE_COUPONS: Record<string, { type: string; amount: number }> = {
  "EVOLVE10": { type: "percent",    amount: 10 },
  "NEWDROP":  { type: "percent",    amount: 15 },
  "WELCOME":  { type: "percent",    amount: 20 },
  "FLAT500":  { type: "fixed_cart", amount: 500 },
};

export default function CartPage() {
  const items          = useCartStore((s) => s.items);
  const removeItem     = useCartStore((s) => s.removeItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const totalPrice     = useCartStore((s) => s.totalPrice());
  const clearCart      = useCartStore((s) => s.clearCart);

  const [mounted,       setMounted]       = useState(false);
  const [promoInput,    setPromoInput]    = useState("");
  const [promoCode,     setPromoCode]     = useState("");
  const [promoType,     setPromoType]     = useState<"percent" | "fixed_cart">("percent");
  const [promoAmount,   setPromoAmount]   = useState(0);
  const [promoError,    setPromoError]    = useState("");
  const [promoLoading,  setPromoLoading]  = useState(false);

  useEffect(() => { setMounted(true); }, []);

  // ── Calculations ──────────────────────────────────────
  const SHIPPING_THRESHOLD = 10000;
  const SHIPPING_COST      = totalPrice >= SHIPPING_THRESHOLD ? 0 : 500;
  const amountToFreeShip   = SHIPPING_THRESHOLD - totalPrice;

  const discountAmount = promoCode
    ? promoType === "percent"
      ? Math.round(totalPrice * (promoAmount / 100))
      : promoAmount
    : 0;

  const orderTotal = totalPrice - discountAmount + SHIPPING_COST;

  // ── WhatsApp order message ─────────────────────────────
  // Builds a pre-filled message listing every cart item so
  // customers can place an order directly via WhatsApp as
  // an alternative to the online checkout flow.
  const whatsappItemsList = items
    .map((item) => `- ${item.name} (${item.size}/${item.colour}) x${item.quantity} — ${formatPrice(item.price * item.quantity)}`)
    .join("\n");

  const whatsappMessage =
    `Hi, I'd like to place an order:\n\n${whatsappItemsList}\n\nTotal: ${formatPrice(orderTotal)}`;

  const whatsappOrderUrl = `https://wa.me/2540141437239?text=${encodeURIComponent(whatsappMessage)}`;

  // ── Validate Promo Code ───────────────────────────────
  async function applyPromoCode() {
    const code = promoInput.trim().toUpperCase();
    if (!code) return;

    setPromoLoading(true);
    setPromoError("");

    try {
      const res = await fetch(`/api/coupons/${code}`);
      const data = await res.json();

      if (data.valid) {
        setPromoCode(code);
        setPromoType(data.discount_type === "fixed_cart" ? "fixed_cart" : "percent");
        setPromoAmount(Number(data.amount));
        setPromoError("");
      } else {
        const offline = OFFLINE_COUPONS[code];
        if (offline) {
          setPromoCode(code);
          setPromoType(offline.type as "percent" | "fixed_cart");
          setPromoAmount(offline.amount);
          setPromoError("");
        } else {
          setPromoError(data.error ?? "Invalid promo code");
          setPromoCode("");
          setPromoAmount(0);
        }
      }
    } catch {
      const offline = OFFLINE_COUPONS[code];
      if (offline) {
        setPromoCode(code);
        setPromoType(offline.type as "percent" | "fixed_cart");
        setPromoAmount(offline.amount);
        setPromoError("");
      } else {
        setPromoError("Invalid promo code. Please try again.");
        setPromoCode("");
        setPromoAmount(0);
      }
    } finally {
      setPromoLoading(false);
    }
  }

  function removePromo() {
    setPromoCode("");
    setPromoAmount(0);
    setPromoInput("");
    setPromoError("");
  }

  // ── Empty Cart ────────────────────────────────────────
  if (mounted && items.length === 0) {
    return (
      <div className="bg-brand-bg min-h-screen">
        <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
          <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-brand-text font-medium">Cart</span>
        </div>
        <div className="flex flex-col items-center justify-center py-32 px-10 text-center">
          <ShoppingBag size={48} className="text-brand-border mb-6" strokeWidth={1} />
          <h1 className="font-display text-[48px] text-brand-dark leading-none tracking-wide mb-4">
            YOUR CART IS EMPTY
          </h1>
          <p className="text-[14px] text-brand-muted mb-8 max-w-sm">
            Looks like you have not added anything yet.
            Browse the collection and find something you love.
          </p>
          <Link href="/shop" className="btn-primary">Shop Now</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Cart</span>
      </div>

      {/* Page Header */}
      <div className="px-10 pt-10 pb-6 border-b border-brand-border">
        <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
          YOUR CART
        </h1>
        <p className="text-[13px] text-brand-muted mt-2">
          {mounted ? `${items.reduce((s, i) => s + i.quantity, 0)} items` : ""}
        </p>
      </div>

      {/* Free Shipping Progress */}
      {mounted && totalPrice < SHIPPING_THRESHOLD && (
        <div className="px-10 py-4 bg-white border-b border-brand-border">
          <p className="text-[12px] text-brand-muted mb-2">
            You are{" "}
            <span className="font-semibold text-brand-primary">
              {formatPrice(amountToFreeShip)}
            </span>{" "}
            away from free delivery
          </p>
          <div className="w-full h-1.5 bg-brand-border rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-primary transition-all duration-500 rounded-full"
              style={{ width: `${Math.min((totalPrice / SHIPPING_THRESHOLD) * 100, 100)}%` }}
            />
          </div>
        </div>
      )}

      {mounted && totalPrice >= SHIPPING_THRESHOLD && (
        <div className="px-10 py-3 bg-green-50 border-b border-green-100">
          <p className="text-[12px] text-green-700 font-medium">
            🎉 You qualify for free delivery!
          </p>
        </div>
      )}

      {/* Main Layout */}
      <div className="px-10 py-10 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">

        {/* Left: Cart Items */}
        <div>
          <div className="hidden md:grid grid-cols-[2fr_1fr_1fr_1fr] gap-4 pb-4 border-b border-brand-border text-[11px] font-semibold tracking-widest uppercase text-brand-muted">
            <span>Product</span>
            <span className="text-center">Price</span>
            <span className="text-center">Quantity</span>
            <span className="text-right">Total</span>
          </div>

          <div className="divide-y divide-brand-border">
            {mounted && items.map((item) => (
              <div
                key={`${item.productId}-${item.variationId}-${item.size}-${item.colour}`}
                className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr_1fr] gap-4 items-center py-6"
              >
                <div className="flex gap-4 items-start">
                  <div className="relative w-20 h-24 flex-shrink-0 overflow-hidden bg-[#EDE8E2]">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-[14px] font-medium text-brand-text mb-1">{item.name}</p>
                    {item.size   && <p className="text-[12px] text-brand-muted">Size: {item.size}</p>}
                    {item.colour && <p className="text-[12px] text-brand-muted">Colour: {item.colour}</p>}
                    <p className="text-[13px] font-semibold text-brand-dark mt-2 md:hidden">
                      {formatPrice(item.price)}
                    </p>
                  </div>
                </div>

                <p className="hidden md:block text-[14px] font-medium text-brand-text text-center">
                  {formatPrice(item.price)}
                </p>

                <div className="flex items-center gap-2 md:justify-center">
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variationId)}
                    className="w-8 h-8 border border-brand-border flex items-center justify-center text-brand-muted hover:border-brand-primary hover:text-brand-primary transition-all"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={12} />
                  </button>
                  <span className="w-8 text-center text-[14px] font-medium text-brand-text">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variationId)}
                    className="w-8 h-8 border border-brand-border flex items-center justify-center text-brand-muted hover:border-brand-primary hover:text-brand-primary transition-all"
                    aria-label="Increase quantity"
                  >
                    <Plus size={12} />
                  </button>
                  <button
                    onClick={() => removeItem(item.productId, item.variationId)}
                    className="ml-2 text-brand-muted hover:text-red-500 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>

                <p className="hidden md:block text-[14px] font-semibold text-brand-dark text-right">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-6 pt-6 border-t border-brand-border">
            <Link href="/shop" className="text-[12px] text-brand-muted hover:text-brand-primary transition-colors tracking-wide uppercase underline">
              Continue Shopping
            </Link>
            <button
              onClick={clearCart}
              className="text-[12px] text-brand-muted hover:text-red-500 transition-colors tracking-wide uppercase underline"
            >
              Clear Cart
            </button>
          </div>
        </div>

        {/* Right: Order Summary */}
        <div>
          <div className="bg-white border border-brand-border p-7 sticky top-24">
            <h2 className="font-display text-[28px] text-brand-dark leading-none tracking-wide mb-6">
              ORDER SUMMARY
            </h2>

            <div className="flex justify-between items-center mb-3 text-[14px]">
              <span className="text-brand-muted">Subtotal</span>
              <span className="font-medium text-brand-text">
                {mounted ? formatPrice(totalPrice) : "—"}
              </span>
            </div>

            {promoCode && (
              <div className="flex justify-between items-center mb-3 text-[14px]">
                <span className="text-green-600 flex items-center gap-1">
                  <Tag size={12} />
                  {promoCode}
                  {promoType === "percent" ? ` (${promoAmount}% off)` : ""}
                </span>
                <span className="font-medium text-green-600">
                  -{formatPrice(discountAmount)}
                </span>
              </div>
            )}

            <div className="flex justify-between items-center mb-6 text-[14px]">
              <span className="text-brand-muted">Shipping</span>
              <span className="font-medium text-brand-text">
                {mounted
                  ? SHIPPING_COST === 0
                    ? <span className="text-green-600">Free</span>
                    : formatPrice(SHIPPING_COST)
                  : "—"
                }
              </span>
            </div>

            <div className="border-t border-brand-border mb-6" />

            <div className="flex justify-between items-center mb-8">
              <span className="text-[15px] font-semibold text-brand-text">Total</span>
              <span className="text-[20px] font-bold text-brand-dark">
                {mounted ? formatPrice(orderTotal) : "—"}
              </span>
            </div>

            {!promoCode ? (
              <div className="mb-6">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-2">
                  Promo Code
                </p>
                <div className="flex">
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                    onKeyDown={(e) => e.key === "Enter" && applyPromoCode()}
                    placeholder="Enter code"
                    className="flex-1 px-4 py-2.5 border border-brand-border bg-brand-bg text-[13px] text-brand-text outline-none focus:border-brand-primary transition-colors placeholder:text-brand-muted"
                  />
                  <button
                    onClick={applyPromoCode}
                    disabled={promoLoading}
                    className="px-4 py-2.5 bg-brand-dark text-white text-[12px] font-medium tracking-wide uppercase hover:bg-brand-primary transition-colors disabled:opacity-60"
                  >
                    {promoLoading ? "..." : "Apply"}
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-red-500 mt-2">{promoError}</p>
                )}
                <p className="text-[11px] text-brand-muted mt-2">
                  Try: EVOLVE10, NEWDROP, WELCOME, FLAT500
                </p>
              </div>
            ) : (
              <div className="mb-6 flex items-center justify-between bg-green-50 border border-green-200 px-4 py-3">
                <p className="text-[12px] text-green-700 font-medium flex items-center gap-2">
                  <Tag size={12} />
                  {promoCode} applied —{" "}
                  {promoType === "percent"
                    ? `${promoAmount}% off`
                    : `KES ${promoAmount} off`
                  }
                </p>
                <button
                  onClick={removePromo}
                  className="text-green-600 hover:text-red-500 transition-colors"
                  aria-label="Remove promo code"
                >
                  <X size={14} />
                </button>
              </div>
            )}

            {/* Checkout Button */}
            <Link
              href="/checkout"
              className="w-full flex items-center justify-center gap-3 bg-brand-primary text-white py-4 text-[13px] font-semibold tracking-widest uppercase hover:bg-brand-dark transition-colors"
            >
              Proceed to Checkout
              <ArrowRight size={16} />
            </Link>

            {/* WhatsApp Order Button */}
            <a
              href={whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-3 border-2 border-brand-dark text-brand-dark py-4 text-[13px] font-semibold tracking-widest uppercase hover:bg-brand-dark hover:text-white transition-colors mt-3"
            >
              <MessageCircle size={16} />
              Order via WhatsApp
            </a>

            {/* Payment Badges */}
            <div className="mt-5 flex gap-2 justify-center flex-wrap">
              {["M-Pesa", "Airtel", "Visa", "Mastercard"].map((method) => (
                <span
                  key={method}
                  className="bg-brand-bg border border-brand-border text-brand-muted px-2.5 py-1 text-[10px] font-medium tracking-wide rounded-sm"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
