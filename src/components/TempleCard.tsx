'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import {
  Clock,
  Heart,
  MapPin,
  MoreVertical,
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
}

export default function TempleCard({
  temple,
  variant = 'compact',
}: TempleCardProps) {
  const router = useRouter();
  const {
    setActivePoojaForModal,
    addBooking,
    setIsCartOpen,
    wishlistIds,
    toggleWishlist,
  } = useBooking();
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
      devoteeName: devoteeName.trim() || 'Family Devotee',
      gothram: gothram.trim() || 'Kashyapa',
      nakshatram,
      poojaDate,
    });
    setShowDetailsModal(false);
    setDevoteeName('');
    setGothram('');
    setIsCartOpen(false);
    router.push('/cart');
  };

  const isDetailed = variant === 'detailed';
  const cardThumb = temple.imageSrc;
  const dialogHeroImg = temple.detailImageSrc || temple.imageSrc;

  return (
    <>
      <article className="ep-temple-card">
        <div className="ep-temple-ref-head">
          <div className="ep-temple-ref-icon-box">
            <img
              src={cardThumb}
              alt={temple.name}
              className="ep-temple-ref-icon-img"
            />
          </div>

          <div className="ep-temple-ref-head-copy">
            <span className="ep-temple-ref-kicker">
              {temple.state} • {temple.tradition}
            </span>
            {isDetailed ? (
              <h2 className="ep-temple-name">{temple.name}</h2>
            ) : (
              <h3 className="ep-temple-name">{temple.name}</h3>
            )}
          </div>

          <button
            type="button"
            className="ep-temple-ref-more-btn"
            onClick={() => setShowDetailsModal(true)}
            aria-label={`More details about ${temple.name}`}
          >
            <MoreVertical size={17} />
          </button>
        </div>

        <div className="ep-temple-ref-deity-strip">
          <div className="ep-temple-ref-deity-left">
            <div className="ep-temple-ref-avatars" aria-hidden="true">
              <img
                src={cardThumb}
                alt=""
                className="ep-temple-ref-avatar ep-temple-ref-avatar-1"
              />
              <span className="ep-temple-ref-avatar ep-temple-ref-avatar-2">
                <Sparkles size={12} />
              </span>
              <span className="ep-temple-ref-avatar ep-temple-ref-avatar-3">
                <MapPin size={12} />
              </span>
            </div>
            <div className="ep-temple-ref-deity-copy">
              <strong>{temple.deity}</strong>
              <span>
                {temple.location}, {temple.district}
              </span>
            </div>
          </div>

          <button
            type="button"
            className={`ep-temple-ref-add-pill ${
              isWishlisted ? 'ep-temple-ref-add-pill-active' : ''
            }`}
            onClick={() => toggleWishlist(temple.id)}
          >
            {isWishlisted ? 'Saved' : '+ Save'}
          </button>
        </div>

        <div className="ep-temple-ref-slots-section">
          <span className="ep-temple-ref-slots-label">Temple &amp; Seva Highlights</span>
          <div className="ep-temple-ref-slots-grid">
            <div className="ep-temple-ref-slot">
              <span className="ep-temple-ref-slot-sub">
                <Clock size={10} /> Lead Time
              </span>
              <strong className="ep-temple-ref-slot-val">{temple.leadTime}</strong>
            </div>

            <div className="ep-temple-ref-slot ep-temple-ref-slot-active">
              <span className="ep-temple-ref-slot-sub">Archana Cost</span>
              <strong className="ep-temple-ref-slot-val">
                ₹{temple.price.toLocaleString('en-IN')}
              </strong>
            </div>

            <div className="ep-temple-ref-slot">
              <span className="ep-temple-ref-slot-sub">Nearest Town</span>
              <strong className="ep-temple-ref-slot-val">{temple.nearestTown}</strong>
            </div>
          </div>
        </div>

        <p className="ep-temple-feature-desc">{temple.description}</p>

        <div className="ep-temple-ref-actions-stack">
          <button
            type="button"
            className="ep-temple-ref-secondary-btn"
            onClick={() => setShowDetailsModal(true)}
          >
            <Sparkles size={14} />
            <span>View Details</span>
          </button>

          <div className="ep-temple-ref-bottom-row">
            <button
              type="button"
              className={`ep-temple-ref-wish-btn ${
                isWishlisted ? 'ep-temple-ref-wish-btn-active' : ''
              }`}
              onClick={() => toggleWishlist(temple.id)}
              aria-label={`Wishlist ${temple.name}`}
            >
              <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
              {isWishlisted && <span className="ep-temple-ref-wish-dot" aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="ep-temple-ref-primary-btn"
              onClick={handleBookSeva}
            >
              <ShoppingBag size={15} />
              <span>Add To Cart • ₹{temple.price.toLocaleString('en-IN')}</span>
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
              <div className="ep-temple-modal-heading">
                <span>Temple Service Details</span>
                <h2 className="ep-modal-title">{temple.name}</h2>
              </div>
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
                    src={dialogHeroImg}
                    alt={`${temple.name} detail`}
                    className="ep-temple-dialog-img"
                  />
                  <div className="ep-temple-dialog-summary">
                    <div className="ep-temple-dialog-status-row">
                      <span className="ep-temple-dialog-status">Verified Temple</span>
                      <span className="ep-temple-split-price-pill">
                        ₹ {temple.price.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <p className="ep-temple-split-desc">{temple.description}</p>
                  </div>
                </div>

                <div className="ep-temple-details-section-heading">
                  <span>Temple Information</span>
                  <span>Seva ID • {temple.id.toUpperCase()}</span>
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

                <div className="ep-temple-details-section-heading">
                  <span>Devotee Details</span>
                  <span>Required for Archana</span>
                </div>
                <div className="ep-form-grid ep-temple-modal-form-grid">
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
