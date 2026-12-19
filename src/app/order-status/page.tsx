'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { Package, Search } from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import type { OrderAddress, TrackedOrder } from '@/types';

function OrderAddressCard({
  title,
  address,
}: {
  title: string;
  address?: OrderAddress;
}) {
  return (
    <section className="ep-order-result-address">
      <h3>{title}</h3>
      {address ? (
        <address>
          <strong>{address.name}</strong>
          <span>{address.address}</span>
          <span>
            {address.city}, {address.state} {address.postalCode}
          </span>
          <span>{address.country}</span>
        </address>
      ) : (
        <p>Address information is not available for this order.</p>
      )}
    </section>
  );
}

export default function OrderStatusPage() {
  const { orders } = useBooking();
  const [orderInput, setOrderInput] = useState<string>('');
  const [emailInput, setEmailInput] = useState<string>('');
  const [selectedOrder, setSelectedOrder] = useState<TrackedOrder | null>(null);
  const [notFoundMsg, setNotFoundMsg] = useState<string>('');

  const handleTrackSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedOrderId = orderInput.trim().toUpperCase();
    const normalizedEmail = emailInput.trim().toLowerCase();
    const match = orders.find(
      (order) =>
        order.orderId.toUpperCase() === normalizedOrderId &&
        (order.email || '').toLowerCase() === normalizedEmail
    );

    if (!match) {
      setSelectedOrder(null);
      setNotFoundMsg(
        'We could not find an order matching that order number and email address. Please check both details and try again.'
      );
      return;
    }

    setSelectedOrder(match);
    setNotFoundMsg('');
  };

  const clearResult = () => {
    setSelectedOrder(null);
    setNotFoundMsg('');
  };

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Order Status &amp; Prasadam Tracking</h1>
          <p className="ep-page-banner-desc">
            Enter your order number and email address to view your booking,
            delivery information, and Prasadam tracking.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-order-track-card">
            <div className="ep-order-track-heading">
              <span className="ep-order-track-icon">
                <Package size={19} />
              </span>
              <div>
                <h2>Track Your Order</h2>
                <p>Use the order number and email address from your order confirmation.</p>
                <small>
                  Demo: EP-2026-10842 / devotee@example.com
                </small>
              </div>
            </div>

            <form className="ep-order-track-form" onSubmit={handleTrackSubmit}>
              <div className="ep-form-field">
                <label className="ep-label" htmlFor="order-reference">
                  Order Number
                </label>
                <input
                  id="order-reference"
                  type="text"
                  className="ep-input"
                  placeholder="e.g. EP-2026-10842"
                  value={orderInput}
                  onChange={(event) => {
                    setOrderInput(event.target.value);
                    clearResult();
                  }}
                  autoComplete="off"
                  required
                />
              </div>
              <div className="ep-form-field">
                <label className="ep-label" htmlFor="order-email">
                  Email Address
                </label>
                <input
                  id="order-email"
                  type="email"
                  className="ep-input"
                  placeholder="Email used when placing the order"
                  value={emailInput}
                  onChange={(event) => {
                    setEmailInput(event.target.value);
                    clearResult();
                  }}
                  autoComplete="email"
                  required
                />
              </div>
              <button type="submit" className="ep-btn ep-btn-primary">
                <Search size={16} />
                <span>Submit</span>
              </button>
            </form>

            {notFoundMsg && (
              <p className="ep-order-track-error" role="alert">
                {notFoundMsg}
              </p>
            )}
          </div>

          {selectedOrder && (
            <article className="ep-order-result">
              <header className="ep-order-result-header">
                <div>
                  <span>Order Summary</span>
                  <h2>Order #{selectedOrder.orderId}</h2>
                </div>
                <span className="ep-order-result-status">{selectedOrder.statusLabel}</span>
              </header>

              <dl className="ep-order-result-meta">
                <div>
                  <dt>Order Date</dt>
                  <dd>{selectedOrder.orderedOn}</dd>
                </div>
                <div>
                  <dt>Email Address</dt>
                  <dd>{selectedOrder.email}</dd>
                </div>
                <div>
                  <dt>Order Status</dt>
                  <dd>{selectedOrder.statusLabel}</dd>
                </div>
              </dl>

              <section className="ep-order-result-shipment">
                <h3>Shipment Details</h3>
                <div>
                  <strong>
                    {selectedOrder.shipmentDetails?.courier || 'Shipment'}
                  </strong>
                  <span>
                    {selectedOrder.shipmentDetails?.waybill ||
                      selectedOrder.courierNote}
                  </span>
                  <time>
                    {selectedOrder.shipmentDetails?.shippedOn || 'Awaiting dispatch'}
                  </time>
                </div>
              </section>

              <div className="ep-order-result-address-grid">
                <OrderAddressCard
                  title="Billing Information"
                  address={selectedOrder.billingInformation}
                />
                <OrderAddressCard
                  title="Shipping Information"
                  address={selectedOrder.shippingInformation}
                />
              </div>

              <section className="ep-order-result-items">
                <h3>Order Details</h3>
                <div className="ep-order-result-table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th scope="col">Temple Name</th>
                        <th scope="col">Date</th>
                        <th scope="col">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <strong>{selectedOrder.temple}</strong>
                          <span>{selectedOrder.poojaTitle}</span>
                        </td>
                        <td>{selectedOrder.poojaDate}</td>
                        <td>₹{selectedOrder.amount.toLocaleString('en-IN')}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="ep-order-result-sankalpam">
                  <h4>Sankalpam Details</h4>
                  <div className="ep-order-result-table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th scope="col">Name</th>
                          <th scope="col">Star</th>
                          <th scope="col">Gothram</th>
                        </tr>
                      </thead>
                      <tbody>
                        {(selectedOrder.sankalpamMembers?.length
                          ? selectedOrder.sankalpamMembers
                          : [
                              {
                                name: selectedOrder.sankalpamName,
                                star: 'As provided',
                                gothram: 'As provided',
                              },
                            ]
                        ).map((member, index) => (
                          <tr key={`${member.name}-${index}`}>
                            <td>{member.name}</td>
                            <td>{member.star}</td>
                            <td>{member.gothram}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>

              <dl className="ep-order-result-totals">
                <div>
                  <dt>Amount</dt>
                  <dd>₹{selectedOrder.amount.toLocaleString('en-IN')}</dd>
                </div>
                <div>
                  <dt>Shipping Cost</dt>
                  <dd>₹{(selectedOrder.shippingCost || 0).toLocaleString('en-IN')}</dd>
                </div>
                <div className="ep-order-result-net">
                  <dt>Net Amount</dt>
                  <dd>
                    ₹
                    {(selectedOrder.amount + (selectedOrder.shippingCost || 0)).toLocaleString(
                      'en-IN'
                    )}
                  </dd>
                </div>
              </dl>

              <div className="ep-hero-cta-row ep-order-result-actions">
                <Link href="/contact" className="ep-btn ep-btn-outline ep-btn-sm">
                  Need Support With This Order?
                </Link>
                <Link href="/poojas" className="ep-btn ep-btn-primary ep-btn-sm">
                  Book Another Pooja
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>
    </>
  );
}
