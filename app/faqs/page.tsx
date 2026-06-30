"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

// ── FAQ Data ──────────────────────────────────────────────
const FAQ_SECTIONS = [
  {
    category: "Orders",
    faqs: [
      {
        q: "How do I place an order?",
        a: "Browse our collection, select your size and colour, and click Add to Cart. When you are ready, go to your cart and click Proceed to Checkout. Fill in your delivery details and complete payment via M-Pesa or card.",
      },
      {
        q: "Can I change or cancel my order?",
        a: "Orders can be changed or cancelled within 1 hour of placing them. Contact us immediately at hello@evolveke.com or WhatsApp us. Once an order has been packed for dispatch we are unable to make changes.",
      },
      {
        q: "How do I track my order?",
        a: "Once your order is dispatched you will receive a tracking number via email and SMS. You can also view your order status in your account under My Orders.",
      },
      {
        q: "What is your order number format?",
        a: "All Evolve orders start with EV followed by the order number, for example EV001234. You will see this in your confirmation email.",
      },
    ],
  },
  {
    category: "Payments",
    faqs: [
      {
        q: "What payment methods do you accept?",
        a: "We accept M-Pesa, Airtel Money, Visa, Mastercard and PayPal — all processed securely via Pesapal. We do not store your card details.",
      },
      {
        q: "How does M-Pesa payment work?",
        a: "At checkout, enter your M-Pesa phone number. After placing your order you will receive an STK push prompt on your phone. Enter your M-Pesa PIN to complete the payment. The prompt expires in 60 seconds.",
      },
      {
        q: "Is it safe to pay on your website?",
        a: "Yes. Our website uses SSL encryption and all payments are processed through Pesapal, a PCI-DSS certified payment gateway. We never see or store your card or M-Pesa PIN.",
      },
      {
        q: "Do you offer instalment payments?",
        a: "We do not currently offer instalment payments. All orders must be paid in full at checkout.",
      },
    ],
  },
  {
    category: "Delivery",
    faqs: [
      {
        q: "How much does delivery cost?",
        a: "Standard delivery within Kenya is KES 500. Delivery is free on all orders over KES 10,000. Express next-day delivery is KES 1,200.",
      },
      {
        q: "How long does delivery take?",
        a: "Standard delivery takes 2–5 business days within Kenya. Express delivery arrives the next business day if ordered before 12 noon. Regional East Africa deliveries take 5–10 business days.",
      },
      {
        q: "Do you deliver outside Kenya?",
        a: "Yes, we deliver to Uganda, Tanzania, Rwanda and South Sudan. International shipping rates and timelines vary by destination. Contact us for a shipping quote.",
      },
      {
        q: "What happens if I am not home when delivery arrives?",
        a: "Our courier will attempt delivery twice. If unsuccessful, your order will be held at the nearest pickup point for 48 hours before being returned to us. You will be notified by SMS.",
      },
    ],
  },
  {
    category: "Products",
    faqs: [
      {
        q: "How do I find the right size?",
        a: "Check our Size Guide at evolveke.com/sizing for detailed measurements. Our clothing generally runs true to size. If you are between sizes we recommend sizing up for a relaxed fit.",
      },
      {
        q: "Are your products authentic?",
        a: "Yes. Every Evolve product is designed and quality-checked by our team. We manufacture in small batches to maintain quality control. All items ship with official Evolve tags.",
      },
      {
        q: "How should I care for my Evolve items?",
        a: "Care instructions are printed on the inside label of every garment. As a general guide — wash inside out on a cold cycle, avoid tumble drying, and iron on low heat. Do not bleach.",
      },
      {
        q: "Will sold-out items be restocked?",
        a: "Popular items are restocked regularly. Sign up for our newsletter to be notified when items are back in stock. You can also contact us to be added to a waitlist for specific items.",
      },
    ],
  },
  {
    category: "Returns",
    faqs: [
      {
        q: "What is your returns policy?",
        a: "We accept returns within 24 hours of receiving your order. Items must be unworn, unwashed and have all original tags attached. See our full Returns Policy for details.",
      },
      {
        q: "How do I start a return?",
        a: "Email returns@evolveke.com or WhatsApp us within 24 hours of delivery. Include your order number and reason for return. Our team will guide you through the process.",
      },
      {
        q: "When will I receive my refund?",
        a: "Refunds are processed within 3–5 business days of us receiving and inspecting your returned item. The refund will be sent to your original payment method.",
      },
    ],
  },
  {
    category: "Account",
    faqs: [
      {
        q: "Do I need an account to shop?",
        a: "No. You can check out as a guest without creating an account. However, creating an account lets you track orders, save your wishlist, and check out faster in the future.",
      },
      {
        q: "How do I reset my password?",
        a: "Click Sign In on the website, then Forgot Password. Enter your email address and we will send you a reset link. Check your spam folder if you do not receive it within 5 minutes.",
      },
      {
        q: "How do I update my email or address?",
        a: "Log into your account and go to My Profile to update your personal details, or My Addresses to add and edit delivery addresses.",
      },
    ],
  },
];

