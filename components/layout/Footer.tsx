import Link from "next/link";

const SHOP_LINKS = [
  { label: "Men", href: "/shop?category=men" },
  { label: "Women", href: "/shop?category=women" },
  { label: "Kids", href: "/shop?category=kids" },
  { label: "Sportswear", href: "/shop?category=sportswear" },
  { label: "Accessories", href: "/shop?category=accessories" },
  { label: "Sale", href: "/shop?tag=sale" },
];

const HELP_LINKS = [
  { label: "Order Tracking", href: "/account/orders" },
  { label: "Returns", href: "/returns" },
  { label: "Sizing Guide", href: "/sizing" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact Us", href: "/contact" },
];

const COMPANY_LINKS = [
  { label: "About Evolve", href: "/about" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Other Products", href: "/other-products" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
];

const PAYMENT_METHODS = ["M-Pesa", "Airtel", "Visa", "Mastercard", "PayPal"];

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h4 className="text-[11px] font-semibold tracking-[0.15em] uppercase text-white mb-5">
        {title}
      </h4>
      <ul className="space-y-2.5 list-none">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-[13px] text-white/50 hover:text-brand-primary transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-brand-text text-white/60 pt-16 pb-8 px-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 mb-12">
        <div>
          <Link
            href="/"
            className="font-display text-[32px] text-white tracking-[0.08em] mb-4 block hover:text-brand-primary transition-colors"
          >
            EV<span className="text-brand-primary">O</span>LVE
          </Link>
          <p className="text-[13px] leading-relaxed max-w-[240px]">
            Premium streetwear for East Africa&apos;s next generation. Move
            with intention, dress with purpose.
          </p>
          <div className="flex gap-4 mt-6">
            <a
              href="https://www.instagram.com/evolutionnexuske/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-brand-primary transition-colors text-[12px] tracking-widest uppercase"
            >
              IG
            </a>
            <a
              href="https://www.tiktok.com/@evolutionnexus"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-brand-primary transition-colors text-[12px] tracking-widest uppercase"
            >
              TK
            </a>
            <a
              href="https://wa.me/254141437239"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-brand-primary transition-colors text-[12px] tracking-widest uppercase"
            >
              WA
            </a>

           <a
              href="https://www.youtube.com/@Evolutionnexuske"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-brand-primary transition-colors text-[12px] tracking-widest uppercase"
            >
              YT
            </a>
            <a
              href="https://www.facebook.com/share/1DNTetKWnp/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-brand-primary transition-colors text-[12px] tracking-widest uppercase"
            >
              FB
            </a>
          </div>
        </div>
        <FooterCol title="Shop" links={SHOP_LINKS} />
        <FooterCol title="Help" links={HELP_LINKS} />
        <FooterCol title="Company" links={COMPANY_LINKS} />
      </div>
      <div className="border-t border-white/10 pt-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px]">
          <span>
            © {new Date().getFullYear()} Evolution Nexus Ltd. All rights
            reserved.
          </span>
          <div className="flex gap-2 flex-wrap">
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="bg-white/10 text-white/60 px-2.5 py-1 text-[11px] font-medium rounded-sm tracking-wide"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
