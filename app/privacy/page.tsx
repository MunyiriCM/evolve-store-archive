import Link from "next/link";

export default function PrivacyPage() {
  const lastUpdated = "1 June 2025";

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Privacy Policy</span>
      </div>

      {/* Header */}
      <div className="px-10 pt-12 pb-8 border-b border-brand-border">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-3">
          Legal
        </p>
        <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
          PRIVACY POLICY
        </h1>
        <p className="text-[13px] text-brand-muted mt-3">
          Last updated: {lastUpdated}
        </p>
      </div>

      {/* Content */}
      <div className="px-10 py-12 grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-16 max-w-6xl">

        {/* Sidebar Navigation */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 flex flex-col gap-2">
            {[
              "Overview",
              "Information We Collect",
              "How We Use It",
              "Data Sharing",
              "Cookies",
              "Your Rights",
              "Data Security",
              "Children",
              "Changes",
              "Contact",
            ].map((section) => (
              <a
                key={section}
                href={`#${section.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-[12px] text-brand-muted hover:text-brand-primary transition-colors py-1 border-l-2 border-transparent hover:border-brand-primary pl-3"
              >
                {section}
              </a>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <article className="flex flex-col gap-10 max-w-3xl">

          <Section id="overview" title="Overview">
            <p>
              Evolution Nexus Ltd. (&quot;Evolve&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;)
              operates the website evolveke.com. This Privacy Policy explains how we
              collect, use, disclose and protect your personal information when you
              visit our website or make a purchase.
            </p>
            <p>
              By using our website, you agree to the collection and use of information
              in accordance with this policy. This policy complies with the Kenya Data
              Protection Act, 2019 and the General Data Protection Regulation (GDPR)
              where applicable.
            </p>
          </Section>

          <Section id="information-we-collect" title="Information We Collect">
            <p>We collect the following types of information:</p>
            <SubHeading>Information you provide directly</SubHeading>
            <ul className="list-none flex flex-col gap-2 mt-2">
              {[
                "Name, email address, phone number and delivery address when you create an account or place an order",
                "Payment information processed securely through Pesapal — we do not store card details",
                "Messages you send through our contact form",
                "Email address if you subscribe to our newsletter",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-brand-muted">
                  <span className="text-brand-primary mt-1 flex-shrink-0">—</span> {item}
                </li>
              ))}
            </ul>
            <SubHeading>Information collected automatically</SubHeading>
            <ul className="list-none flex flex-col gap-2 mt-2">
              {[
                "IP address, browser type and operating system",
                "Pages visited, time spent and links clicked",
                "Device information including screen size and device type",
                "Referral source — how you arrived at our website",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-brand-muted">
                  <span className="text-brand-primary mt-1 flex-shrink-0">—</span> {item}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="how-we-use-it" title="How We Use It">
            <p>We use your personal information to:</p>
            <ul className="list-none flex flex-col gap-2 mt-3">
              {[
                "Process and fulfil your orders and send order confirmations",
                "Send delivery updates and tracking information",
                "Respond to your enquiries and customer service requests",
                "Send promotional emails and newsletters (only with your consent)",
                "Improve our website and personalise your experience",
                "Detect and prevent fraud and unauthorised activity",
                "Comply with our legal obligations under Kenyan law",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-brand-muted">
                  <span className="text-brand-primary mt-1 flex-shrink-0">—</span> {item}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="data-sharing" title="Data Sharing">
            <p>
              We do not sell your personal data. We only share it with trusted
              third parties who help us operate our business:
            </p>
            <div className="flex flex-col gap-4 mt-4">
              {[
                { party: "Pesapal",      purpose: "Processing payments securely"                          },
                { party: "Courier partners", purpose: "Delivering your orders"                           },
                { party: "Mailchimp / Klaviyo", purpose: "Sending marketing emails (with your consent)" },
                { party: "Google Analytics",    purpose: "Understanding website usage"                   },
                { party: "Meta (Facebook)",     purpose: "Advertising and retargeting"                   },
              ].map((item) => (
                <div key={item.party} className="flex gap-4 bg-white border border-brand-border px-5 py-4">
                  <div className="min-w-[140px]">
                    <p className="text-[12px] font-semibold text-brand-text">{item.party}</p>
                  </div>
                  <p className="text-[13px] text-brand-muted">{item.purpose}</p>
                </div>
              ))}
            </div>
            <p className="mt-4">
              We may also disclose your information where required by Kenyan law,
              court order or government authority.
            </p>
          </Section>

          <Section id="cookies" title="Cookies">
            <p>
              Our website uses cookies — small text files stored on your device —
              to improve your experience. We use:
            </p>
            <ul className="list-none flex flex-col gap-2 mt-3">
              {[
                "Essential cookies — necessary for the website to function (e.g. your cart and login session)",
                "Analytics cookies — help us understand how visitors use our site",
                "Marketing cookies — used to show you relevant ads on other platforms",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-brand-muted">
                  <span className="text-brand-primary mt-1 flex-shrink-0">—</span> {item}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              You can control cookies through your browser settings. Disabling
              cookies may affect some website functionality.
            </p>
          </Section>

          <Section id="your-rights" title="Your Rights">
            <p>
              Under the Kenya Data Protection Act, 2019, you have the right to:
            </p>
            <ul className="list-none flex flex-col gap-2 mt-3">
              {[
                "Access the personal data we hold about you",
                "Request correction of inaccurate or incomplete data",
                "Request deletion of your personal data",
                "Withdraw consent to marketing communications at any time",
                "Object to processing of your data for direct marketing",
                "Request a copy of your data in a portable format",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-brand-muted">
                  <span className="text-brand-primary mt-1 flex-shrink-0">—</span> {item}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              To exercise any of these rights, contact us at{" "}
              <a href="mailto:privacy@evolveke.com" className="text-brand-primary hover:underline">
                privacy@evolveke.com
              </a>
              . We will respond within 30 days.
            </p>
          </Section>

          <Section id="data-security" title="Data Security">
            <p>
              We take the security of your data seriously. We implement
              appropriate technical and organisational measures including:
            </p>
            <ul className="list-none flex flex-col gap-2 mt-3">
              {[
                "SSL encryption on all pages and data transmissions",
                "PCI-DSS compliant payment processing via Pesapal",
                "Regular security audits and software updates",
                "Restricted access to personal data on a need-to-know basis",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-brand-muted">
                  <span className="text-brand-primary mt-1 flex-shrink-0">—</span> {item}
                </li>
              ))}
            </ul>
            <p className="mt-4">
              No method of transmission over the internet is 100% secure.
              While we strive to protect your data, we cannot guarantee
              absolute security.
            </p>
          </Section>

          <Section id="children" title="Children">
            <p>
              Our website is not directed at children under the age of 13.
              We do not knowingly collect personal information from children.
              If you believe we have collected data from a child, please
              contact us immediately and we will delete it.
            </p>
          </Section>

          <Section id="changes" title="Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. When we do,
              we will update the &quot;Last updated&quot; date at the top of this page.
              We encourage you to review this policy periodically. Continued
              use of our website after changes constitutes acceptance of the
              updated policy.
            </p>
          </Section>

          <Section id="contact" title="Contact">
            <p>
              For any questions, concerns or requests regarding this Privacy
              Policy or your personal data, please contact us:
            </p>
            <div className="bg-white border border-brand-border p-6 mt-4">
              <p className="text-[14px] text-brand-text font-medium mb-1">Evolution Nexus Ltd.</p>
              <p className="text-[13px] text-brand-muted">Westlands, Nairobi, Kenya</p>
              <a href="mailto:privacy@evolveke.com" className="text-[13px] text-brand-primary hover:underline block mt-2">
                privacy@evolveke.com
              </a>
            </div>
            <div className="flex gap-4 mt-6">
              <Link href="/terms" className="btn-ghost">Terms & Conditions</Link>
              <Link href="/contact" className="btn-primary">Contact Us</Link>
            </div>
          </Section>

        </article>
      </div>
    </div>
  );
}

// ── Reusable Section Components ───────────────────────────
function Section({
  id, title, children,
}: {
  id: string; title: string; children: React.ReactNode;
}) {
  return (
    <section id={id} className="flex flex-col gap-4 scroll-mt-24">
      <h2 className="font-display text-[28px] text-brand-dark leading-none tracking-wide">
        {title.toUpperCase()}
      </h2>
      <div className="flex flex-col gap-3 text-[14px] text-brand-muted leading-relaxed">
        {children}
      </div>
    </section>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-[12px] font-semibold tracking-widest uppercase text-brand-text mt-3">
      {children}
    </p>
  );
}
