import type { Metadata } from 'next';
import Link from 'next/link';
import { Lock, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Secure Shopping | E-Prarthana',
  description:
    'How EPrarthana.com ensures safe transactions, encrypted payments, and verified temple pooja fulfillment.',
};

export default function SecureShoppingPage() {
  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Secure Shopping</h1>
          <p className="ep-page-banner-desc">
            Shop and book sacred temple poojas with complete peace of mind—backed by encrypted checkout and verified Vedic fulfillment.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <article className="ep-legal-card">
            <div className="ep-legal-stack">
              <div className="ep-legal-notice-box">
                <h2 className="ep-contact-card-title">
                  <ShieldCheck size={18} /> 100% Protected Devotee Transactions
                </h2>
                <p className="ep-legal-paragraph">
                  All checkout interactions on EPrarthana.com use industry-standard HTTPS encryption and trusted Indian payment networks including UPI, RuPay, Visa, Mastercard, and NetBanking.
                </p>
              </div>

              <h2 className="ep-card-section-title">
                <Lock size={18} /> Zero Card Storage Policy
              </h2>
              <p className="ep-legal-paragraph">
                EPrarthana.com never stores your credit card numbers, CVV codes, or banking PINs on our web servers. Every payment authorization is processed directly through PCI-DSS compliant payment partners.
              </p>

              <h2 className="ep-card-section-title">Authentic Temple Fulfillment Guarantee</h2>
              <p className="ep-legal-paragraph">
                Every booking receives an Order Reference ID trackable under About You -&gt; Order Status, along with email/WhatsApp confirmation and dedicated support from our Erode and Chennai pooja coordinators.
              </p>

              <div className="ep-hero-cta-row">
                <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
                  Explore Temples Safely
                </Link>
                <Link href="/cart" className="ep-btn ep-btn-outline ep-btn-sm">
                  Go to Shopping Cart
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
