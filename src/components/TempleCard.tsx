'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Clock,
  Heart,
  MapPin,
  Navigation,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { POOJAS } from '@/data/poojas';
import { useBooking } from '@/context/BookingContext';
import type { Temple } from '@/types';

interface TempleCardProps {
  temple: Temple;
  variant?: 'compact' | 'detailed';
  cardIndex?: number;
}

export default function TempleCard({
  temple,
  variant = 'compact',
  cardIndex = 0,
}: TempleCardProps) {
  const { setActivePoojaForModal, addBooking, wishlistIds, toggleWishlist } =
    useBooking();
  const [showDetailsModal, setShowDetailsModal] = useState<boolean>(false);
  const [devoteeName, setDevoteeName] = useState<string>('');
  const [gothram, setGothram] = useState<string>('');
  const [nakshatram, setNakshatram] = useState<string>('Rohini');
  const [poojaDate, setPoojaDate] = useState<string>('2026-12-13');

  const isWishlisted = wishlistIds.includes(temple.id);

  const linkedPooja =
    POOJAS.find((p) => temple.poojaIds.includes(p.id)) || POOJAS[0];

  const templePoojaItem = {
    ...linkedPooja,
    id: `temple-${temple.id}`,
    title: `${temple.name} — Archana & Seva`,
    temple: `${temple.name}, ${temple.location}`,
    deity: temple.deity,
    price: temple.price,
  };

  const handleBookSeva = () => {
    setActivePoojaForModal(templePoojaItem);
  };

  const handleAddToCartFromDialog = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    addBooking(templePoojaItem, {
      selectedTemple: `${temple.name}, ${temple.location}`,
      devoteeName: devoteeName.trim() || 'Family Sankalpam',
      gothram: gothram.trim() || 'Kashyapa',
      nakshatram,
      poojaDate,
    });
    setShowDetailsModal(false);
    setDevoteeName('');
    setGothram('');
  };

  if (variant === 'detailed') {
    return (
      <>
        <article className="ep-temple-split-card">
          <div className="ep-temple-split-media">
            <img
              src={temple.imageSrc}
              alt={temple.name}
              className="ep-temple-split-img"
            />
            <button
              type="button"
              className={`ep-temple-split-heart ${isWishlisted ? 'ep-temple-split-heart-active' : ''
                }`}
              onClick={() => toggleWishlist(temple.id)}
              aria-label={`Save ${temple.name}`}
            >
              <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="ep-temple-split-body">
            <div>
              <h2 className="ep-temple-split-title">{temple.name}</h2>
              <p className="ep-temple-split-desc">{temple.description}</p>
            </div>

            <ul className="ep-temple-split-info-list">
              <li className="ep-temple-split-info-row">
                <MapPin size={14} className="ep-temple-split-icon" />
                <span>
                  {temple.location}, {temple.state}
                </span>
              </li>
              <li className="ep-temple-split-info-row">
                <Sparkles size={14} className="ep-temple-split-icon" />
                <span>Main Deity: {temple.deity}</span>
              </li>
              <li className="ep-temple-split-info-row">
                <Clock size={14} className="ep-temple-split-icon" />
                <span>Lead Time: {temple.leadTime}</span>
              </li>
              <li className="ep-temple-split-info-row">
                <Navigation size={14} className="ep-temple-split-icon" />
                <span>Nearest Town: {temple.nearestTown}</span>
              </li>
              <li className="ep-temple-split-info-row">
                <Building2 size={14} className="ep-temple-split-icon" />
                <span>
                  District: {temple.district}, {temple.state}
                </span>
              </li>
            </ul>

            <div className="ep-temple-split-footer">
              <span className="ep-temple-split-price-pill">
                ₹ {temple.price.toLocaleString('en-IN')}
              </span>
              <button
                type="button"
                className="ep-temple-split-cta"
                onClick={() => setShowDetailsModal(true)}
              >
                <span>View Details</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </article>

        {showDetailsModal && (
          <div
            className="ep-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={`${temple.name} details`}
          >
            <div className="ep-modal">
              <div className="ep-modal-header">
                <h2 className="ep-modal-title">{temple.name}</h2>
                <button
                  type="button"
                  className="ep-close-btn"
                  onClick={() => setShowDetailsModal(false)}
                  aria-label="Close temple details"
                >
                  <X size={20} />
                </button>
              </div>

              <form className="ep-modal-body" onSubmit={handleAddToCartFromDialog}>
                <div className="ep-temple-dialog-hero">
                  <img
                    src={temple.imageSrc}
                    alt={temple.name}
                    className="ep-temple-dialog-img"
                  />
                  <div className="ep-temple-dialog-summary">
                    <span className="ep-temple-split-price-pill">
                      ₹ {temple.price.toLocaleString('en-IN')}
                    </span>
                    <p className="ep-temple-split-desc">{temple.description}</p>
                  </div>
                </div>

                <div className="ep-temple-spec-grid">
                  <div className="ep-temple-spec-item">
                    <span className="ep-temple-spec-label">Location</span>
                    <span className="ep-temple-spec-value">{temple.location}</span>
                  </div>
                  <div className="ep-temple-spec-item">
                    <span className="ep-temple-spec-label">Main Deity</span>
                    <span className="ep-temple-spec-value">{temple.deity}</span>
                  </div>
                  <div className="ep-temple-spec-item">
                    <span className="ep-temple-spec-label">Lead Time</span>
                    <span className="ep-temple-spec-value">{temple.leadTime}</span>
                  </div>
                  <div className="ep-temple-spec-item">
                    <span className="ep-temple-spec-label">Nearest Town</span>
                    <span className="ep-temple-spec-value">{temple.nearestTown}</span>
                  </div>
                  <div className="ep-temple-spec-item">
                    <span className="ep-temple-spec-label">District</span>
                    <span className="ep-temple-spec-value">{temple.district}</span>
                  </div>
                  <div className="ep-temple-spec-item">
                    <span className="ep-temple-spec-label">State</span>
                    <span className="ep-temple-spec-value">{temple.state}</span>
                  </div>
                </div>

                <div className="ep-form-grid">
                  <div className="ep-form-field">
                    <label htmlFor={`td-name-${temple.id}`} className="ep-label">
                      Devotee Name
                    </label>
                    <input
                      id={`td-name-${temple.id}`}
                      type="text"
                      className="ep-input"
                      placeholder="e.g. Karthik Subramanian"
                      value={devoteeName}
                      onChange={(e) => setDevoteeName(e.target.value)}
                    />
                  </div>
                  <div className="ep-form-field">
                    <label htmlFor={`td-gothram-${temple.id}`} className="ep-label">
                      Gothram
                    </label>
                    <input
                      id={`td-gothram-${temple.id}`}
                      type="text"
                      className="ep-input"
                      placeholder="e.g. Bharadwaja"
                      value={gothram}
                      onChange={(e) => setGothram(e.target.value)}
                    />
                  </div>
                  <div className="ep-form-field">
                    <label htmlFor={`td-star-${temple.id}`} className="ep-label">
                      Nakshatram
                    </label>
                    <select
                      id={`td-star-${temple.id}`}
                      className="ep-select"
                      value={nakshatram}
                      onChange={(e) => setNakshatram(e.target.value)}
                    >
                      <option value="Ashwini">Ashwini</option>
                      <option value="Bharani">Bharani</option>
                      <option value="Krittika">Krittika</option>
                      <option value="Rohini">Rohini</option>
                      <option value="Mrigashirsha">Mrigashirsha</option>
                      <option value="Punarvasu">Punarvasu</option>
                      <option value="Pushya">Pushya</option>
                      <option value="Hasta">Hasta</option>
                      <option value="Chitra">Chitra</option>
                      <option value="Swati">Swati</option>
                      <option value="Anuradha">Anuradha</option>
                      <option value="Shravana">Shravana</option>
                      <option value="Revati">Revati</option>
                    </select>
                  </div>
                  <div className="ep-form-field">
                    <label htmlFor={`td-date-${temple.id}`} className="ep-label">
                      Preferred Date
                    </label>
                    <input
                      id={`td-date-${temple.id}`}
                      type="date"
                      className="ep-input"
                      value={poojaDate}
                      onChange={(e) => setPoojaDate(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="ep-btn ep-btn-primary ep-btn-full">
                  <ShoppingBag size={17} />
                  <span>Add to Cart • ₹{temple.price.toLocaleString('en-IN')}</span>
                </button>
              </form>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <article className="ep-temple-card">
      <div className="ep-temple-feature-visual">
        <img
          src={temple.imageSrc}
          alt={temple.name}
          className="ep-temple-feature-img"
        />
      </div>

      <h3 className="ep-temple-name">{temple.name}</h3>
      <div className="ep-temple-feature-kicker">
        {temple.state} • {temple.tradition}
      </div>

      <p className="ep-temple-feature-desc">{temple.description}</p>

      <div className="ep-temple-feature-meta">
        <span>{temple.location}</span>
        <span>•</span>
        <span>₹{temple.price.toLocaleString('en-IN')}</span>
      </div>

      <div className="ep-temple-feature-actions">
        <button
          type="button"
          className="ep-btn ep-btn-outline ep-btn-sm"
          onClick={handleBookSeva}
        >
          Add To Cart
        </button>
      </div>
    </article>
  );
}
