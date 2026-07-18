"use client";

import { useState } from "react";
import Link from "next/link";
import { Ruler } from "lucide-react";

// ── Size charts ───────────────────────────────────────────
// Matches the sizes actually used across the Evolve catalogue:
// Tops/Outerwear/Bottoms: S–XXL
// Kids set: age ranges
// Measurements are standard reference figures for streetwear fit

const TOPS_CHART = [
  { size: "S",   uk: "S / 8-10",   us: "S / 4-6",   chest: "94-99",   length: "68" },
  { size: "M",   uk: "M / 10-12",  us: "M / 6-8",   chest: "100-105", length: "70" },
  { size: "L",   uk: "L / 12-14",  us: "L / 8-10",  chest: "106-111", length: "72" },
  { size: "XL",  uk: "XL / 14-16", us: "XL / 10-12",chest: "112-117", length: "74" },
  { size: "XXL", uk: "XXL / 16-18",us: "XXL / 12-14",chest: "118-123",length: "76" },
];

const BOTTOMS_CHART = [
  { size: "S",   uk: "S / 8-10",   us: "S / 4-6",    waist: "72-77",   inseam: "76" },
  { size: "M",   uk: "M / 10-12",  us: "M / 6-8",    waist: "78-83",   inseam: "77" },
  { size: "L",   uk: "L / 12-14",  us: "L / 8-10",   waist: "84-89",   inseam: "78" },
  { size: "XL",  uk: "XL / 14-16", us: "XL / 10-12", waist: "90-95",  inseam: "79" },
  { size: "XXL", uk: "XXL / 16-18",us: "XXL / 12-14",waist: "96-101", inseam: "80" },
];

const KIDS_CHART = [
  { age: "3-4Y",  height: "98-104",  chest: "53-55" },
  { age: "5-6Y",  height: "110-116", chest: "56-58" },
  { age: "7-8Y",  height: "122-128", chest: "59-61" },
  { age: "9-10Y", height: "134-140", chest: "62-64" },
];

type Tab = "tops" | "bottoms" | "kids";

export default function SizingPage() {
  const [activeTab, setActiveTab] = useState<Tab>("tops");

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Size Guide</span>
      </div>

      {/* Header */}
      <div className="px-10 pt-12 pb-8 border-b border-brand-border">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-3">
          Find Your Fit
        </p>
        <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
          SIZE GUIDE
        </h1>
        <p className="text-[14px] text-brand-muted mt-4 max-w-xl">
          All measurements are in centimetres. If you are between sizes,
          we recommend sizing up for a relaxed fit.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="px-10 pt-8 flex gap-2 flex-wrap">
        {[
          { id: "tops" as Tab,    label: "Tops & Outerwear" },
          { id: "bottoms" as Tab, label: "Bottoms"          },
          { id: "kids" as Tab,    label: "Kids"             },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`text-[12px] font-medium tracking-[0.08em] uppercase px-5 py-2.5 border transition-all ${
              activeTab === tab.id
                ? "bg-brand-dark text-white border-brand-dark"
                : "bg-transparent text-brand-muted border-brand-border hover:border-brand-primary hover:text-brand-primary"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Size Table */}
      <section className="px-10 py-10">
        <div className="bg-white border border-brand-border overflow-x-auto">

          {activeTab === "tops" && (
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-brand-border">
                  <Th>Size</Th>
                  <Th>UK</Th>
                  <Th>US</Th>
                  <Th>Chest (cm)</Th>
                  <Th>Length (cm)</Th>
                </tr>
              </thead>
              <tbody>
                {TOPS_CHART.map((row) => (
                  <tr key={row.size} className="border-b border-brand-border last:border-0">
                    <Td bold>{row.size}</Td>
                    <Td>{row.uk}</Td>
                    <Td>{row.us}</Td>
                    <Td>{row.chest}</Td>
                    <Td>{row.length}</Td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === "bottoms" && (
            <table className="w-full min-w-[600px]">
              <thead>
                <tr className="border-b border-brand-border">
                  <Th>Size</Th>
                  <Th>UK</Th>
                  <Th>US</Th>
                  <Th>Waist (cm)</Th>
                  <Th>Inseam (cm)</Th>
                </tr>
              </thead>
              <tbody>
                {BOTTOMS_CHART.map((row) => (
                  <tr key={row.size} className="border-b border-brand-border last:border-0">
                    <Td bold>{row.size}</Td>
                    <Td>{row.uk}</Td>
                    <Td>{row.us}</Td>
                    <Td>{row.waist}</Td>
                    <Td>{row.inseam}</Td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {activeTab === "kids" && (
            <table className="w-full min-w-[500px]">
              <thead>
                <tr className="border-b border-brand-border">
                  <Th>Age</Th>
                  <Th>Height (cm)</Th>
                  <Th>Chest (cm)</Th>
                </tr>
              </thead>
              <tbody>
                {KIDS_CHART.map((row) => (
                  <tr key={row.age} className="border-b border-brand-border last:border-0">
                    <Td bold>{row.age}</Td>
                    <Td>{row.height}</Td>
                    <Td>{row.chest}</Td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

        </div>

        {/* Accessories Note */}
        {activeTab !== "kids" && (
          <div className="mt-6 bg-white border border-brand-border p-5 flex items-start gap-4">
            <Ruler size={18} className="text-brand-primary mt-0.5 flex-shrink-0" strokeWidth={1.8} />
            <p className="text-[13px] text-brand-muted leading-relaxed">
              <span className="font-medium text-brand-text">Evolve Cap</span> is one size,
              adjustable with a strap-back closure, fitting most head sizes.
            </p>
          </div>
        )}
      </section>

      {/* How to Measure */}
      <section className="px-10 py-12 border-t border-brand-border bg-white">
        <h2 className="font-display text-[32px] text-brand-dark leading-none tracking-wide mb-8">
          HOW TO MEASURE
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
          {[
            { title: "Chest",  body: "Measure around the fullest part of your chest, keeping the tape measure horizontal." },
            { title: "Waist",  body: "Measure around your natural waistline, keeping the tape comfortably loose." },
            { title: "Inseam", body: "Measure from the crotch seam down to the bottom of the leg opening." },
          ].map((item) => (
            <div key={item.title} className="bg-brand-bg border border-brand-border p-6">
              <h3 className="text-[13px] font-semibold tracking-widest uppercase text-brand-text mb-3">
                {item.title}
              </h3>
              <p className="text-[13px] text-brand-muted leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Still unsure CTA */}
      <section className="px-10 py-12 border-t border-brand-border text-center">
        <p className="text-[14px] text-brand-muted mb-4">
          Still unsure which size to pick?
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="https://wa.me/2540141437239"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Ask Us on WhatsApp
          </a>
          <Link href="/shop" className="btn-ghost">Back to Shop</Link>
        </div>
      </section>

    </div>
  );
}

// ── Table cell helpers ────────────────────────────────────
function Th({ children }: { children: React.ReactNode }) {
  return (
    <th className="text-[11px] font-semibold tracking-widest uppercase text-brand-muted text-left px-6 py-4">
      {children}
    </th>
  );
}

function Td({ children, bold = false }: { children: React.ReactNode; bold?: boolean }) {
  return (
    <td className={`text-[13px] px-6 py-4 ${bold ? "font-semibold text-brand-text" : "text-brand-muted"}`}>
      {children}
    </td>
  );
}
