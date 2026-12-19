'use client';

import { ArrowLeft, ArrowRight, CalendarDays, CheckCircle2, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useBooking } from '@/context/BookingContext';
import type { YearlyPoojaPackage } from '@/data/yearlyPoojaPackages';

interface YearlyPoojaPackagePageProps {
  packageData: YearlyPoojaPackage;
}

function formatPrice(price: number) {
  return `₹${price.toLocaleString('en-IN')}`;
}

export default function YearlyPoojaPackagePage({
  packageData,
}: YearlyPoojaPackagePageProps) {
  const router = useRouter();
  const { addBooking, setIsCartOpen } = useBooking();
  const packageOneClass =
    packageData.slug === 'package-i' ? ' ep-yearly-package-page-one' : '';

  const handleContinueToBilling = () => {
    addBooking(packageData.pooja, {
      selectedTemple: packageData.pooja.temple,
      devoteeName: 'Family Sankalpam',
      gothram: 'To be confirmed',
      nakshatram: "Don't Know",
      poojaDate:
        packageData.slug === 'package-i'
          ? '25th of each month, January to December 2027'
          : 'Yearly subscription',
    });
    setIsCartOpen(false);
    router.push('/checkout');
  };

  return (
    <>
      <section
        className={`ep-page-banner ep-yearly-package-banner${packageOneClass}`}
      >
        <div className="ep-container">
          <Link href="/" className="ep-yearly-package-back">
            <ArrowLeft size={16} /> Back to home
          </Link>
          <span className="ep-yearly-package-eyebrow">12-MONTH TEMPLE SEVA</span>
          <h1 className="ep-page-banner-title">{packageData.title}</h1>
          <p className="ep-page-banner-desc">{packageData.shortDescription}</p>
        </div>
      </section>

      <section
        className={`ep-section ep-yearly-package-section${packageOneClass}`}
      >
        <div className="ep-container">
          <div className="ep-yearly-package-overview">
            <div className="ep-yearly-package-overview-image">
              <img src={packageData.imageSrc} alt={packageData.imageAlt} />
            </div>
            <div className="ep-yearly-package-overview-copy">
              <span className="ep-yearly-package-kicker">
                <CalendarDays size={16} />
                {packageData.scheduleLabel}
              </span>
              <h2>
                {packageData.slug === 'package-i'
                  ? 'Package overview'
                  : packageData.title}
              </h2>
              <p>{packageData.description}</p>
              <ul>
                {packageData.includes.map((item) => (
                  <li key={item}>
                    <CheckCircle2 size={16} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <aside className="ep-yearly-package-price-card">
              <span>Yearly pooja cost</span>
              <strong>{formatPrice(packageData.pooja.price)}</strong>
              {packageData.pooja.mrp > packageData.pooja.price && (
                <del>{formatPrice(packageData.pooja.mrp)}</del>
              )}
              <small>Family Sankalpam included</small>
              <button type="button" onClick={handleContinueToBilling}>
                <ShoppingBag size={16} />
                Add to Pooja Cart
                <ArrowRight size={16} />
              </button>
              <small>Continue to billing and recipient information.</small>
            </aside>
          </div>

          {packageData.templeSchedule.length > 0 ? (
            <section
              className="ep-yearly-temple-schedule"
              aria-labelledby="ep-yearly-schedule-title"
            >
              <header>
                <div>
                  <span>MONTH-BY-MONTH SCHEDULE</span>
                  <h2 id="ep-yearly-schedule-title">12 temples · 12 months</h2>
                </div>
                <p>Pooja is scheduled for the 25th of each month.</p>
              </header>
              <div className="ep-yearly-temple-grid">
                {packageData.templeSchedule.map((item, index) => (
                  <article className="ep-yearly-temple-card" key={item.month}>
                    <div className="ep-yearly-temple-month">
                      <span>{String(index + 1).padStart(2, '0')}</span>
                      <strong>{item.month}</strong>
                      <small>25 · 2027</small>
                    </div>
                    <img src={item.imageSrc} alt="" loading="lazy" />
                    <div className="ep-yearly-temple-copy">
                      <h3>{item.temple}</h3>
                      <p>Deity: {item.deity}</p>
                      <p>Location: {item.location}</p>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          ) : (
            <section
              className="ep-yearly-inclusions"
              aria-labelledby="ep-yearly-inclusions-title"
            >
              <header>
                <span>YEAR-ROUND DEVOTIONAL PLAN</span>
                <h2 id="ep-yearly-inclusions-title">Included in your package</h2>
              </header>
              <div>
                {packageData.includes.map((item, index) => (
                  <article key={item}>
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <p>{item}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </section>
    </>
  );
}
