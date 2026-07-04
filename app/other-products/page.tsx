import Link from "next/link";
import Image from "next/image";
import { formatPrice } from "@/lib/utils";

// ── Books Data ────────────────────────────────────────────
const BOOKS = [
  {
    id:          1,
    title:       "EVOLVE: Philosophy of Becoming",
    author:      "Kelvin Ageng'o",
    price:       1500,
    description: "Life on earth is a relentless pursuit of desires to experience certain emotions and to achieve certain goals. This pursuit is, from time to time, limited by who we are now. Most of the experiences and achievements we long for require us to become a different version of ourselves — an elevated version of who we are. This book is about the journey of becoming the self that is capable of any desired achievement. This is a compass. Not a map. A compass anchored on lived life lessons and a becoming that has been attained. This is a journey to becoming a sovereign version of yourself.",
    cover:       "/images/evolve-book.jpg",
    fallback:    "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=600&auto=format&fit=crop",
    isbn:        "978-9914-35-854-4",
    pages:       "",
    format:      "Paperback",
    tag:         "Bestseller",
  },
  {
    id:          2,
    title:       "SELF SEARCH: The Path to Personal Triumph",
    author:      "Kelvin Ageng'o",
    price:       1300,
    description: "There are fundamental lessons in life no one will teach you. Those who go on to succeed have dug into life's crevices and excavated the core principles upon which life's anchors are established. In Self Search, those foundational principles have been exposed and presented with the aim to make us unleash the master that resides within each of us. Winning out there starts with Winning From Within ourselves.",
    cover:       "/images/selfsearch-book.jpg",
    fallback:    "https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=600&auto=format&fit=crop",
    isbn:        "978-9914-700-98-5",
    pages:       "",
    format:      "Paperback",
    tag:         "New",
  },
];

export default function OtherProductsPage() {
  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Other Products</span>
      </div>

      {/* Header */}
      <div className="px-10 pt-12 pb-8 border-b border-brand-border">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-3">
          Evolution Nexus
        </p>
        <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
          OTHER PRODUCTS
        </h1>
        <p className="text-[14px] text-brand-muted mt-4 max-w-xl">
          Books by Kelvin Ageng&apos;o — founder of Evolution Nexus.
          Each book is a compass for those committed to becoming the
          best version of themselves.
        </p>
      </div>

      {/* Books Section */}
      <section className="px-10 py-12">
        <p className="section-label">Books</p>

        <div className="flex flex-col gap-16">
          {BOOKS.map((book, index) => (
            <div
              key={book.id}
              className={`grid grid-cols-1 md:grid-cols-2 gap-12 items-start ${
                index % 2 === 1 ? "md:grid-flow-dense" : ""
              }`}
            >
              {/* Book Cover */}
              <div className={`relative ${index % 2 === 1 ? "md:col-start-2" : ""}`}>
                <div className="relative overflow-hidden bg-[#EDE8E2] shadow-xl max-w-sm mx-auto"
                     style={{ aspectRatio: "3/4" }}>
                  <Image
                    src={book.cover}
                    alt={book.title}
                    fill
                    className="object-cover"
                    priority={index === 0}
                    />
                  {/* Tag */}
                  <span className={`product-tag ${book.tag === "Bestseller" ? "bg-brand-dark" : "bg-brand-primary"}`}>
                    {book.tag}
                  </span>
                </div>
              </div>

              {/* Book Details */}
              <div className={`flex flex-col justify-center ${index % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""}`}>
                <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-3">
                  Book {index + 1} of 2
                </p>
                <h2 className="font-display text-[40px] text-brand-dark leading-none tracking-wide mb-2">
                  {book.title.toUpperCase()}
                </h2>
                <p className="text-[13px] text-brand-muted tracking-widest uppercase mb-4">
                  By {book.author}
                </p>
                <p className="text-[24px] font-semibold text-brand-dark mb-6">
                  {formatPrice(book.price)}
                </p>

                <div className="border-t border-brand-border mb-6" />

                <p className="text-[14px] text-brand-muted leading-relaxed mb-8">
                  {book.description}
                </p>

                {/* Book Details */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white border border-brand-border p-4">
                    <p className="text-[10px] font-semibold tracking-widest uppercase text-brand-muted mb-1">
                      Format
                    </p>
                    <p className="text-[13px] text-brand-text font-medium">{book.format}</p>
                  </div>
                  <div className="bg-white border border-brand-border p-4">
                    <p className="text-[10px] font-semibold tracking-widest uppercase text-brand-muted mb-1">
                      ISBN
                    </p>
                    <p className="text-[13px] text-brand-text font-medium">{book.isbn}</p>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-3 flex-wrap">
                  <a
                    href={`https://wa.me/254141437239?text=Hi, I would like to order: ${encodeURIComponent(book.title)} (${formatPrice(book.price)})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                  >
                    Order via WhatsApp
                  </a>
                  <a
                    href={`mailto:Evolutionnexus26@gmail.com?subject=Book Order: ${encodeURIComponent(book.title)}&body=Hi, I would like to order: ${encodeURIComponent(book.title)} priced at ${formatPrice(book.price)}.`}
                    className="btn-ghost"
                  >
                    Order via Email
                  </a>
                </div>

                <p className="text-[11px] text-brand-muted mt-4">
                  📦 Delivery within Kenya — contact us for shipping details and payment options.
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Author Section */}
      <section className="bg-brand-dark px-10 py-16 border-t border-brand-border">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-accent mb-4">
            About the Author
          </p>
          <h2 className="font-display text-[40px] text-white leading-none tracking-wide mb-6">
            KELVIN AGENG&apos;O
          </h2>
          <p className="text-[15px] text-white/65 leading-relaxed mb-8">
            Kelvin Ageng&apos;o is a Kenyan Engineer, Entrepreneur, Speaker,
            Teacher, and ardent Student of Life. He has dedicated his life
            to the pursuit of understanding life, its revelations, laws,
            and patterns. Failure and success have shaped him. Research
            enlightens him. Sharing fulfils him.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="https://www.instagram.com/evolutionnexuske/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-semibold tracking-widest uppercase text-brand-accent hover:text-white transition-colors"
            >
              Instagram →
            </a>
            <a
              href="https://www.tiktok.com/@evolutionnexus"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-semibold tracking-widest uppercase text-brand-accent hover:text-white transition-colors"
            >
              TikTok →
            </a>
            <a
              href="https://www.youtube.com/@Evolutionnexuske"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-semibold tracking-widest uppercase text-brand-accent hover:text-white transition-colors"
            >
              YouTube →
            </a>
            <a
              href="https://www.facebook.com/share/1DNTetKWnp/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[12px] font-semibold tracking-widest uppercase text-brand-accent hover:text-white transition-colors"
            >
              Facebook →
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-10 py-12 border-t border-brand-border bg-white text-center">
        <h2 className="font-display text-[36px] text-brand-dark leading-none tracking-wide mb-3">
          WANT TO ORDER?
        </h2>
        <p className="text-[14px] text-brand-muted mb-6">
          Contact us directly via WhatsApp or email to place your order.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="https://wa.me/254141437239"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            WhatsApp Us
          </a>
          <Link href="/contact" className="btn-ghost">
            Contact Page
          </Link>
        </div>
      </section>

    </div>
  );
}
