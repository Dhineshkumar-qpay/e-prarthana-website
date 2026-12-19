'use client';

import { useEffect, useState } from 'react';
import { CalendarDays, CheckCircle2, Landmark, ShoppingBag, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { POOJA_PACKAGES, type PoojaPackageItem } from '@/data/poojaPackages';
import { POOJAS } from '@/data/poojas';
import { useBooking } from '@/context/BookingContext';

export default function PoojaPackagesPage() {
  const router = useRouter();
  const { addBooking, setIsCartOpen } = useBooking();
  const [selectedPackage, setSelectedPackage] =
    useState<PoojaPackageItem | null>(null);

  useEffect(() => {
    if (!selectedPackage) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedPackage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPackage]);

  const handleAddPackageToCart = (pkg: PoojaPackageItem) => {
    const basePooja = POOJAS[0];
    addBooking(
      {
        ...basePooja,
        id: `package-${pkg.id}`,
        title: `${pkg.title} (${pkg.templeCount} Temples)`,
        temple: pkg.callout,
        deity: pkg.temples.map((t) => t.deity).slice(0, 2).join(', '),
        category: 'Pooja Packages',
        sacredCategory: 'Pooja Packages',
        price: pkg.price,
      },
      {
        selectedTemple: `${pkg.title} — ${pkg.templeCount} Temples`,
        devoteeName: 'Family Sankalpam',
        gothram: 'To be confirmed',
        nakshatram: 'As per Devotee',
        poojaDate: 'Next Auspicious Muhurat',
      }
    );
    setSelectedPackage(null);
    setIsCartOpen(false);
    router.push('/cart');
  };

  const getBarClass = (theme: PoojaPackageItem['barTheme']) => {
    if (theme === 'green') return 'ep-pkg-bar ep-pkg-bar-green';
    if (theme === 'royal') return 'ep-pkg-bar ep-pkg-bar-royal';
    return 'ep-pkg-bar ep-pkg-bar-maroon';
  };

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Sacred Pooja Packages</h1>
          <p className="ep-page-banner-desc">
            Book multi-temple Archana packages covering Pancha Boodha Stalams, Aaru Padai Veedu, and Navagraha shrines in one single Sankalpam order.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-pkg-stack">
            {POOJA_PACKAGES.map((pkg) => (
              <article key={pkg.id} className="ep-pkg-card">
                <div className={getBarClass(pkg.barTheme)}>
                  <h2 className="ep-pkg-bar-title">
                    {pkg.title} - <span>{pkg.templeCount} temples</span>
                  </h2>
                  <span className="ep-pkg-bar-cost">
                    Archana Cost <strong>Rs {pkg.price.toFixed(2)} *</strong>
                  </span>
                </div>

                <div className="ep-pkg-card-body">
                  <div className="ep-pkg-thumb-wrap">
                    <img
                      src={pkg.imageSrc}
                      alt={pkg.imageAlt}
                      className="ep-pkg-thumb"
                    />
                  </div>

                  <ul className="ep-pkg-temple-list">
                    {pkg.temples.map((temple) => (
                      <li key={temple.id} className="ep-pkg-temple-line">
                        {temple.listLabel}
                      </li>
                    ))}
                  </ul>

                  <div className="ep-pkg-action-col">
                    <p className="ep-pkg-callout">{pkg.callout}</p>
                    <button
                      type="button"
                      className="ep-pkg-cart-btn"
                      onClick={() => handleAddPackageToCart(pkg)}
                    >
                      <ShoppingBag size={14} />
                      <span>Add To Pooja Cart</span>
                    </button>
                    <button
                      type="button"
                      className="ep-pkg-more-link"
                      onClick={() => setSelectedPackage(pkg)}
                    >
                      More details...
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedPackage && (
        <div
          className="ep-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPackage.title} details`}
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSelectedPackage(null);
            }
          }}
        >
          <aside className="ep-drawer ep-pkg-drawer">
            <div className="ep-drawer-header">
              <div className="ep-pkg-drawer-header-copy">
                <span>Package Details</span>
                <h2 className="ep-drawer-title">{selectedPackage.title}</h2>
              </div>
              <button
                type="button"
                className="ep-close-btn"
                onClick={() => setSelectedPackage(null)}
                aria-label="Close package details sidebar"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ep-drawer-body ep-pkg-drawer-body">
              <div className="ep-pkg-drawer-hero">
                <img
                  src={selectedPackage.imageSrc}
                  alt={selectedPackage.imageAlt}
                  className="ep-pkg-drawer-hero-img"
                />
                <div className="ep-pkg-drawer-hero-overlay" />
                <div className="ep-pkg-drawer-hero-content">
                  <span className="ep-pkg-drawer-status">
                    <CheckCircle2 size={13} />
                    Verified Package
                  </span>
                  <h3>{selectedPackage.title}</h3>
                  <div className="ep-pkg-drawer-stats">
                    <span>
                      <Landmark size={14} />
                      {selectedPackage.templeCount} Sacred Temples
                    </span>
                    <span>
                      <CalendarDays size={14} />
                      Next Auspicious Muhurat
                    </span>
                  </div>
                </div>
              </div>

              <div className="ep-pkg-summary-card">
                <div className={getBarClass(selectedPackage.barTheme)}>
                  <h3 className="ep-pkg-bar-title">
                    {selectedPackage.title} -{' '}
                    <span>{selectedPackage.templeCount} temples</span>
                  </h3>
                  <span className="ep-pkg-bar-cost">
                    Archana Cost{' '}
                    <strong>Rs {selectedPackage.price.toFixed(2)} *</strong>
                  </span>
                </div>

                <div className="ep-pkg-card-body ep-pkg-drawer-summary-body">
                  <div className="ep-pkg-thumb-wrap">
                    <img
                      src={selectedPackage.imageSrc}
                      alt={selectedPackage.imageAlt}
                      className="ep-pkg-thumb"
                    />
                  </div>

                  <ul className="ep-pkg-temple-list">
                    {selectedPackage.temples.map((temple) => (
                      <li key={temple.id} className="ep-pkg-temple-line">
                        {temple.listLabel}
                      </li>
                    ))}
                  </ul>

                  <div className="ep-pkg-action-col">
                    <p className="ep-pkg-callout">{selectedPackage.callout}</p>
                    <button
                      type="button"
                      className="ep-pkg-cart-btn"
                      onClick={() => handleAddPackageToCart(selectedPackage)}
                    >
                      <ShoppingBag size={14} />
                      <span>Add To Pooja Cart</span>
                    </button>
                    <span className="ep-pkg-drawer-price">
                      Rs {selectedPackage.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="ep-pkg-detail-list">
                {selectedPackage.temples.map((temple) => (
                  <article key={temple.id} className="ep-pkg-detail-card">
                    <img
                      src={temple.imageSrc}
                      alt={temple.templeName}
                      className="ep-pkg-detail-img"
                    />
                    <div className="ep-pkg-detail-info">
                      <h4 className="ep-pkg-detail-name">{temple.templeName}</h4>
                      <p className="ep-pkg-detail-significance">
                        {temple.significance}
                      </p>
                      <dl className="ep-pkg-detail-specs">
                        <div className="ep-pkg-detail-spec-row">
                          <dt>Deity</dt>
                          <dd>: {temple.deity}</dd>
                        </div>
                        <div className="ep-pkg-detail-spec-row">
                          <dt>Location</dt>
                          <dd>: {temple.location}</dd>
                        </div>
                      </dl>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="ep-drawer-footer ep-pkg-drawer-footer">
              <button
                type="button"
                className="ep-btn ep-btn-outline ep-btn-sm"
                onClick={() => setSelectedPackage(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="ep-pkg-cart-btn"
                onClick={() => handleAddPackageToCart(selectedPackage)}
              >
                <ShoppingBag size={14} />
                <span>
                  Add To Pooja Cart • Rs {selectedPackage.price.toFixed(2)}
                </span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
