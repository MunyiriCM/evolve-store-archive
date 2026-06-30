import Link from "next/link";
import { Package, RefreshCw, AlertCircle, CheckCircle } from "lucide-react";

export default function ReturnsPage() {
  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Returns & Exchanges</span>
      </div>

      {/* Header */}
      <div className="px-10 pt-12 pb-8 border-b border-brand-border">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-3">
          Our Policy
        </p>
        <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
          RETURNS &<br />EXCHANGES
        </h1>
      </div>

      {/* Quick Summary Cards */}
      <section className="px-10 py-12 border-b border-brand-border">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-brand-border p-7 flex gap-4">
            <div className="text-brand-primary flex-shrink-0 mt-1">
              <RefreshCw size={22} strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-display text-[20px] text-brand-dark tracking-wide leading-none mb-2">
                24-HOUR WINDOW
              </h3>
              <p className="text-[13px] text-brand-muted leading-relaxed">
                Returns must be initiated within 24 hours of receiving your delivery.
              </p>
            </div>
          </div>

          <div className="bg-white border border-brand-border p-7 flex gap-4">
            <div className="text-brand-primary flex-shrink-0 mt-1">
              <Package size={22} strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-display text-[20px] text-brand-dark tracking-wide leading-none mb-2">
                UNUSED & TAGGED
              </h3>
              <p className="text-[13px] text-brand-muted leading-relaxed">
                Items must be unworn, unwashed and returned with all original tags attached.
              </p>
            </div>
          </div>

          <div className="bg-white border border-brand-border p-7 flex gap-4">
            <div className="text-brand-primary flex-shrink-0 mt-1">
              <CheckCircle size={22} strokeWidth={1.8} />
            </div>
            <div>
              <h3 className="font-display text-[20px] text-brand-dark tracking-wide leading-none mb-2">
                EXCHANGE OR REFUND
              </h3>
              <p className="text-[13px] text-brand-muted leading-relaxed">
                Choose between a size exchange or a full refund to your original payment method.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-16">

        {/* Left: Policy Details */}
        <div className="flex flex-col gap-10">

          {/* How to Return */}
          <div>
            <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-6">
              HOW TO RETURN
            </h2>
            <div className="flex flex-col gap-5">
              {[
                { step: "01", title: "Contact Us",       body: "Email us at returns@evolveke.com or WhatsApp us within 24 hours of receiving your order. Include your order number and reason for return." },
                { step: "02", title: "Pack Your Items",  body: "Place the items in their original packaging if possible. Make sure all tags are still attached and the items are unworn and unwashed." },
                { step: "03", title: "Drop Off",         body: "Our team will arrange a courier pickup or direct you to the nearest drop-off point. Return shipping costs are covered by the customer unless the item is defective." },
                { step: "04", title: "Refund Processed", body: "Once we receive and inspect the items, your refund or exchange will be processed within 3-5 business days." },
              ].map((item) => (
                <div key={item.step} className="flex gap-6 bg-white border border-brand-border p-6">
                  <span className="font-display text-[36px] text-brand-primary leading-none flex-shrink-0">
                    {item.step}
                  </span>
                  <div>
                    <h3 className="text-[13px] font-semibold tracking-widest uppercase text-brand-text mb-2">
                      {item.title}
                    </h3>
                    <p className="text-[13px] text-brand-muted leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* What We Accept */}
          <div>
            <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-6">
              WHAT WE ACCEPT
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <p className="text-[12px] font-semibold tracking-widest uppercase text-green-600 mb-3 flex items-center gap-2">
                  <CheckCircle size={14} /> Eligible for Return
                </p>
                <ul className="flex flex-col gap-2">
                  {[
                    "Items returned within 24 hours",
                    "Unworn and unwashed items",
                    "Items with original tags",
                    "Items in original packaging",
                    "Wrong size received",
                    "Defective or damaged items",
                  ].map((item) => (
                    <li key={item} className="text-[13px] text-brand-muted flex items-start gap-2">
                      <span className="text-green-500 mt-0.5">✓</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[12px] font-semibold tracking-widest uppercase text-red-500 mb-3 flex items-center gap-2">
                  <AlertCircle size={14} /> Not Eligible
                </p>
                <ul className="flex flex-col gap-2">
                  {[
                    "Items returned after 24 hours",
                    "Worn or washed items",
                    "Items without tags",
                    "Sale or discounted items",
                    "Digital products",
                    "Customised or personalised items",
                  ].map((item) => (
                    <li key={item} className="text-[13px] text-brand-muted flex items-start gap-2">
                      <span className="text-red-400 mt-0.5">✕</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </div>

        {/* Right: Contact + FAQ */}
        <div className="flex flex-col gap-6">

          {/* Start a Return */}
          <div className="bg-brand-dark p-7">
            <h3 className="font-display text-[24px] text-white leading-none tracking-wide mb-3">
              START A RETURN
            </h3>
            <p className="text-[13px] text-white/60 leading-relaxed mb-6">
              Have your order number ready and contact us within 24 hours of delivery.
            </p>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:returns@evolveke.com"
                className="w-full flex items-center justify-center gap-2 bg-brand-primary text-white py-3 text-[12px] font-semibold tracking-widest uppercase hover:bg-brand-accent transition-colors"
              >
                Email Us
              </a>
              <a
                href="https://wa.me/254700000000"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-white/10 text-white py-3 text-[12px] font-semibold tracking-widest uppercase hover:bg-white/20 transition-colors"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          {/* FAQ */}
          <div className="bg-white border border-brand-border p-7">
            <h3 className="font-display text-[24px] text-brand-dark leading-none tracking-wide mb-6">
              QUICK ANSWERS
            </h3>
            <div className="flex flex-col gap-5">
              {[
                {
                  q: "How long do refunds take?",
                  a: "3–5 business days after we receive and inspect your item.",
                },
                {
                  q: "Who pays for return shipping?",
                  a: "The customer covers return shipping unless the item is defective or we sent the wrong item.",
                },
                {
                  q: "Can I exchange for a different style?",
                  a: "We only exchange for the same style in a different size or colour. For a different style, please return and place a new order.",
                },
                {
                  q: "What if my item is defective?",
                  a: "Contact us immediately with photos of the defect. We will arrange a free return and replacement or full refund.",
                },
              ].map((faq) => (
                <div key={faq.q} className="border-b border-brand-border pb-5 last:border-0 last:pb-0">
                  <p className="text-[13px] font-semibold text-brand-text mb-2">{faq.q}</p>
                  <p className="text-[13px] text-brand-muted leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="px-10 py-12 border-t border-brand-border bg-white text-center">
        <p className="text-[14px] text-brand-muted mb-4">
          Still have questions about your return?
        </p>
        <Link href="/contact" className="btn-primary">Contact Us</Link>
      </section>

    </div>
  );
}