// ── FAQ Item Component ────────────────────────────────────
function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-brand-border last:border-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="w-full flex items-center justify-between py-5 text-left gap-4"
      >
        <span className="text-[14px] font-medium text-brand-text">{q}</span>
        <ChevronDown
          size={16}
          className={`text-brand-muted flex-shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${open ? "max-h-96 pb-5" : "max-h-0"}`}>
        <p className="text-[14px] text-brand-muted leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

export default function FAQsPage() {
  const [activeCategory, setActiveCategory] = useState("Orders");

  const current = FAQ_SECTIONS.find((s) => s.category === activeCategory)!;

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">FAQs</span>
      </div>

      {/* Header */}
      <div className="px-10 pt-12 pb-8 border-b border-brand-border">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-3">
          Help Centre
        </p>
        <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
          FREQUENTLY ASKED<br />QUESTIONS
        </h1>
        <p className="text-[14px] text-brand-muted mt-4 max-w-xl">
          Can&apos;t find what you are looking for?{" "}
          <Link href="/contact" className="text-brand-primary hover:underline">
            Contact our team
          </Link>{" "}
          and we will get back to you within 24 hours.
        </p>
      </div>

      {/* Main Layout */}
      <div className="px-10 py-12 grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-12">

        {/* Category Sidebar */}
        <aside>
          <div className="sticky top-24 flex flex-col gap-1">
            {FAQ_SECTIONS.map((section) => (
              <button
                key={section.category}
                onClick={() => setActiveCategory(section.category)}
                className={`flex items-center justify-between px-4 py-3 text-[13px] font-medium text-left transition-all border-l-2 ${
                  activeCategory === section.category
                    ? "border-brand-primary text-brand-primary bg-white"
                    : "border-transparent text-brand-muted hover:text-brand-text hover:border-brand-muted"
                }`}
              >
                {section.category}
                <span className="text-[11px] text-brand-muted">
                  {section.faqs.length}
                </span>
              </button>
            ))}
          </div>
        </aside>

        {/* FAQ Content */}
        <main>
          <h2 className="font-display text-[36px] text-brand-dark leading-none tracking-wide mb-8">
            {current.category.toUpperCase()}
          </h2>

          <div className="bg-white border border-brand-border px-8">
            {current.faqs.map((faq) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>

          {/* Still need help */}
          <div className="mt-8 bg-brand-dark p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-[24px] text-white leading-none tracking-wide mb-2">
                STILL NEED HELP?
              </h3>
              <p className="text-[13px] text-white/60">
                Our team is available Mon–Sat, 8AM–6PM EAT.
              </p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary whitespace-nowrap"
              >
                WhatsApp Us
              </a>
              <Link href="/contact" className="btn-ghost text-white border-white hover:text-brand-accent hover:border-brand-accent whitespace-nowrap">
                Email Us
              </Link>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
