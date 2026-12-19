'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, ChevronRight, X } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';

interface SolarLampProduct {
  id: string;
  title: string;
  price: number;
  image: string;
  description: string[];
}

const SOLAR_LAMPS: SolarLampProduct[] = [
  {
    id: 'solar-white-metal-peacock-diya',
    title: 'Solar White Metal Peacock Diya',
    price: 950,
    image: '/images/solar-lamp.svg',
    description: [
      'Solar-powered and eco-friendly: a sustainable way to light up your home, office, or sacred space without adding to your carbon footprint.',
      'Dependable 12-hour backup: a single charge provides up to 12 hours of continuous illumination for prayer sessions and evening rituals.',
      'Safe and family-friendly: flameless and smokeless, designed for peaceful daily poojas and festive celebrations.',
      'Oil-free convenience: enjoy a clean, maintenance-free alternative to traditional diyas.',
      'Elegant and timeless design: a traditional finish that complements both contemporary interiors and devotional spaces.',
    ],
  },
  {
    id: 'solar-white-metal-diya',
    title: 'Solar White Metal Diya',
    price: 850,
    image: '/images/solar-lamp.svg',
    description: [
      'A solar-powered diya that brings a warm devotional glow to your pooja room, balcony, or sacred space.',
      'Enjoy up to 12 hours of illumination from a full charge, with no flame, smoke, or oil spills.',
      'Its traditional white-metal finish makes it a thoughtful choice for daily worship and festive gifting.',
    ],
  },
  {
    id: 'solar-white-metal-niranjan-1-led',
    title: 'Solar White Metal Niranjan (1 LED)',
    price: 750,
    image: '/images/solar-lamp.svg',
    description: [
      'A compact solar-powered Niranjan with a single LED for a gentle, focused light during daily worship.',
      'Flameless and oil-free, it offers a clean and convenient alternative for home altars and prayer spaces.',
      'The classic white-metal finish pairs traditional styling with practical solar illumination.',
    ],
  },
  {
    id: 'solar-white-metal-niranjan-7-led',
    title: 'Solar White Metal Niranjan (7 LED)',
    price: 800,
    image: '/images/solar-lamp.svg',
    description: [
      'A seven-LED solar Niranjan designed to provide a brighter devotional glow for your home altar.',
      'Solar-powered illumination avoids open flames, smoke, and messy oil refills.',
      'A traditional white-metal look makes it suitable for everyday pooja and special occasions.',
    ],
  },
];

export default function SolarLampsPage() {
  const router = useRouter();
  const { addProductToCart } = useBooking();
  const [selectedProduct, setSelectedProduct] = useState<SolarLampProduct | null>(null);

  useEffect(() => {
    if (!selectedProduct) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [selectedProduct]);

  const buyNow = (product: SolarLampProduct) => {
    addProductToCart(product);
    setSelectedProduct(null);
    router.push('/cart');
  };

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <span className="ep-section-eyebrow ep-section-eyebrow-light">Shopping</span>
          <h1 className="ep-page-banner-title">Solar Lamps</h1>
          <p className="ep-page-banner-desc">
            Traditional devotional lighting, thoughtfully reimagined with solar power.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-solar-product-grid">
            {SOLAR_LAMPS.map((product) => (
              <article className="ep-solar-product-card" key={product.id}>
                <img
                  src={product.image}
                  alt={product.title}
                  className="ep-solar-product-image"
                />
                <div className="ep-solar-product-copy">
                  <span className="ep-solar-product-category">Solar devotional lamp</span>
                  <h2>{product.title}</h2>
                  <div className="ep-solar-product-bottom">
                    <strong>₹{product.price.toLocaleString('en-IN')}</strong>
                    <div className="ep-solar-product-actions">
                      <button
                        type="button"
                        className="ep-btn ep-btn-outline ep-btn-sm"
                        onClick={() => setSelectedProduct(product)}
                      >
                        More <ChevronRight size={15} />
                      </button>
                      <button
                        type="button"
                        className="ep-btn ep-btn-primary ep-btn-sm"
                        onClick={() => buyNow(product)}
                      >
                        Buy now <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedProduct && (
        <div className="ep-solar-drawer-layer" role="dialog" aria-modal="true" aria-labelledby="ep-solar-drawer-title">
          <button
            type="button"
            className="ep-solar-drawer-backdrop"
            onClick={() => setSelectedProduct(null)}
            aria-label="Close product details"
          />
          <aside className="ep-solar-drawer">
            <header className="ep-solar-drawer-header">
              <div>
                <span>Solar Lamps</span>
                <h2 id="ep-solar-drawer-title">{selectedProduct.title}</h2>
              </div>
              <button
                type="button"
                className="ep-solar-drawer-close"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
              >
                <X size={20} />
              </button>
            </header>
            <div className="ep-solar-drawer-content">
              <img src={selectedProduct.image} alt={selectedProduct.title} />
              <strong className="ep-solar-drawer-price">
                ₹{selectedProduct.price.toLocaleString('en-IN')}
              </strong>
              <div className="ep-solar-drawer-description">
                {selectedProduct.description.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
            <footer className="ep-solar-drawer-footer">
              <button
                type="button"
                className="ep-btn ep-btn-primary ep-btn-full"
                onClick={() => buyNow(selectedProduct)}
              >
                Buy now • ₹{selectedProduct.price.toLocaleString('en-IN')}
                <ArrowRight size={16} />
              </button>
            </footer>
          </aside>
        </div>
      )}
    </>
  );
}
