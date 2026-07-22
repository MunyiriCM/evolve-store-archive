"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({
    name:    "",
    email:   "",
    subject: "",
    message: "",
  });
  const [errors,    setErrors]    = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading,   setLoading]   = useState(false);

  function updateForm(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  }

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim())    e.name    = "Required";
    if (!form.email.trim())   e.email   = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Invalid email";
    if (!form.subject.trim()) e.subject = "Required";
    if (!form.message.trim()) e.message = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1500));
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Contact</span>
      </div>

      {/* Header */}
      <div className="px-10 pt-12 pb-8 border-b border-brand-border">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-3">
          Get in Touch
        </p>
        <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
          CONTACT US
        </h1>
      </div>

      {/* Main Layout */}
      <div className="px-10 py-12 grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16">

        {/* Left: Contact Form */}
        <div>
          {submitted ? (
            <div className="flex flex-col items-start py-10">
              <CheckCircle size={52} className="text-green-600 mb-6" strokeWidth={1.5} />
              <h2 className="font-display text-[40px] text-brand-dark leading-none tracking-wide mb-3">
                MESSAGE SENT!
              </h2>
              <p className="text-[15px] text-brand-muted mb-8 max-w-md">
                Thank you for reaching out. Our team will get back to you
                within 24 hours on business days.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ name: "", email: "", subject: "", message: "" });
                  }}
                  className="btn-ghost"
                >
                  Send Another Message
                </button>
                <Link href="/shop" className="btn-primary">Back to Shop</Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-2">
                SEND A MESSAGE
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <Field
                  label="Your Name"
                  value={form.name}
                  onChange={(v) => updateForm("name", v)}
                  error={errors.name}
                  placeholder="Your full name"
                />
                <Field
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={(v) => updateForm("email", v)}
                  error={errors.email}
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-2">
                  Subject
                </label>
                <select
                  value={form.subject}
                  onChange={(e) => updateForm("subject", e.target.value)}
                  className={`w-full px-4 py-3 border text-[14px] text-brand-text bg-white outline-none transition-colors ${
                    errors.subject ? "border-red-400" : "border-brand-border focus:border-brand-primary"
                  }`}
                >
                  <option value="">Select a topic</option>
                  <option value="order">Order Enquiry</option>
                  <option value="returns">Returns & Exchanges</option>
                  <option value="wholesale">Wholesale / Bulk Orders</option>
                  <option value="books">Book Orders</option>
                  <option value="product">Product Question</option>
                  <option value="other">Other</option>
                </select>
                {errors.subject && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.subject}</p>
                )}
              </div>

              <div>
                <label className="block text-[11px] font-semibold tracking-widest uppercase text-brand-text mb-2">
                  Message
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => updateForm("message", e.target.value)}
                  placeholder="Tell us how we can help..."
                  rows={6}
                  className={`w-full px-4 py-3 border text-[14px] text-brand-text bg-white outline-none transition-colors resize-none ${
                    errors.message ? "border-red-400" : "border-brand-border focus:border-brand-primary"
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-red-500 mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`btn-primary self-start transition-all ${loading ? "opacity-60 cursor-not-allowed" : ""}`}
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          )}
        </div>

        {/* Right: Contact Info */}
        <div className="flex flex-col gap-6">

          <div className="bg-white border border-brand-border p-7">
            <h3 className="font-display text-[24px] text-brand-dark leading-none tracking-wide mb-6">
              GET IN TOUCH
            </h3>
            <div className="flex flex-col gap-5">
              <ContactItem
                icon={<Mail size={16} />}
                label="Email"
                value="Evolutionnexus26@gmail.com"
                href="mailto:Evolutionnexus26@gmail.com"
              />
              <ContactItem
                icon={<Phone size={16} />}
                label="Phone / WhatsApp"
                value="0141 437239"
                href="https://wa.me/254141437239"
              />
              <ContactItem
                icon={<MapPin size={16} />}
                label="Location"
                value="Nairobi, Kenya"
              />
              <ContactItem
                icon={<Clock size={16} />}
                label="Business Hours"
                value="Mon – Sat, 8:00 AM – 6:00 PM EAT"
              />
            </div>
          </div>

          {/* Social Links */}
          <div className="bg-white border border-brand-border p-7">
            <h3 className="font-display text-[24px] text-brand-dark leading-none tracking-wide mb-6">
              FOLLOW US
            </h3>
            <div className="flex flex-col gap-1">
              {[
                { label: "Instagram", href: "https://www.instagram.com/evolutionnexuske?igsh=MTR0d3JzOGllN3Zycw%3D%3D", handle: "@Evolution Nexus" },
                { label: "TikTok",    href: "https://www.tiktok.com/@evolutionnexus",   handle: "@Evolution Nexus" },
                { label: "Facebook",  href: "https://www.facebook.com/people/Evolution-Nexus/61589068140522/?mibextid=wwXIfr&rdid=eHrrnRRLqVGiiRZ0&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DNTetKWnp%2F%3Fmibextid%3DwwXIfr",  handle: "Evolution Nexus"  },
                { label: "YouTube",   href: "https://www.youtube.com/@evolutionnexuske",  handle: "Evolution Nexus"  },
                { label: "WhatsApp",  href: "https://wa.me/254141437239",          handle: "Chat with us"     },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between py-3 border-b border-brand-border last:border-0 hover:text-brand-primary transition-colors group"
                >
                  <span className="text-[13px] font-medium text-brand-text group-hover:text-brand-primary">
                    {social.label}
                  </span>
                  <span className="text-[12px] text-brand-muted group-hover:text-brand-primary">
                    {social.handle} →
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Wholesale Note */}
          <div className="bg-brand-dark p-7">
            <h3 className="font-display text-[22px] text-white leading-none tracking-wide mb-3">
              WHOLESALE ENQUIRIES
            </h3>
            <p className="text-[13px] text-white/60 leading-relaxed mb-4">
              Interested in stocking Evolve in your store or ordering in
              bulk for your school, company or sports team? We&apos;d love
              to hear from you.
            </p>
            <a
              href="mailto:Evolutionnexus26@gmail.com"
              className="text-[12px] font-semibold tracking-widest uppercase text-brand-accent hover:text-white transition-colors"
            >
              Evolutionnexus26@gmail.com →
            </a>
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

function ContactItem({
  icon, label, value, href,
}: {
  icon: React.ReactNode; label: string; value: string; href?: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <div className="text-brand-primary mt-0.5 flex-shrink-0">{icon}</div>
      <div>
        <p className="text-[11px] font-semibold tracking-widest uppercase text-brand-muted mb-0.5">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] text-brand-text hover:text-brand-primary transition-colors"
          >
            {value}
          </a>
        ) : (
          <p className="text-[14px] text-brand-text">{value}</p>
        )}
      </div>
    </div>
  );
}
