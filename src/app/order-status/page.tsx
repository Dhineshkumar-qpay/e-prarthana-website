'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Package, Search } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import type { TrackedOrder } from '@/types';

export default function OrderStatusPage() {
  const { orders } = useBooking();
  const [orderInput, setOrderInput] = useState<string>('EP-2026-10842');
  const [emailInput, setEmailInput] = useState<string>('');
  const [selectedOrderId, setSelectedOrderId] = useState<string>('EP-2026-10842');
  const [notFoundMsg, setNotFoundMsg] = useState<string>('');

  const activeOrder: TrackedOrder =
    orders.find((o) => o.orderId === selectedOrderId) || orders[0];

  const handleTrackSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const normalized = orderInput.trim().toUpperCase();
    const match = orders.find((o) => o.orderId === normalized);
    if (match) {
      setSelectedOrderId(match.orderId);
      setNotFoundMsg('');
    } else {
      setNotFoundMsg(
        `No booking found for "${orderInput}". Try sample IDs EP-2026-10842 or EP-2026-10419, or contact support@eprarthana.com.`
      );
    }
  };

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Order Status &amp; Prasadam Tracking</h1>
          <p className="ep-page-banner-desc">
            Track your temple Archana schedule, Sankalpam video status, and sacred Prasadam courier dispatch using your booking reference ID.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-panchang-controls">
            <div className="ep-panchang-samvat">
              <h2 className="ep-panchang-samvat-title">Track Your Pooja Booking</h2>
              <p className="ep-panchang-samvat-sub">
                Try sample order IDs: EP-2026-10842 or EP-2026-10419
              </p>
            </div>

            <form className="ep-inline-search-row" onSubmit={handleTrackSubmit}>
              <input
                type="text"
                className="ep-input ep-inline-search-input"
                placeholder="Order Reference (e.g. EP-2026-10842)"
                value={orderInput}
                onChange={(e) => setOrderInput(e.target.value)}
                aria-label="Order reference ID"
                required
              />
              <input
                type="email"
                className="ep-input"
                placeholder="Registered Email (Optional)"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                aria-label="Registered Email"
              />
              <button type="submit" className="ep-btn ep-btn-primary">
                <Search size={16} />
                <span>Track Order</span>
              </button>
            </form>
          </div>

          {notFoundMsg && <div className="ep-timing-row ep-timing-row-caution">{notFoundMsg}</div>}

          <div className="ep-legal-card">
            <div className="ep-section-header">
              <div>
                <span className="ep-section-eyebrow">
                  <Package size={14} /> Order Reference: {activeOrder.orderId}
                </span>
                <h2 className="ep-card-section-title">{activeOrder.poojaTitle}</h2>
                <p className="ep-contact-card-text">
                  Temple: {activeOrder.temple} • Sankalpam: {activeOrder.sankalpamName} • Date:{' '}
                  {activeOrder.poojaDate}
                </p>
              </div>
              <span className="ep-tag-chip">{activeOrder.statusLabel}</span>
            </div>

            <div className="ep-status-steps">
              {activeOrder.steps.map((step) => (
                <div
                  key={step.title}
                  className={`ep-status-step ${step.done ? 'ep-status-step-done' : ''}`}
                >
                  <div className="ep-status-step-title">{step.title}</div>
                  <div className="ep-status-step-meta">{step.detail}</div>
                </div>
              ))}
            </div>

            <div className="ep-legal-notice-box">
              <p className="ep-contact-card-text">{activeOrder.courierNote}</p>
              <div className="ep-hero-cta-row">
                <Link href="/contact" className="ep-btn ep-btn-outline ep-btn-sm">
                  Need Support With This Order?
                </Link>
                <Link href="/poojas" className="ep-btn ep-btn-primary ep-btn-sm">
                  Book Another Pooja
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
