import Link from "next/link";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">About</span>
      </div>

      {/* Hero */}
      <section className="grid grid-cols-1 md:grid-cols-2 min-h-[60vh]">
        <div className="flex flex-col justify-center px-10 py-20">
          <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-5">
            Our Story
          </p>
          <h1 className="font-display text-[64px] text-brand-dark leading-none tracking-wide mb-6">
            BUILT FOR<br />
            <span style={{ WebkitTextStroke: "2px #C46230", color: "transparent" }}>
              MOVERS
            </span>
          </h1>
            <p className="text-[15px] font-light leading-relaxed text-brand-muted max-w-[420px]">
              The lifestyle and merchandise brand of Evolution Nexus — created
              to inspire intentional growth and purposeful living.
              <br /><br />
              <span className="font-medium text-brand-primary">Become. Everyday.</span>
            </p>
        </div>
        <div className="relative min-h-[400px]">
          <Image
            src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=900&auto=format&fit=crop"
            alt="Evolve — our story"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-transparent to-transparent hidden md:block" />
        </div>
      </section>

      {/* Mission */}
      <section className="px-10 py-20 border-t border-brand-border bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <p className="section-label">Our Mission</p>
          <h2 className="font-display text-[48px] text-brand-dark leading-none tracking-wide mb-6">
            MORE THAN CLOTHING
          </h2>
          <p className="text-[16px] font-light leading-relaxed text-brand-muted">
            EVOLVE is the lifestyle and merchandise brand of Evolution Nexus,
            created to inspire intentional growth and purposeful living.
            Every product is a reminder that becoming is a daily choice.
            We don't just make merchandise — we create symbols of
            transformation for people committed to becoming the best version
            of themselves.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-brand-dark px-10 py-20 border-t border-brand-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 max-w-4xl mx-auto text-center">
          {[
            { number: "2023",  label: "Founded"       },
            { number: "12K+",  label: "Customers"     },
            { number: "5",     label: "EA Countries"  },
            { number: "30+",   label: "Styles"        },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-[52px] text-brand-accent leading-none mb-2">
                {stat.number}
              </p>
              <p className="text-[11px] text-white/50 tracking-widest uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="px-10 py-20 border-t border-brand-border">
        <p className="section-label text-center">What We Stand For</p>
        <h2 className="font-display text-[48px] text-brand-dark leading-none tracking-wide mb-12 text-center">
          OUR VALUES
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              title: "QUALITY",
              body:  "Every piece is made to last. We source premium materials and work with skilled craftspeople to ensure every stitch is intentional.",
            },
            {
              title: "COMMUNITY",
              body:  "We are rooted in East Africa. From Nairobi to Kampala, Dar es Salaam to Kigali — Evolve is for the people who are building this continent.",
            },
            {
              title: "INTENT",
              body:  "We do not follow trends. We set them. Every collection is designed with purpose — for people who move through the world with direction.",
            },
          ].map((value) => (
            <div key={value.title} className="bg-white border border-brand-border p-8">
              <h3 className="font-display text-[28px] text-brand-dark leading-none tracking-wide mb-4">
                {value.title}
              </h3>
              <p className="text-[14px] text-brand-muted leading-relaxed">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-10 py-20 border-t border-brand-border text-center bg-white">
        <h2 className="font-display text-[48px] text-brand-dark leading-none tracking-wide mb-4">
          READY TO EVOLVE?
        </h2>
        <p className="text-[14px] text-brand-muted mb-8">
          Explore the collection and find your next statement piece.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/shop" className="btn-primary">Shop Now</Link>
          <Link href="/contact" className="btn-ghost">Get in Touch</Link>
        </div>
      </section>

    </div>
  );
}
