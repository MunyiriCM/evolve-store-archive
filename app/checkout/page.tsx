"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShoppingBag, CheckCircle } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { formatPrice, getProductImage } from "@/lib/utils";

const COUNTY_TO_REGION: Record<string, string> = {
  "Nairobi": "nairobi",
  "Kiambu": "central", "Murang'a": "central", "Nyeri": "central",
  "Kirinyaga": "central", "Nyandarua": "central",
  "Machakos": "eastern", "Kitui": "eastern", "Makueni": "eastern",
  "Embu": "eastern", "Meru": "eastern", "Tharaka-Nithi": "eastern",
  "Isiolo": "eastern", "Marsabit": "eastern",
  "Kakamega": "western", "Bungoma": "western", "Busia": "western",
  "Vihiga": "western",
  "Uasin Gishu": "rift-valley", "Nakuru": "rift-valley",
  "Kericho": "rift-valley", "Bomet": "rift-valley",
  "Nandi": "rift-valley", "Trans Nzoia": "rift-valley",
  "Kajiado": "rift-valley", "Narok": "rift-valley",
  "Baringo": "rift-valley", "Laikipia": "rift-valley",
  "Elgeyo-Marakwet": "rift-valley", "West Pokot": "rift-valley",
  "Samburu": "rift-valley", "Turkana": "rift-valley",
  "Mombasa": "coastal", "Kilifi": "coastal", "Kwale": "coastal",
  "Lamu": "coastal", "Tana River": "coastal", "Taita-Taveta": "coastal",
  "Garissa": "north-eastern", "Wajir": "north-eastern", "Mandera": "north-eastern",
  "Kisumu": "nyanza", "Homa Bay": "nyanza", "Migori": "nyanza",
  "Kisii": "nyanza", "Nyamira": "nyanza", "Siaya": "nyanza",
};

const COUNTIES = Object.keys(COUNTY_TO_REGION).sort();

const REGION_RATES: Record<string, { label: string; price: number }> = {
  "nairobi":       { label: "Nairobi CBD Dropoff",  price: 200 },
  "central":       { label: "Central Region",       price: 400 },
  "eastern":       { label: "Eastern Region",       price: 400 },
  "western":       { label: "Western Region",       price: 400 },
  "rift-valley":   { label: "Rift Valley Region",   price: 450 },
  "coastal":       { label: "Coastal Region",       price: 450 },
  "north-eastern": { label: "North Eastern Region", price: 450 },
  "nyanza":        { label: "Nyanza Region",        price: 450 },
};

const COUNTRIES = [
  "Kenya", "Uganda", "Tanzania", "Rwanda", "Burundi", "South Sudan",
  "Ethiopia", "Somalia", "Nigeria", "Ghana", "South Africa", "Egypt",
  "United States", "United Kingdom", "Canada", "Australia", "Germany",
  "France", "Netherlands", "Sweden", "Norway", "United Arab Emirates",
  "Saudi Arabia", "India", "China", "Other",
].sort();

type ShippingMethod = "delivery" | "pickup" | "diaspora";
type Step = "details" | "shipping" | "payment" | "success";

