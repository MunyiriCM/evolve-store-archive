"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, CheckCircle } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/utils";

// ── Kenyan Counties ───────────────────────────────────────
const COUNTIES = [
  "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret",
  "Thika", "Malindi", "Kitale", "Garissa", "Kakamega",
  "Meru", "Nyeri", "Machakos", "Kisii", "Kericho",
  "Embu", "Migori", "Homa Bay", "Kilifi", "Kwale",
  "Other",
];

// ── Shipping Methods ──────────────────────────────────────
const SHIPPING_METHODS = [
  { id: "standard", label: "Standard Delivery",   desc: "2–5 business days",  price: 500  },
  { id: "express",  label: "Express Delivery",    desc: "Next business day",   price: 1200 },
  { id: "pickup",   label: "Pickup Point",         desc: "Ready in 2–3 days",  price: 0    },
];

type Step = "details" | "shipping" | "payment" | "success";

export default function CheckoutPage() {
  const items      = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const clearCart  = useCartStore((s) => s.clearCart);

  const [step,           setStep]           = useState<Step>("details");
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [mounted,        setMounted]        = useState(false);
  const [isSubmitting,   setIsSubmitting]   = useState(false);
  const [orderNumber,    setOrderNumber]    = useState("");

  useEffect(() => { setMounted(true); }, []);

  // ── Form State ────────────────────────────────────────
  const [form, setForm] = useState({
    firstName:  "",
    lastName:   "",
    email:      "",
    phone:      "",
    address1:   "",
    address2:   "",
    city:       "",
    county:     "",
    mpesaPhone: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  function updateForm(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  // ── Calculations ──────────────────────────────────────
  const selectedShipping = SHIPPING_METHODS.find((m) => m.id === shippingMethod)!;
  const shippingCost     = totalPrice >= 10000 ? 0 : selectedShipping.price;
  const orderTotal       = totalPrice + shippingCost;

  // ── Validation ────────────────────────────────────────
  function validateDetails(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.firstName.trim()) newErrors.firstName = "Required";
    if (!form.lastName.trim())  newErrors.lastName  = "Required";
    if (!form.email.trim())     newErrors.email     = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = "Invalid email";
    if (!form.phone.trim())     newErrors.phone     = "Required";
    if (!form.address1.trim())  newErrors.address1  = "Required";
    if (!form.city.trim())      newErrors.city      = "Required";
    if (!form.county)           newErrors.county    = "Required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  function validatePayment(): boolean {
    const newErrors: Record<string, string> = {};
    if (!form.mpesaPhone.trim()) newErrors.mpesaPhone = "Required";
    if (!/^(\+254|0)[17]\d{8}$/.test(form.mpesaPhone.replace(/\s/g, ""))) {
      newErrors.mpesaPhone = "Enter a valid Kenyan phone number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // ── Submit Order ──────────────────────────────────────
  // In Phase 3 this will call the WooCommerce createOrder API
  // and trigger the Pesapal payment flow
  async function handlePlaceOrder() {
    if (!validatePayment()) return;
    setIsSubmitting(true);

    // Simulate API call delay
    await new Promise((res) => setTimeout(res, 2000));

    // Generate mock order number
    const num = `EV${Date.now().toString().slice(-6)}`;
    setOrderNumber(num);
    clearCart();
    setStep("success");
    setIsSubmitting(false);
  }

  // ── Empty Cart Guard ──────────────────────────────────
  if (mounted && items.length === 0 && step !== "success") {
    return (
      <div className="bg-brand-bg min-h-screen flex flex-col items-center justify-center px-10 text-center">
        <ShoppingBag size={48} className="text-brand-border mb-6" strokeWidth={1} />
        <h1 className="font-display text-[40px] text-brand-dark leading-none tracking-wide mb-4">
          YOUR CART IS EMPTY
        </h1>
        <p className="text-[14px] text-brand-muted mb-8">
          Add some items before checking out.
        </p>
        <Link href="/shop" className="btn-primary">Browse Shop</Link>
      </div>
    );
  }

  // ── Success Screen ────────────────────────────────────
  if (step === "success") {
    return (
      <div className="bg-brand-bg min-h-screen flex flex-col items-center justify-center px-10 text-center">
        <CheckCircle size={64} className="text-green-600 mb-6" strokeWidth={1.5} />
        <h1 className="font-display text-[52px] text-brand-dark leading-none tracking-wide mb-3">
          ORDER PLACED!
        </h1>
        <p className="text-[15px] text-brand-muted mb-2">
          Thank you, {form.firstName}. Your order has been confirmed.
        </p>
        <p className="text-[13px] text-brand-muted mb-8">
          Order number: <span className="font-semibold text-brand-dark">{orderNumber}</span>
        </p>
        <p className="text-[13px] text-brand-muted mb-10 max-w-sm">
          A confirmation email has been sent to{" "}
          <span className="font-medium text-brand-text">{form.email}</span>.
          You will receive an M-Pesa payment prompt shortly.
        </p>
        <div className="flex gap-4">
          <Link href="/shop" className="btn-primary">Continue Shopping</Link>
          <Link href="/account/orders" className="btn-ghost">View Orders</Link>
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
        <Link href="/cart" className="hover:text-brand-primary transition-colors">Cart</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Checkout</span>
      </div>

      {/* Page Header */}
      <div className="px-10 pt-10 pb-6 border-b border-brand-border">
        <Link href="/cart" className="inline-flex items-center gap-2 text-[12px] text-brand-muted hover:text-brand-primary transition-colors tracking-wide uppercase mb-4">
          <ArrowLeft size={14} />
          Back to Cart
        </Link>
        <h1 className="font-display text-[52px] text-brand-dark leading-none tracking-wide">
          CHECKOUT
        </h1>
      </div>

      {/* Step Indicator */}
      <div className="px-10 py-5 border-b border-brand-border">
        <div className="flex items-center gap-3 text-[12px] tracking-widest uppercase">
          {[
            { id: "details",  label: "1. Details"  },
            { id: "shipping", label: "2. Shipping"  },
            { id: "payment",  label: "3. Payment"   },
          ].map((s, i) => {
            const stepOrder = ["details", "shipping", "payment"];
            const isActive  = s.id === step;
            const isDone    = stepOrder.indexOf(step) > i;
            return (
              <div key={s.id} className="flex items-center gap-3">
                <span className={`font-medium transition-colors ${
                  isActive ? "text-brand-primary" :
                  isDone   ? "text-green-600"     :
                             "text-brand-muted"
                }`}>
                  {isDone ? "✓ " : ""}{s.label}
                </span>
                {i < 2 && <span className="text-brand-border">—</span>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Layout */}
      <div className="px-10 py-10 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">

        {/* Left: Form Steps */}
        <div>

          {/* ── Step 1: Customer Details ─────────────── */}
          {step === "details" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                YOUR DETAILS
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <Field
                  label="First Name"
                  value={form.firstName}
                  onChange={(v) => updateForm("firstName", v)}
                  error={errors.firstName}
                  placeholder="Mark"
                />
                <Field
                  label="Last Name"
                  value={form.lastName}
                  onChange={(v) => updateForm("lastName", v)}
                  error={errors.lastName}
                  placeholder="Ciira"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <Field
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={(v) => updateForm("email", v)}
                  error={errors.email}
                  placeholder="mark@example.com"
                />
                <Field
                  label="Phone Number"
                  type="tel"
                  value={form.phone}
                  onChange={(v) => updateForm("phone", v)}
                  error={errors.phone}
                  placeholder="+254 7XX XXX XXX"
                />
              </div>

              <div className="mb-5">
                <Field
                  label="Address Line 1"
                  value={form.address1}
                  onChange={(v) => updateForm("address1", v)}
                  error={errors.address1}
                  placeholder="House / Apartment / Street"
                />
              </div>

              <div className="mb-5">
                <Field
                  label="Address Line 2 (Optional)"
                  value={form.address2}
                  onChange={(v) => updateForm("address2", v)}
                  placeholder="Estate / Area"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                <Field
                  label="City / Town"
                  value={form.city}
                  onChange={(v) => updateForm("city", v)}
                  error={errors.city}
                  placeholder="Nairobi"
                />
                <div>
                  <label className="block text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-2">
                    County
                  </label>
                  <select
                    value={form.county}
                    onChange={(e) => updateForm("county", e.target.value)}
                    className={`w-full px-4 py-3 border text-[14px] text-brand-text bg-white outline-none transition-colors ${
                      errors.county ? "border-red-400" : "border-brand-border focus:border-brand-primary"
                    }`}
                  >
                    <option value="">Select county</option>
                    {COUNTIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {errors.county && (
                    <p className="text-[11px] text-red-500 mt-1">{errors.county}</p>
                  )}
                </div>
              </div>

              <button
                onClick={() => { if (validateDetails()) setStep("shipping"); }}
                className="btn-primary w-full text-center"
              >
                Continue to Shipping
              </button>
            </div>
          )}

          {/* ── Step 2: Shipping ─────────────────────── */}
          {step === "shipping" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                SHIPPING METHOD
              </h2>

              <div className="flex flex-col gap-4 mb-8">
                {SHIPPING_METHODS.map((method) => {
                  const isFree = totalPrice >= 10000;
                  const cost   = isFree ? 0 : method.price;
                  return (
                    <button
                      key={method.id}
                      onClick={() => setShippingMethod(method.id)}
                      className={`w-full flex items-center justify-between px-6 py-5 border-2 text-left transition-all ${
                        shippingMethod === method.id
                          ? "border-brand-dark bg-white"
                          : "border-brand-border bg-white hover:border-brand-muted"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                          shippingMethod === method.id ? "border-brand-dark" : "border-brand-muted"
                        }`}>
                          {shippingMethod === method.id && (
                            <div className="w-2 h-2 rounded-full bg-brand-dark" />
                          )}
                        </div>
                        <div>
                          <p className="text-[14px] font-medium text-brand-text">{method.label}</p>
                          <p className="text-[12px] text-brand-muted">{method.desc}</p>
                        </div>
                      </div>
                      <p className="text-[14px] font-semibold text-brand-dark">
                        {cost === 0 ? (
                          <span className="text-green-600">Free</span>
                        ) : (
                          formatPrice(cost)
                        )}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Delivery Address Summary */}
              <div className="bg-white border border-brand-border p-5 mb-8">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-3">
                  Delivering to
                </p>
                <p className="text-[14px] text-brand-text font-medium">
                  {form.firstName} {form.lastName}
                </p>
                <p className="text-[13px] text-brand-muted">{form.address1}</p>
                {form.address2 && <p className="text-[13px] text-brand-muted">{form.address2}</p>}
                <p className="text-[13px] text-brand-muted">{form.city}, {form.county}</p>
                <button
                  onClick={() => setStep("details")}
                  className="text-[11px] text-brand-primary underline mt-2 hover:text-brand-dark transition-colors"
                >
                  Edit address
                </button>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep("details")}
                  className="btn-ghost"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep("payment")}
                  className="btn-primary flex-1 text-center"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {/* ── Step 3: Payment ──────────────────────── */}
          {step === "payment" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                PAYMENT
              </h2>

              {/* Payment Method — M-Pesa (default for Kenya) */}
              <div className="border-2 border-brand-dark bg-white p-6 mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-4 h-4 rounded-full border-2 border-brand-dark flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-brand-dark" />
                  </div>
                  <p className="text-[14px] font-medium text-brand-text">M-Pesa / Airtel Money</p>
                  <span className="ml-auto text-[11px] bg-green-100 text-green-700 px-2 py-0.5 font-medium tracking-wide">
                    Recommended
                  </span>
                </div>
                <p className="text-[13px] text-brand-muted mb-5">
                  Enter the phone number registered with your mobile money account.
                  You will receive a payment prompt after placing your order.
                </p>
                <Field
                  label="M-Pesa / Airtel Phone Number"
                  type="tel"
                  value={form.mpesaPhone}
                  onChange={(v) => updateForm("mpesaPhone", v)}
                  error={errors.mpesaPhone}
                  placeholder="+254 7XX XXX XXX"
                />
              </div>

              {/* Other Methods */}
              <div className="border border-brand-border bg-white p-5 mb-8 opacity-60">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full border-2 border-brand-muted" />
                  <p className="text-[14px] font-medium text-brand-muted">
                    Card / PayPal — via Pesapal
                  </p>
                  <span className="ml-auto text-[11px] text-brand-muted">Coming soon</span>
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-white border border-brand-border p-5 mb-8">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-4">
                  Order Summary
                </p>
                <div className="flex justify-between text-[13px] mb-2">
                  <span className="text-brand-muted">Subtotal</span>
                  <span className="font-medium">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-[13px] mb-4">
                  <span className="text-brand-muted">Shipping</span>
                  <span className="font-medium">
                    {shippingCost === 0
                      ? <span className="text-green-600">Free</span>
                      : formatPrice(shippingCost)
                    }
                  </span>
                </div>
                <div className="border-t border-brand-border pt-4 flex justify-between">
                  <span className="text-[15px] font-semibold">Total</span>
                  <span className="text-[18px] font-bold text-brand-dark">{formatPrice(orderTotal)}</span>
                </div>
              </div>

              <div className="flex gap-4">
                <button onClick={() => setStep("shipping")} className="btn-ghost">
                  Back
                </button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className={`flex-1 py-4 text-[13px] font-semibold tracking-widest uppercase transition-all ${
                    isSubmitting
                      ? "bg-brand-muted text-white cursor-not-allowed"
                      : "bg-brand-primary text-white hover:bg-brand-dark"
                  }`}
                >
                  {isSubmitting ? "Placing Order..." : `Place Order — ${formatPrice(orderTotal)}`}
                </button>
              </div>

              <p className="text-[11px] text-brand-muted text-center mt-4">
                By placing your order you agree to our{" "}
                <Link href="/terms" className="underline hover:text-brand-primary">Terms & Conditions</Link>
                {" "}and{" "}
                <Link href="/privacy" className="underline hover:text-brand-primary">Privacy Policy</Link>
              </p>
            </div>
          )}
        </div>

        {/* Right: Order Summary Sidebar */}
        <div>
          <div className="bg-white border border-brand-border p-7 sticky top-24">
            <h2 className="font-display text-[24px] text-brand-dark leading-none tracking-wide mb-6">
              YOUR ORDER
            </h2>

            {/* Items */}
            <div className="divide-y divide-brand-border mb-6">
              {mounted && items.map((item) => (
                <div
                  key={`${item.productId}-${item.size}-${item.colour}`}
                  className="flex gap-3 py-4"
                >
                  <div className="relative w-14 h-16 flex-shrink-0 overflow-hidden bg-[#EDE8E2]">
                    <Image src={item.image} alt={item.name} fill className="object-cover" />
                    <span className="absolute -top-1 -right-1 bg-brand-dark text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-medium text-brand-text truncate">{item.name}</p>
                    <p className="text-[11px] text-brand-muted">{item.size} · {item.colour}</p>
                    <p className="text-[13px] font-semibold text-brand-dark mt-1">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Totals */}
            <div className="space-y-3 text-[13px] border-t border-brand-border pt-4">
              <div className="flex justify-between">
                <span className="text-brand-muted">Subtotal</span>
                <span className="font-medium">{mounted ? formatPrice(totalPrice) : "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Shipping</span>
                <span className="font-medium">
                  {mounted
                    ? shippingCost === 0
                      ? <span className="text-green-600">Free</span>
                      : formatPrice(shippingCost)
                    : "—"
                  }
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-brand-border">
                <span className="text-[15px] font-semibold">Total</span>
                <span className="text-[18px] font-bold text-brand-dark">
                  {mounted ? formatPrice(orderTotal) : "—"}
                </span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

// ── Reusable Field Component ──────────────────────────────
function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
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
        placeholder={placeholder}
        className={`w-full px-4 py-3 border text-[14px] text-brand-text bg-white outline-none transition-colors placeholder:text-brand-muted ${
          error
            ? "border-red-400 focus:border-red-400"
            : "border-brand-border focus:border-brand-primary"
        }`}
      />
      {error && <p className="text-[11px] text-red-500 mt-1">{error}</p>}
    </div>
  );
}
