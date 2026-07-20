import Link from "next/link";
import Image from "next/image";

const SHOP_LINKS = [
  { label: "Men",         href: "/shop?category=men"         },
  { label: "Women",       href: "/shop?category=women"       },
  { label: "Kids",        href: "/shop?category=kids"        },
  { label: "Sportswear",  href: "/shop?category=sportswear"  },
  { label: "Accessories", href: "/shop?category=accessories" },
  { label: "Sale",        href: "/shop?tag=sale"             },
];

const HELP_LINKS = [
  { label: "Order Tracking", href: "/account/orders" },
  { label: "Returns",        href: "/returns"        },
  { label: "Sizing Guide",   href: "/sizing"         },
  { label: "FAQs",           href: "/faqs"           },
  { label: "Contact Us",     href: "/contact"        },
];

const COMPANY_LINKS = [
  { label: "About Evolve",     href: "/about"           },
  { label: "Other Products",   href: "/other-products"  },
  { label: "Privacy Policy",   href: "/privacy"         },
  { label: "Terms & Conditions", href: "/terms"         },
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
          <Link href="/" className="inline-block mb-4 hover:opacity-80 transition-opacity">
            <Image
              src="/logo/evolve-logo-full.png"
              alt="Evolve"
              width={200}
              height={94}
              className="w-40 h-auto object-contain"
            />
          </Link>

          <p className="text-[13px] leading-relaxed max-w-[240px]">
            The lifestyle and merchandise brand of Evolution Nexus.
            Become. Everyday.
          </p>

          <div className="flex gap-4 mt-6">
            <a
              href="https://instagram.com/evolutionnexus"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-brand-primary transition-colors text-[12px] tracking-widest uppercase"
            >
              IG
            </a>
            <a
              href="https://tiktok.com/@evolutionnexus"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-brand-primary transition-colors text-[12px] tracking-widest uppercase"
            >
              TK
            </a>
            <a
              href="https://wa.me/2540141437239"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-brand-primary transition-colors text-[12px] tracking-widest uppercase"
            >
              WA
            </a>
          </div>
        </div>

        <FooterCol title="Shop"    links={SHOP_LINKS}    />
        <FooterCol title="Help"    links={HELP_LINKS}    />
        <FooterCol title="Company" links={COMPANY_LINKS} />

      </div>

      <div className="border-t border-white/10 pt-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px]">

          <span>
            © {new Date().getFullYear()} Evolution Nexus Ltd. All rights reserved.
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
