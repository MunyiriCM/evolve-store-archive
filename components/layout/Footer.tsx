import Link from "next/link";
import Image from "next/image";
import { MessageCircle } from "lucide-react";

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
  { label: "About Evolve",       href: "/about"          },
  { label: "Other Products",     href: "/other-products" },
  { label: "Privacy Policy",     href: "/privacy"        },
  { label: "Terms & Conditions", href: "/terms"          },
];

const PAYMENT_METHODS = ["M-Pesa", "Airtel", "Visa", "Mastercard", "PayPal"];

// Custom SVG icons — matched to lucide-react's stroke style since
// Instagram / TikTok / YouTube / Facebook aren't available in this
// installed version of lucide-react
function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function TikTokIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    </svg>
  );
}

function YoutubeIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/evolutionnexuske?igsh=MTR0d3JzOGllN3Zycw%3D%3D", icon: InstagramIcon },
  { label: "TikTok",    href: "https://www.tiktok.com/@evolutionnexus",   icon: TikTokIcon     },
  { label: "YouTube",   href: "https://www.youtube.com/@evolutionnexuske",  icon: YoutubeIcon    },
  { label: "Facebook",  href: "https://www.facebook.com/people/Evolution-Nexus/61589068140522/?mibextid=wwXIfr&rdid=eHrrnRRLqVGiiRZ0&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1DNTetKWnp%2F%3Fmibextid%3DwwXIfr",  icon: FacebookIcon   },
  { label: "WhatsApp",  href: "https://wa.me/254141437239",          icon: MessageCircle  },
];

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

          {/* Social Icons */}
          <div className="flex gap-3 mt-6 flex-wrap">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:text-brand-primary hover:border-brand-primary transition-colors"
                >
                  <Icon size={16} />
                </a>
              );
            })}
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
