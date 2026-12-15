import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cancellation & Return Policy | E-Prarthana',
  description:
    'Cancellation, rescheduling, temple unavailability, and refund guidelines for EPrarthana.com bookings.',
};

export default function CancellationReturnPolicyPage() {
  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Cancellation &amp; Return Policy</h1>
          <p className="ep-page-banner-desc">
            Clear guidelines on cancelling or rescheduling Pooja bookings, temple unavailability refunds, and non-returnable sacred Prasadam.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <article className="ep-legal-card">
            <div className="ep-legal-stack">
              <h2 className="ep-card-section-title">1. Pooja Cancellation &amp; Rescheduling</h2>
              <p className="ep-legal-paragraph">
                Requests to reschedule or cancel an upcoming Pooja or Homam must be submitted at least 48 hours prior to the scheduled ritual date by writing to{' '}
                <a href="mailto:support@eprarthana.com" className="ep-legal-link">
                  support@eprarthana.com
                </a>{' '}
                with your Order Reference ID. Once temple tickets or Samagri arrangements have been procured, cancellations cannot be processed.
              </p>

              <h2 className="ep-card-section-title">2. Temple Closure or Unavailability</h2>
              <p className="ep-legal-paragraph">
                If for any reason the temple is closed on the date of your choice, you will be notified by email. When pooja cannot be performed at a selected temple due to non-availability of agents or unforeseen circumstances, we will email you asking for an alternate temple or arrange a refund of your invoice amount.
              </p>

              <h2 className="ep-card-section-title">3. Sacred Prasadam &amp; Return Policy</h2>
              <p className="ep-legal-paragraph">
                Due to the sacred and perishable nature of temple Prasadam and ritual offerings, completed Pooja services and dispatched Prasadam items are non-returnable.
              </p>

              <div className="ep-hero-cta-row">
                <Link href="/order-status" className="ep-btn ep-btn-primary ep-btn-sm">
                  Check Order Status
                </Link>
                <Link href="/contact" className="ep-btn ep-btn-outline ep-btn-sm">
                  Request Assistance
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
