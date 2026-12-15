import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="ep-section ep-section-cream">
      <div className="ep-container ep-section-header-center">
        <span className="ep-section-eyebrow">Page Not Found</span>
        <h1 className="ep-section-title">We Could Not Find That Sacred Page</h1>
        <p className="ep-section-subtitle">
          Return to E-Prarthana home to book Poojas, explore Indian temples, or check today’s Panjangam.
        </p>
        <div className="ep-section-compact">
          <Link href="/" className="ep-btn ep-btn-primary">
            Return to E-Prarthana Home
          </Link>
        </div>
      </div>
    </section>
  );
}
