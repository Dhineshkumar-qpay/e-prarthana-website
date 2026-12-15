'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import { POOJAS } from '@/data/poojas';
import PoojaCard from '@/components/PoojaCard';

export default function CartPage() {
  const {
    cartItems,
    updateQty,
    removeBooking,
    placeOrdersFromCart,
    subtotal,
    totalCount,
  } = useBooking();

  const [devoteeContactName, setDevoteeContactName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [cityPin, setCityPin] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<string>('UPI');
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  const courierCharge = subtotal === 0 || subtotal >= 1500 ? 0 : 60;
  const grandTotal = subtotal + courierCharge;
  const recommendedPoojas = POOJAS.slice(0, 4);

  const handleCheckout = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const generatedRef = placeOrdersFromCart();
    setBookingRef(generatedRef);
  };

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Pooja &amp; Seva Shopping Cart</h1>
          <p className="ep-page-banner-desc">
            Review your selected temple poojas, confirm Gothram &amp; Nakshatram Sankalpam details, and enter your address for sacred Prasadam courier delivery.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          {bookingRef && (
            <div className="ep-success-banner">
              <CheckCircle2 size={18} /> Booking Confirmed (Reference: {bookingRef}). Our temple priest desk has received your Sankalpam and will send HD video &amp; Prasadam tracking details via WhatsApp.
            </div>
          )}

          {cartItems.length === 0 ? (
            <div className="ep-empty-state">
              <div className="ep-empty-state-icon">
                <ShoppingBag size={28} />
              </div>
              <h2 className="ep-empty-state-title">Your Pooja Booking Cart Is Empty</h2>
              <p className="ep-empty-state-desc">
                Browse our authentic temple Archanas, Vedic Homams, and Festival Vrathams to begin your family Sankalpam booking.
              </p>
              <div className="ep-hero-cta-row ep-tabs-bar">
                <Link href="/poojas" className="ep-btn ep-btn-primary">
                  Browse All Poojas
                </Link>
                <Link href="/temples" className="ep-btn ep-btn-outline">
                  Explore Temples
                </Link>
              </div>
            </div>
          ) : (
            <div className="ep-cart-page-grid">
              <div className="ep-cart-list-card">
                <div className="ep-section-header">
                  <div>
                    <span className="ep-section-eyebrow">
                      <Sparkles size={14} /> Sankalpam Items ({totalCount})
                    </span>
                    <h2 className="ep-card-section-title">Selected Poojas &amp; Sevas</h2>
                  </div>
                  <Link href="/poojas" className="ep-btn ep-btn-outline ep-btn-sm">
                    Add More Poojas
                  </Link>
                </div>

                {cartItems.map((item) => (
                  <div key={item.entryKey} className="ep-cart-page-item">
                    <div className="ep-cart-page-item-main">
                      <div className="ep-pooja-temple-tag">{item.temple}</div>
                      <h3 className="ep-pooja-title">{item.title}</h3>
                      <div className="ep-cart-item-meta">
                        <div>Devotee Name: {item.devoteeName}</div>
                        <div>
                          Gothram: {item.gothram} • Nakshatram: {item.nakshatram}
                        </div>
                        <div>Preferred Date: {item.poojaDate}</div>
                      </div>
                    </div>

                    <div className="ep-cart-page-item-actions">
                      <span className="ep-price-current">
                        ₹{(item.price * item.qty).toLocaleString('en-IN')}
                      </span>
                      <div className="ep-qty-control">
                        <button
                          type="button"
                          className="ep-qty-btn"
                          onClick={() => updateQty(item.entryKey, -1)}
                          aria-label={`Decrease quantity for ${item.title}`}
                        >
                          −
                        </button>
                        <span className="ep-qty-val">{item.qty}</span>
                        <button
                          type="button"
                          className="ep-qty-btn"
                          onClick={() => updateQty(item.entryKey, 1)}
                          aria-label={`Increase quantity for ${item.title}`}
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        className="ep-cart-remove-btn"
                        onClick={() => removeBooking(item.entryKey)}
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <aside className="ep-cart-summary-card">
                <h2 className="ep-card-section-title">Prasadam Delivery &amp; Checkout</h2>
                <form className="ep-form-stack" onSubmit={handleCheckout}>
                  <div className="ep-form-field">
                    <label htmlFor="cart-contact-name" className="ep-label">
                      Devotee Contact Name
                    </label>
                    <input
                      id="cart-contact-name"
                      type="text"
                      className="ep-input"
                      placeholder="Full name for Prasadam parcel"
                      value={devoteeContactName}
                      onChange={(e) => setDevoteeContactName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ep-form-grid">
                    <div className="ep-form-field">
                      <label htmlFor="cart-phone" className="ep-label">
                        Mobile / WhatsApp
                      </label>
                      <input
                        id="cart-phone"
                        type="tel"
                        className="ep-input"
                        placeholder="+91 98400 00000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>

                    <div className="ep-form-field">
                      <label htmlFor="cart-email" className="ep-label">
                        Email Address
                      </label>
                      <input
                        id="cart-email"
                        type="email"
                        className="ep-input"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="ep-form-field">
                    <label htmlFor="cart-address" className="ep-label">
                      Prasadam Delivery Address
                    </label>
                    <input
                      id="cart-address"
                      type="text"
                      className="ep-input"
                      placeholder="House No, Street, Landmark"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ep-form-grid">
                    <div className="ep-form-field">
                      <label htmlFor="cart-city-pin" className="ep-label">
                        City &amp; PIN Code
                      </label>
                      <input
                        id="cart-city-pin"
                        type="text"
                        className="ep-input"
                        placeholder="Chennai - 600004"
                        value={cityPin}
                        onChange={(e) => setCityPin(e.target.value)}
                        required
                      />
                    </div>

                    <div className="ep-form-field">
                      <label htmlFor="cart-payment" className="ep-label">
                        Payment Method
                      </label>
                      <select
                        id="cart-payment"
                        className="ep-select"
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                      >
                        <option value="UPI">UPI / QR Code</option>
                        <option value="Card">Credit / Debit Card</option>
                        <option value="NetBanking">NetBanking</option>
                      </select>
                    </div>
                  </div>

                  <div className="ep-cart-summary-rows">
                    <div className="ep-cart-summary-line">
                      <span>Pooja Dakshina &amp; Samagri ({totalCount})</span>
                      <span>₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="ep-cart-summary-line">
                      <span>HD Sankalpam Video</span>
                      <span className="ep-cart-free-tag">Complimentary</span>
                    </div>
                    <div className="ep-cart-summary-line">
                      <span>Sacred Prasadam Courier</span>
                      <span className={courierCharge === 0 ? 'ep-cart-free-tag' : ''}>
                        {courierCharge === 0 ? 'Free' : `₹${courierCharge}`}
                      </span>
                    </div>
                    <div className="ep-subtotal-row">
                      <span>Grand Total</span>
                      <span>₹{grandTotal.toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <button type="submit" className="ep-btn ep-btn-primary ep-btn-full">
                    <ShieldCheck size={18} />
                    <span>Complete Pooja Booking • ₹{grandTotal.toLocaleString('en-IN')}</span>
                  </button>
                </form>
              </aside>
            </div>
          )}
        </div>
      </section>

      <section className="ep-section ep-section-soft">
        <div className="ep-container">
          <div className="ep-section-header">
            <div>
              <span className="ep-section-eyebrow">Recommended Sevas</span>
              <h2 className="ep-section-title">Devotees Also Booked</h2>
            </div>
            <Link href="/poojas" className="ep-btn ep-btn-outline ep-btn-sm">
              View Full Catalog
            </Link>
          </div>
          <div className="ep-grid-4">
            {recommendedPoojas.map((pooja) => (
              <PoojaCard key={pooja.id} pooja={pooja} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
