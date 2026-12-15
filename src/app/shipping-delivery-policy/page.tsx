import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy | E-Prarthana',
  description:
    'Shipping, packaging, dispatch timelines, and courier terms for sacred Prasadam and Pooja Samagri orders.',
};

export default function ShippingDeliveryPolicyPage() {
  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Shipping &amp; Delivery Policy</h1>
          <p className="ep-page-banner-desc">
            Learn how EPrarthana.com packs and dispatches blessed temple Prasadam and ritual items across India and worldwide.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <article className="ep-legal-card">
            <div className="ep-legal-stack">
              <h2 className="ep-card-section-title">1. Dispatch Timeline</h2>
              <p className="ep-legal-paragraph">
                Prasadam parcels (such as Vibhuti, Kumkum, Turmeric, Akshata, and Raksha threads) are dispatched only after your scheduled temple Archana or Homam has been performed on the requested date. Dispatch normally occurs within 24–48 hours following ritual completion.
              </p>

              <h2 className="ep-card-section-title">2. Estimated Delivery Window</h2>
              <p className="ep-legal-paragraph">
                Standard domestic deliveries within India take 3–7 business days depending on destination PIN code and postal/courier connectivity. Free Prasadam courier applies on cart totals of ₹1,500 and above; a nominal ₹60 handling charge applies below ₹1,500.
              </p>

              <h2 className="ep-card-section-title">3. Packaging &amp; Transit Liability</h2>
              <p className="ep-legal-paragraph">
                Utmost care will be taken to make sure that all items are packed well before they are shipped. However EPrarthana.com is not responsible for lost packages and damages while Shipping.
              </p>

              <div className="ep-hero-cta-row">
                <Link href="/order-status" className="ep-btn ep-btn-maroon ep-btn-sm">
                  Track Order Status
                </Link>
                <Link href="/contact" className="ep-btn ep-btn-outline ep-btn-sm">
                  Shipping Support
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
