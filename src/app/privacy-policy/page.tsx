import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | E-Prarthana',
  description:
    'Learn how EPrarthana.com collects, uses, and protects your personal and devotee booking information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Privacy Policy</h1>
          <p className="ep-page-banner-desc">
            How EPrarthana.com respects and safeguards your devotee details, booking records, and contact information.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <article className="ep-legal-card">
            <div className="ep-legal-stack">
              <h2 className="ep-card-section-title">1. Information We Collect</h2>
              <p className="ep-legal-paragraph">
                When you book a temple Archana, Homam, or spiritual service on EPrarthana.com, we collect only the details required to fulfill your booking and deliver your Prasadam—such as Devotee Name, Gothram, Janma Nakshatram, Rashi, phone number, email address, and postal shipping address.
              </p>

              <h2 className="ep-card-section-title">2. How We Use Your Details</h2>
              <p className="ep-legal-paragraph">
                Your devotee details are shared strictly with the designated temple priest or authorized coordinator performing your ritual. Contact details are used to send booking confirmations, Muhurat notifications, HD ritual updates, and Prasadam dispatch tracking.
              </p>

              <h2 className="ep-card-section-title">3. Data Protection &amp; Third Parties</h2>
              <p className="ep-legal-paragraph">
                EPrarthana.com does not sell, rent, or trade your personal information to third-party marketers. Payment processing is handled over encrypted payment gateways, and we never store sensitive card credentials on our servers.
              </p>

              <div className="ep-legal-notice-box">
                <p className="ep-legal-paragraph">
                  For privacy questions or data removal requests, please contact{' '}
                  <a href="mailto:support@eprarthana.com" className="ep-legal-link">
                    support@eprarthana.com
                  </a>
                  . If you disagree with the Privacy policy, please do not read the material on any of our pages.
                </p>
              </div>

              <div className="ep-hero-cta-row">
                <Link href="/contact" className="ep-btn ep-btn-maroon ep-btn-sm">
                  Contact Support
                </Link>
                <Link href="/disclaimer" className="ep-btn ep-btn-outline ep-btn-sm">
                  Read Disclaimer
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
