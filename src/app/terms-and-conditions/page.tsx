import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms and Conditions | E-Prarthana',
  description:
    'Terms and Conditions governing pooja bookings, temple Archana services, pricing, and usage of EPrarthana.com.',
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Terms and Conditions</h1>
          <p className="ep-page-banner-desc">
            Guidelines and service terms for booking online temple Archanas, Homams, and spiritual offerings through EPrarthana.com.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <article className="ep-legal-card">
            <div className="ep-legal-stack">
              <h2 className="ep-card-section-title">1. Acceptance of Terms</h2>
              <p className="ep-legal-paragraph">
                By accessing or placing a Pooja booking on EPrarthana.com (operated by Sun Software Solutions (P) Ltd.), you agree to abide by these Terms and Conditions, our Privacy Policy, and our Disclaimer.
              </p>

              <h2 className="ep-card-section-title">2. Temple Archana &amp; Service Charges</h2>
              <p className="ep-legal-paragraph">
                The Archana Cost indicated on our temple pages is not the actual cost for the Archana. It includes our service charges, Vedic coordination, samagri arrangements, and administrative handling.
              </p>

              <h2 className="ep-card-section-title">3. Scheduling &amp; Temple Availability</h2>
              <p className="ep-legal-paragraph">
                Utmost care will be taken to perform the Archana at the temple you have specified on the date you have mentioned. If the temple is closed or priests/agents are unavailable due to unforeseen temple festivals or restrictions, you will be notified by email to choose an alternate temple or receive a refund.
              </p>

              <h2 className="ep-card-section-title">4. Intellectual Property</h2>
              <p className="ep-legal-paragraph">
                All logos, layout designs, Panjangam compilations, and original descriptions on EPrarthana.com are protected content. For copyright inquiries, write to{' '}
                <a href="mailto:support@eprarthana.com" className="ep-legal-link">
                  support@eprarthana.com
                </a>
                .
              </p>

              <div className="ep-hero-cta-row">
                <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
                  Explore Temples
                </Link>
                <Link href="/contact" className="ep-btn ep-btn-outline ep-btn-sm">
                  Contact Us
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