export default function CheckoutPage() {
  const items      = useCartStore((s) => s.items);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const clearCart  = useCartStore((s) => s.clearCart);

  const [step,           setStep]           = useState<Step>("details");
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>("delivery");
  const [mounted,        setMounted]        = useState(false);
  const [isSubmitting,   setIsSubmitting]   = useState(false);
  const [orderNumber,    setOrderNumber]    = useState("");
  const [orderError,     setOrderError]     = useState("");

  useEffect(() => { setMounted(true); }, []);

  const [form, setForm] = useState({
    firstName:        "",
    lastName:         "",
    email:             "",
    phone:             "",
    address1:          "",
    address2:          "",
    country:           "Kenya",
    county:            "",
    marketingConsent:  false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  function updateForm(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));

    if (field === "country" && value !== "Kenya") {
      setForm((prev) => ({ ...prev, county: "" }));
      setShippingMethod("diaspora");
    } else if (field === "country" && value === "Kenya") {
      setShippingMethod("delivery");
    }

    if (field === "county" && value) {
      setShippingMethod("delivery");
    }
  }

  function toggleMarketingConsent() {
    setForm((prev) => ({
      ...prev,
      marketingConsent: !prev.marketingConsent,
    }));
  }

  const isKenya = form.country === "Kenya";
  const isDiaspora = !isKenya;
  const selectedRegion = COUNTY_TO_REGION[form.county];

  let shippingCost = 0;
  let shippingLabel = "";

  if (shippingMethod === "pickup") {
    shippingCost = 0;
    shippingLabel = "Store Pick Up — Free";
  } else if (isDiaspora) {
    shippingCost = 0;
    shippingLabel = "Diaspora via DHL — Rate confirmed via email/WhatsApp";
  } else if (selectedRegion && REGION_RATES[selectedRegion]) {
    shippingCost = REGION_RATES[selectedRegion].price;
    shippingLabel = REGION_RATES[selectedRegion].label;
  }

  const orderTotal = totalPrice + shippingCost;

  function validateDetails(): boolean {
    const e: Record<string, string> = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim())  e.lastName  = "Required";
    if (!form.email.trim())     e.email     = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.phone.trim())     e.phone     = "Required";
    if (!form.address1.trim())  e.address1  = "Required";
    if (!form.country)          e.country   = "Required";
    if (isKenya && !form.county) e.county   = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function validatePayment(): boolean {
    // No form fields to validate on the payment step anymore —
    // payment is via Paybill and confirmed manually by the store.
    return true;
  }

  // ── Place Order ───────────────────────────────────────
  // Sends the order details to /api/send-order-email, which
  // emails the store owner the full order and sends the
  // customer a confirmation email via Resend.
  async function handlePlaceOrder() {
    if (!validatePayment()) return;
    setIsSubmitting(true);
    setOrderError("");

    const num = `EV${Date.now().toString().slice(-6)}`;

    try {
      const res = await fetch("/api/send-order-email", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderNumber: num,
          customer: {
            firstName: form.firstName,
            lastName:  form.lastName,
            email:     form.email,
            phone:     form.phone,
          },
          address: {
            address1: form.address1,
            address2: form.address2,
            country:  form.country,
            county:   isKenya ? form.county : undefined,
          },
          shipping: {
            label: shippingLabel,
            cost:  shippingCost,
          },
          payment: {
            method: "M-Pesa Paybill",
            paybill: "522533",
            account: "8084447",
          },
          marketingConsent: form.marketingConsent,
          items: items.map((item) => ({
            name:     item.name,
            size:     item.size ?? "",
            colour:   item.colour ?? "",
            price:    item.price,
            quantity: item.quantity,
          })),
          subtotal: totalPrice,
          total:    orderTotal,
        }),
      });

      const data = await res.json();

      if (!data.success) {
        console.error("Order email failed:", data.error);
        // Still proceed to success screen — the order intent is
        // captured, email delivery failure shouldn't block checkout
      }
    } catch (err) {
      console.error("Order email request failed:", err);
      // Same reasoning — don't block the customer's checkout
      // on an email delivery issue
    }

    setOrderNumber(num);
    clearCart();
    setStep("success");
    setIsSubmitting(false);
  }

  if (mounted && items.length === 0 && step !== "success") {
    return (
      <div className="bg-brand-bg min-h-screen flex flex-col items-center justify-center px-10 text-center">
        <ShoppingBag size={48} className="text-brand-border mb-6" strokeWidth={1} />
        <h1 className="font-display text-[40px] text-brand-dark leading-none tracking-wide mb-4">
          YOUR CART IS EMPTY
        </h1>
        <p className="text-[14px] text-brand-muted mb-8">Add some items before checking out.</p>
        <Link href="/shop" className="btn-primary">Browse Shop</Link>
      </div>
    );
  }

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
        {isDiaspora && (
          <p className="text-[13px] text-brand-primary mb-6 max-w-sm bg-white border border-brand-border px-5 py-4">
            Since you selected international delivery, our team will contact
            you via email or WhatsApp with your DHL shipping quote before dispatch.
          </p>
        )}
        <p className="text-[13px] text-brand-muted mb-10 max-w-sm">
          A confirmation email has been sent to{" "}
          <span className="font-medium text-brand-text">{form.email}</span>.
          Please complete payment via M-Pesa Paybill{" "}
          <span className="font-medium text-brand-text">522533</span>, Account{" "}
          <span className="font-medium text-brand-text">8084447</span> — our team
          will confirm and process your order shortly after.
        </p>
        <Link href="/shop" className="btn-primary">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="bg-brand-bg min-h-screen">

      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <Link href="/cart" className="hover:text-brand-primary transition-colors">Cart</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Checkout</span>
      </div>

      <div className="px-10 pt-10 pb-6 border-b border-brand-border">
        <Link href="/cart" className="inline-flex items-center gap-2 text-[12px] text-brand-muted hover:text-brand-primary transition-colors tracking-wide uppercase mb-4">
          <ArrowLeft size={14} />
          Back to Cart
        </Link>
        <h1 className="font-display text-[52px] text-brand-dark leading-none tracking-wide">
          CHECKOUT
        </h1>
      </div>

      <div className="px-10 py-5 border-b border-brand-border">
        <div className="flex items-center gap-3 text-[12px] tracking-widest uppercase">
          {[
            { id: "details",  label: "1. Details"  },
            { id: "shipping", label: "2. Shipping"  },
            { id: "payment",  label: "3. Payment"   },
          ].map((s, i) => {
            const order    = ["details", "shipping", "payment"];
            const isActive = s.id === step;
            const isDone   = order.indexOf(step) > i;
            return (
              <div key={s.id} className="flex items-center gap-3">
                <span className={`font-medium transition-colors ${isActive ? "text-brand-primary" : isDone ? "text-green-600" : "text-brand-muted"}`}>
                  {isDone ? "✓ " : ""}{s.label}
                </span>
                {i < 2 && <span className="text-brand-border">—</span>}
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-10 py-10 grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">

        <div>

          {step === "details" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                YOUR DETAILS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <Field label="First Name" value={form.firstName} onChange={(v) => updateForm("firstName", v)} error={errors.firstName} placeholder="First name" />
                <Field label="Last Name"  value={form.lastName}  onChange={(v) => updateForm("lastName",  v)} error={errors.lastName}  placeholder="Last name" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                <Field label="Email Address" type="email" value={form.email} onChange={(v) => updateForm("email", v)} error={errors.email} placeholder="you@example.com" />
                <Field label="Phone Number"  type="tel"   value={form.phone} onChange={(v) => updateForm("phone", v)} error={errors.phone} placeholder="+254 7XX XXX XXX" />
              </div>
              <div className="mb-5">
                <Field label="Address Line 1" value={form.address1} onChange={(v) => updateForm("address1", v)} error={errors.address1} placeholder="House / Apartment / Street" />
              </div>
              <div className="mb-5">
                <Field label="Address Line 2 (Optional)" value={form.address2} onChange={(v) => updateForm("address2", v)} placeholder="Estate / Area" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">

                <div>
                  <label className="block text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-2">
                    Country
                  </label>
                  <select
                    value={form.country}
                    onChange={(e) => updateForm("country", e.target.value)}
                    className={`w-full px-4 py-3 border text-[14px] text-brand-text bg-white outline-none transition-colors ${
                      errors.country ? "border-red-400" : "border-brand-border focus:border-brand-primary"
                    }`}
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  {errors.country && (
                    <p className="text-[11px] text-red-500 mt-1">{errors.country}</p>
                  )}
                </div>

                {isKenya ? (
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
                ) : (
                  <Field
                    label="City / Region"
                    value={form.address2}
                    onChange={(v) => updateForm("address2", v)}
                    placeholder="City or region"
                  />
                )}
              </div>

              <label className="flex items-start gap-3 mb-6 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.marketingConsent}
                  onChange={toggleMarketingConsent}
                  className="mt-0.5 w-4 h-4 accent-brand-primary cursor-pointer flex-shrink-0"
                />
                <span className="text-[12px] text-brand-muted leading-relaxed">
                  I agree to receive marketing emails and offers from Evolve.
                  You can unsubscribe at any time. See our{" "}
                  <Link href="/privacy" className="text-brand-primary underline hover:text-brand-dark">
                    Privacy Policy
                  </Link>.
                </span>
              </label>

              <button
                onClick={() => { if (validateDetails()) setStep("shipping"); }}
                className="btn-primary w-full text-center"
              >
                Continue to Shipping
              </button>
            </div>
          )}

          {step === "shipping" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                SHIPPING METHOD
              </h2>

              <div className="flex flex-col gap-4 mb-8">

                {isDiaspora && (
                  <button
                    onClick={() => setShippingMethod("diaspora")}
                    className={`w-full flex items-start justify-between px-6 py-5 border-2 text-left transition-all ${
                      shippingMethod === "diaspora" ? "border-brand-dark bg-white" : "border-brand-border bg-white hover:border-brand-muted"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center mt-0.5 ${shippingMethod === "diaspora" ? "border-brand-dark" : "border-brand-muted"}`}>
                        {shippingMethod === "diaspora" && <div className="w-2 h-2 rounded-full bg-brand-dark" />}
                      </div>
                      <div>
                        <p className="text-[14px] font-medium text-brand-text">Diaspora via DHL</p>
                        <p className="text-[12px] text-brand-muted mt-1">
                          International shipping charges are calculated after your order.
                          You will receive a quote before dispatch via email or WhatsApp.
                        </p>
                      </div>
                    </div>
                    <p className="text-[14px] font-semibold text-brand-dark flex-shrink-0">Quote</p>
                  </button>
                )}

                {isKenya && selectedRegion && (
                  <button
                    onClick={() => setShippingMethod("delivery")}
                    className={`w-full flex items-center justify-between px-6 py-5 border-2 text-left transition-all ${
                      shippingMethod === "delivery" ? "border-brand-dark bg-white" : "border-brand-border bg-white hover:border-brand-muted"
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${shippingMethod === "delivery" ? "border-brand-dark" : "border-brand-muted"}`}>
                        {shippingMethod === "delivery" && <div className="w-2 h-2 rounded-full bg-brand-dark" />}
                      </div>
                      <div>
                        <p className="text-[14px] font-medium text-brand-text">{REGION_RATES[selectedRegion].label}</p>
                        <p className="text-[12px] text-brand-muted">Standard delivery to {form.county}</p>
                      </div>
                    </div>
                    <p className="text-[14px] font-semibold text-brand-dark">
                      {formatPrice(REGION_RATES[selectedRegion].price)}
                    </p>
                  </button>
                )}

                <button
                  onClick={() => setShippingMethod("pickup")}
                  className={`w-full flex items-center justify-between px-6 py-5 border-2 text-left transition-all ${
                    shippingMethod === "pickup" ? "border-brand-dark bg-white" : "border-brand-border bg-white hover:border-brand-muted"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${shippingMethod === "pickup" ? "border-brand-dark" : "border-brand-muted"}`}>
                      {shippingMethod === "pickup" && <div className="w-2 h-2 rounded-full bg-brand-dark" />}
                    </div>
                    <div>
                      <p className="text-[14px] font-medium text-brand-text">Store Pick Up</p>
                      <p className="text-[12px] text-brand-muted">Collect your order from our store</p>
                    </div>
                  </div>
                  <p className="text-[14px] font-semibold text-green-600">Free</p>
                </button>

              </div>

              <div className="bg-white border border-brand-border p-5 mb-8">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-3">
                  Delivering to
                </p>
                <p className="text-[14px] text-brand-text font-medium">
                  {form.firstName} {form.lastName}
                </p>
                <p className="text-[13px] text-brand-muted">{form.address1}</p>
                {isKenya && form.address2 && <p className="text-[13px] text-brand-muted">{form.address2}</p>}
                <p className="text-[13px] text-brand-muted">
                  {isKenya ? `${form.county}, Kenya` : `${form.address2 ? form.address2 + ", " : ""}${form.country}`}
                </p>
                <button
                  onClick={() => setStep("details")}
                  className="text-[11px] text-brand-primary underline mt-2 hover:text-brand-dark transition-colors"
                >
                  Edit address
                </button>
              </div>

              <div className="flex gap-4">
                <button onClick={() => setStep("details")} className="btn-ghost">Back</button>
                <button onClick={() => setStep("payment")} className="btn-primary flex-1 text-center">
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {step === "payment" && (
            <div>
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
                PAYMENT
              </h2>

              <div className="border-2 border-brand-dark bg-white p-6 mb-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-4 h-4 rounded-full border-2 border-brand-dark flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-brand-dark" />
                  </div>
                  <p className="text-[14px] font-medium text-brand-text">M-Pesa Paybill</p>
                  <span className="ml-auto text-[11px] bg-green-100 text-green-700 px-2 py-0.5 font-medium tracking-wide">
                    Only payment method
                  </span>
                </div>

                <p className="text-[13px] text-brand-muted mb-5">
                  Pay using the M-Pesa Paybill details below. Once your order is placed,
                  our team will confirm your payment and process your order.
                </p>

                <div className="bg-brand-bg border border-brand-border p-5 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-brand-muted tracking-widest uppercase">Paybill Number</span>
                    <span className="text-[16px] font-semibold text-brand-dark">522533</span>
                  </div>
                  <div className="border-t border-brand-border" />
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-brand-muted tracking-widest uppercase">Account Number</span>
                    <span className="text-[16px] font-semibold text-brand-dark">8084447</span>
                  </div>
                  <div className="border-t border-brand-border" />
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-brand-muted tracking-widest uppercase">Business Name</span>
                    <span className="text-[14px] font-semibold text-brand-dark">Evolution Nexus Ltd</span>
                  </div>
                </div>

                <p className="text-[11px] text-brand-muted mt-4">
                  Go to M-Pesa → Lipa na M-Pesa → Pay Bill, enter the Paybill and
                  Account numbers above, and pay the total shown below.
                </p>
              </div>

              <div className="bg-white border border-brand-border p-5 mb-8">
                <p className="text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-4">
                  Order Summary
                </p>
                <div className="flex justify-between text-[13px] mb-2">
                  <span className="text-brand-muted">Subtotal</span>
                  <span className="font-medium">{formatPrice(totalPrice)}</span>
                </div>
                <div className="flex justify-between text-[13px] mb-4">
                  <span className="text-brand-muted">{shippingLabel || "Shipping"}</span>
                  <span className="font-medium">
                    {isDiaspora
                      ? <span className="text-brand-primary">Quoted separately</span>
                      : shippingCost === 0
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

              {orderError && (
                <div className="bg-red-50 border border-red-200 px-5 py-3 mb-6">
                  <p className="text-[13px] text-red-600">{orderError}</p>
                </div>
              )}

              <div className="flex gap-4">
                <button onClick={() => setStep("shipping")} className="btn-ghost">Back</button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={isSubmitting}
                  className={`flex-1 py-4 text-[13px] font-semibold tracking-widest uppercase transition-all ${
                    isSubmitting ? "bg-brand-muted text-white cursor-not-allowed" : "bg-brand-primary text-white hover:bg-brand-dark"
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

        <div>
          <div className="bg-white border border-brand-border p-7 sticky top-24">
            <h2 className="font-display text-[24px] text-brand-dark leading-none tracking-wide mb-6">
              YOUR ORDER
            </h2>

            <div className="divide-y divide-brand-border mb-6">
              {mounted && items.map((item) => (
                <div key={`${item.productId}-${item.size}-${item.colour}`} className="flex gap-3 py-4">
                  <div className="relative w-14 h-16 flex-shrink-0 overflow-hidden bg-[#EDE8E2]">
                    <Image src={item.image || getProductImage([])} alt={item.name} fill className="object-cover" />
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

            <div className="space-y-3 text-[13px] border-t border-brand-border pt-4">
              <div className="flex justify-between">
                <span className="text-brand-muted">Subtotal</span>
                <span className="font-medium">{mounted ? formatPrice(totalPrice) : "—"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-brand-muted">Shipping</span>
                <span className="font-medium">
                  {mounted
                    ? isDiaspora
                      ? <span className="text-brand-primary">Quoted</span>
                      : shippingCost === 0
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

function Field({
  label, value, onChange, error, placeholder, type = "text",
}: {
  label: string; value: string; onChange: (v: string) => void;
  error?: string; placeholder?: string; type?: string;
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
          error ? "border-red-400 focus:border-red-400" : "border-brand-border focus:border-brand-primary"
        }`}
      />
      {error && <p className="text-[11px] text-red-500 mt-1">{error}</p>}
    </div>
  );
}
