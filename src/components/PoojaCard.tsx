'use client';

import { Flame, Heart, Star } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useBooking } from '@/context/BookingContext';
import type { Pooja } from '@/types';

interface PoojaCardProps {
  pooja: Pooja;
}

export default function PoojaCard({ pooja }: PoojaCardProps) {
  const router = useRouter();
  const {
    wishlistIds,
    toggleWishlist,
    setActivePoojaForModal,
    addBooking,
    setIsCartOpen,
  } = useBooking();
  const isWishlisted = wishlistIds.includes(pooja.id);

  const themeClass = `ep-media-theme-${pooja.theme || 'maroon'}`;

  return (
    <article className="ep-pooja-card">
      <div className={`ep-pooja-media ${themeClass}`}>
        <span className="ep-badge-discount">{pooja.discountLabel}</span>

        <button
          type="button"
          className={`ep-wishlist-btn ${isWishlisted ? 'ep-wishlist-btn-active' : ''}`}
          onClick={() => toggleWishlist(pooja.id)}
          aria-label={`Save ${pooja.title}`}
        >
          <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        <div className="ep-pooja-media-emblem">
          <Flame size={28} />
        </div>
        <div className="ep-pooja-media-deity">{pooja.deity}</div>
        <div className="ep-pooja-media-duration">{pooja.duration}</div>
      </div>

      <div className="ep-pooja-body">
        <div className="ep-pooja-temple-tag">{pooja.temple}</div>
        <h3 className="ep-pooja-title">{pooja.title}</h3>
        <p className="ep-pooja-desc">{pooja.description}</p>

        <div className="ep-rating-row">
          <span className="ep-stars" aria-label={`${pooja.rating} out of 5 stars`}>
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
            <Star size={14} fill="currentColor" />
          </span>
          <span>
            {pooja.rating} ({pooja.reviewsCount} devotee bookings)
          </span>
        </div>

        <div className="ep-price-row">
          <span className="ep-price-current">₹{pooja.price.toLocaleString('en-IN')}</span>
          <span className="ep-price-mrp">₹{pooja.mrp.toLocaleString('en-IN')}</span>
          <span className="ep-price-save">{pooja.discountLabel}</span>
        </div>

        <div className="ep-card-actions">
          <button
            type="button"
            className="ep-btn ep-btn-primary ep-btn-sm ep-btn-full"
            onClick={() => setActivePoojaForModal(pooja)}
          >
            Book Sankalpam
          </button>
          <button
            type="button"
            className="ep-btn ep-btn-outline ep-btn-sm"
            onClick={() => {
              addBooking(pooja);
              setIsCartOpen(false);
              router.push('/cart');
            }}
          >
            Quick Add
          </button>
        </div>
      </div>
    </article>
  );
}
