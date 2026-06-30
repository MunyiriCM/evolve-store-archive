import Link from "next/link";

export default function TermsPage() {
  const lastUpdated = "1 June 2025";

  return (
    <div className="bg-brand-bg min-h-screen">

      {/* Breadcrumb */}
      <div className="px-10 py-4 flex items-center gap-2 text-[12px] text-brand-muted border-b border-brand-border">
        <Link href="/" className="hover:text-brand-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-brand-text font-medium">Terms & Conditions</span>
      </div>

      {/* Header */}
      <div className="px-10 pt-12 pb-8 border-b border-brand-border">
        <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-brand-primary mb-3">
          Legal
        </p>
        <h1 className="font-display text-[56px] text-brand-dark leading-none tracking-wide">
          TERMS &<br />CONDITIONS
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
              "Agreement",
              "Use of Website",
              "Products & Pricing",
              "Orders & Payment",
              "Delivery",
              "Returns",
              "Intellectual Property",
              "Limitation of Liability",
              "Governing Law",
              "Changes",
              "Contact",
            ].map((section) => (
              <a
                key={section}
                href={`#${section.toLowerCase().replace(/[\s&]+/g, "-")}`}
                className="text-[12px] text-brand-muted hover:text-brand-primary transition-colors py-1 border-l-2 border-transparent hover:border-brand-primary pl-3"
              >
                {section}
              </a>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <article className="flex flex-col gap-10 max-w-3xl">

          <Section id="agreement" title="Agreement to Terms">
            <p>
              These Terms and Conditions (&quot;Terms&quot;) govern your use of the
              website evolveke.com and your purchase of products from
              Evolution Nexus Ltd. (&quot;Evolve&quot;, &quot;we&quot;, &quot;us&quot; or &quot;our&quot;),
              a company registered in Kenya.
            </p>
            <p>
              By accessing our website or placing an order, you confirm that
              you are at least 18 years old, have read and understood these
              Terms, and agree to be bound by them. If you do not agree,
              please do not use our website.
            </p>
          </Section>

          <Section id="use-of-website" title="Use of Website">
            <p>You agree to use our website only for lawful purposes. You must not:</p>
            <ul className="list-none flex flex-col gap-2 mt-2">
              {[
                "Use the website in any way that violates applicable Kenyan or international law",
                "Attempt to gain unauthorised access to any part of the website or its systems",
                "Transmit any unsolicited or unauthorised advertising or promotional material",
                "Use the website to harm, threaten or harass any person",
                "Attempt to scrape, copy or extract content or data from the website without permission",
                "Use automated tools or bots to interact with the website",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-brand-muted">
                  <span className="text-brand-primary mt-1 flex-shrink-0">—</span> {item}
                </li>
              ))}
            </ul>
            <p className="mt-3">
              We reserve the right to terminate or restrict your access to
              the website at any time without notice if we believe you have
              violated these Terms.
            </p>
          </Section>

          <Section id="products-pricing" title="Products & Pricing">
            <p>
              All products are subject to availability. We reserve the right
              to discontinue any product at any time without notice.
            </p>
            <p>
              All prices are displayed in Kenyan Shillings (KES) and are
              inclusive of VAT where applicable. Prices are subject to change
              without notice. The price charged will be the price displayed
              at the time your order is placed.
            </p>
            <p>
              We make every effort to display product colours, sizes and
              descriptions accurately. However, we cannot guarantee that your
              device screen will display colours exactly as they appear in
              person. Slight variations in colour are not considered defects.
            </p>
            <p>
              In the event of a pricing error, we reserve the right to cancel
              your order and issue a full refund. We will notify you as soon
              as possible if this occurs.
            </p>
          </Section>

          <Section id="orders-payment" title="Orders & Payment">
            <p>
              Placing an order on our website constitutes an offer to purchase
              the selected products. A contract between you and us is formed
              only when we send you an order confirmation email.
            </p>
            <p>We reserve the right to refuse or cancel any order for reasons including:</p>
            <ul className="list-none flex flex-col gap-2 mt-2">
              {[
                "Product unavailability or stock errors",
                "Suspected fraudulent activity",
                "Errors in product or pricing information",
                "Failure of payment authorisation",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-[14px] text-brand-muted">
                  <span className="text-brand-primary mt-1 flex-shrink-0">—</span> {item}
                </li>
              ))}
            </ul>
            <p className="mt-3">
              Payment is processed securely through Pesapal. By providing
              payment details you confirm that you are authorised to use the
              payment method provided. We do not store your payment details.
            </p>
          </Section>

          <Section id="delivery" title="Delivery">
            <p>
              We deliver within Kenya and to selected East African countries.
              Delivery timelines are estimates and are not guaranteed. We are
              not liable for delays caused by courier partners, customs, or
              circumstances beyond our control.
            </p>
            <p>
              Risk of loss and title to products passes to you upon delivery
              to the address provided at checkout. Please ensure your delivery
              address is accurate. We are not responsible for orders delivered
              to incorrect addresses provided by the customer.
            </p>
            <p>
              Free delivery applies to orders over KES 10,000 within Kenya.
              Delivery fees for other orders and international shipments are
              displayed at checkout.
            </p>
          </Section>

          <Section id="returns" title="Returns & Refunds">
            <p>
              Our Returns Policy forms part of these Terms and Conditions.
              Please read our full{" "}
              <Link href="/returns" className="text-brand-primary hover:underline">
                Returns Policy
              </Link>{" "}
              before making a purchase.
            </p>
            <p>
              We accept returns within 24 hours of delivery for unworn,
              unwashed items with original tags attached. Refunds will be
              processed within 3–5 business days of receiving the returned
              item. Refunds are issued to the original payment method only.
            </p>
            <p>
              We do not accept returns on sale items, digital products or
              personalised items unless they are defective.
            </p>
          </Section>

          <Section id="intellectual-property" title="Intellectual Property">
            <p>
              All content on this website — including but not limited to text,
              images, graphics, logos, product designs and brand elements —
              is the property of Evolution Nexus Ltd. and is protected by
              Kenyan and international intellectual property laws.
            </p>
            <p>
              You may not reproduce, distribute, modify, display or use any
              content from this website without our prior written permission.
              Unauthorised use of our intellectual property may result in
              legal action.
            </p>
          </Section>

          <Section id="limitation-of-liability" title="Limitation of Liability">
            <p>
              To the fullest extent permitted by Kenyan law, Evolution Nexus
              Ltd. shall not be liable for any indirect, incidental, special
              or consequential damages arising from your use of our website
              or products.
            </p>
            <p>
              Our total liability to you for any claim arising out of or in
              connection with these Terms shall not exceed the amount you paid
              for the order giving rise to the claim.
            </p>
            <p>
              We do not exclude liability for death or personal injury caused
              by our negligence, fraud or any other liability that cannot be
              excluded under Kenyan law.
            </p>
          </Section>

          <Section id="governing-law" title="Governing Law">
            <p>
              These Terms and Conditions are governed by and construed in
              accordance with the laws of Kenya. Any disputes arising out of
              or in connection with these Terms shall be subject to the
              exclusive jurisdiction of the courts of Kenya.
            </p>
            <p>
              If any provision of these Terms is found to be invalid or
              unenforceable, the remaining provisions shall continue in full
              force and effect.
            </p>
          </Section>

          <Section id="changes" title="Changes to These Terms">
            <p>
              We reserve the right to update these Terms at any time. Changes
              will be effective immediately upon posting to the website. The
              &quot;Last updated&quot; date at the top of this page will be revised
              accordingly.
            </p>
            <p>
              Your continued use of our website after any changes constitutes
              your acceptance of the updated Terms. We encourage you to review
              these Terms periodically.
            </p>
          </Section>

          <Section id="contact" title="Contact">
            <p>
              If you have any questions about these Terms and Conditions,
              please contact us:
            </p>
            <div className="bg-white border border-brand-border p-6 mt-4">
              <p className="text-[14px] text-brand-text font-medium mb-1">
                Evolution Nexus Ltd.
              </p>
              <p className="text-[13px] text-brand-muted">
                Westlands, Nairobi, Kenya
              </p>
              <a
                href="mailto:legal@evolveke.com"
                className="text-[13px] text-brand-primary hover:underline block mt-2"
              >
                legal@evolveke.com
              </a>
            </div>
            <div className="flex gap-4 mt-6 flex-wrap">
              <Link href="/privacy" className="btn-ghost">Privacy Policy</Link>
              <Link href="/returns"  className="btn-ghost">Returns Policy</Link>
              <Link href="/contact"  className="btn-primary">Contact Us</Link>
            </div>
          </Section>

        </article>
      </div>
    </div>
  );
}

// ── Reusable Section Component ────────────────────────────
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
