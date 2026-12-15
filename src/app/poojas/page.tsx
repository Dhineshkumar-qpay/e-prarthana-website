'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { POOJA_CATEGORIES, POOJAS } from '@/data/poojas';
import { useBooking } from '@/context/BookingContext';
import PoojaCard from '@/components/PoojaCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

const DEITY_SYNONYMS: Record<string, string[]> = {
  amman: ['amman', 'meenakshi', 'devi', 'lakshmi'],
  ayyappan: ['ayyappan', 'ayyappa', 'sastha'],
  balaji: ['balaji', 'venkateswara', 'srinivasa'],
  ganesh: ['ganesh', 'ganesha', 'ganapathi', 'vinayagar'],
  hanuman: ['hanuman', 'anjaneya'],
  lakshmi: ['lakshmi', 'mahalakshmi', 'ashtalakshmi'],
  murugan: ['murugan', 'subramanya', 'karthikeya'],
  'sai baba': ['sai baba', 'shirdi sai'],
  shiva: ['shiva', 'rudra', 'vishwanath', 'nataraja'],
};

function PoojasCatalogContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const selectedDeity = searchParams.get('deity') || '';
  const { searchQuery, setSearchQuery } = useBooking();

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    setSelectedCategory(searchParams.get('category') || 'all');
  }, [searchParams]);

  const filteredPoojas = useMemo(() => {
    let list = [...POOJAS];

    if (selectedCategory !== 'all') {
      list = list.filter(
        (p) =>
          p.category === selectedCategory ||
          p.sacredCategory === selectedCategory
      );
    }

    if (selectedDeity.trim()) {
      const key = selectedDeity.trim().toLowerCase();
      const keywords = DEITY_SYNONYMS[key] || [key];
      list = list.filter((p) => {
        const haystack = `${p.deity} ${p.title} ${p.temple}`.toLowerCase();
        return keywords.some((kw) => haystack.includes(kw));
      });
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.temple.toLowerCase().includes(q) ||
          p.deity.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [selectedCategory, selectedDeity, searchQuery, sortBy]);

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Online Pooja &amp; Homam Booking</h1>
          <p className="ep-page-banner-desc">
            Select an authentic Vedic ritual, enter your family Gothram and Janma Nakshatram for Sankalpam, and receive blessed temple prasadam at home.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-filter-toolbar">
            <div className="ep-filter-group">
              <label htmlFor="pooja-category-filter" className="ep-label">
                Category:
              </label>
              <select
                id="pooja-category-filter"
                className="ep-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="all">All Poojas</option>
                {POOJA_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>

              <input
                type="search"
                className="ep-input"
                placeholder="Filter by deity or temple..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Filter poojas"
              />
            </div>

            <div className="ep-filter-group">
              <label htmlFor="pooja-sort-select" className="ep-label">
                Sort By:
              </label>
              <select
                id="pooja-sort-select"
                className="ep-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
              >
                <option value="featured">Featured Sevas</option>
                <option value="price-asc">Dakshina: Low to High</option>
                <option value="price-desc">Dakshina: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>

          {filteredPoojas.length === 0 ? (
            <div className="ep-panchang-controls">
              <p>No poojas matched your current filter. Try resetting filters.</p>
              <button
                type="button"
                className="ep-btn ep-btn-primary ep-btn-sm"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="ep-grid-4">
              {filteredPoojas.map((pooja) => (
                <PoojaCard key={pooja.id} pooja={pooja} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function PoojasPage() {
  return (
    <Suspense fallback={<div className="ep-container ep-section">Loading Poojas...</div>}>
      <PoojasCatalogContent />
    </Suspense>
  );
}
