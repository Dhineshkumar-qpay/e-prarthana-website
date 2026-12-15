'use client';

import { useMemo, useState } from 'react';
import { TEMPLE_STATES, TEMPLE_TRADITIONS, TEMPLES } from '@/data/temples';
import TempleCard from '@/components/TempleCard';

export default function TemplesPage() {
  const [selectedState, setSelectedState] = useState<string>('All States');
  const [selectedTradition, setSelectedTradition] = useState<string>('All Traditions');
  const [query, setQuery] = useState<string>('');

  const filteredTemples = useMemo(() => {
    return TEMPLES.filter((temple) => {
      const matchState =
        selectedState === 'All States' || temple.state === selectedState;
      const matchTradition =
        selectedTradition === 'All Traditions' ||
        temple.tradition === selectedTradition;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        temple.name.toLowerCase().includes(q) ||
        temple.deity.toLowerCase().includes(q) ||
        temple.location.toLowerCase().includes(q) ||
        temple.nearestTown.toLowerCase().includes(q) ||
        temple.district.toLowerCase().includes(q);
      return matchState && matchTradition && matchQuery;
    });
  }, [selectedState, selectedTradition, query]);

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Sacred Temples of India</h1>
          <p className="ep-page-banner-desc">
            Discover Jyotirlingas, Shakti Peethas, Divya Desams, and ancient shrines with darshan timings and direct online seva booking.
          </p>
        </div>
      </section>

      <section className="ep-section ep-featured-temples-section">
        <div className="ep-container">
          <div className="ep-temples-filter-card">
            <div className="ep-filter-group">
              <label htmlFor="temple-state-select" className="ep-label">
                State:
              </label>
              <select
                id="temple-state-select"
                className="ep-select"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
              >
                {TEMPLE_STATES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>

              <label htmlFor="temple-tradition-select" className="ep-label">
                Tradition:
              </label>
              <select
                id="temple-tradition-select"
                className="ep-select"
                value={selectedTradition}
                onChange={(e) => setSelectedTradition(e.target.value)}
              >
                {TEMPLE_TRADITIONS.map((tr) => (
                  <option key={tr} value={tr}>
                    {tr}
                  </option>
                ))}
              </select>
            </div>

            <div className="ep-filter-group">
              <span className="ep-temples-count-badge">
                {filteredTemples.length}{' '}
                {filteredTemples.length === 1 ? 'Temple' : 'Temples'}
              </span>
              <input
                type="search"
                className="ep-input"
                placeholder="Search temple, city, or deity..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search temples"
              />
            </div>
          </div>

          {filteredTemples.length === 0 ? (
            <div className="ep-temples-empty-card">
              <p>No temples matched your filter criteria.</p>
              <button
                type="button"
                className="ep-btn ep-btn-primary ep-btn-sm"
                onClick={() => {
                  setSelectedState('All States');
                  setSelectedTradition('All Traditions');
                  setQuery('');
                }}
              >
                Show All Temples
              </button>
            </div>
          ) : (
            <div className="ep-grid-3">
              {filteredTemples.map((temple, idx) => (
                <TempleCard
                  key={temple.id}
                  temple={temple}
                  variant="detailed"
                  cardIndex={idx}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
