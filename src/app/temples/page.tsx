'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { TEMPLE_STATES, TEMPLE_TRADITIONS, TEMPLES } from '@/data/temples';
import TempleCard from '@/components/TempleCard';

function TemplesPageContent() {
  const [selectedState, setSelectedState] = useState<string>('All States');
  const [selectedTradition, setSelectedTradition] = useState<string>('All Traditions');
  const [query, setQuery] = useState<string>('');
  const searchParams = useSearchParams();
  const selectedDeity = searchParams.get('deity')?.trim() || '';

  const filteredTemples = useMemo(() => {
    return TEMPLES.filter((temple) => {
      const deityAliases: Record<string, string[]> = {
        Amman: ['amman', 'meenakshi', 'goddess', 'shakti', 'devi'],
        Ayyappan: ['ayyappan', 'ayya', 'dharma sastha', 'sastha'],
        Balaji: ['venkateswara', 'balaji', 'tirupati'],
        Ganesh: ['ganesh', 'ganapathi', 'vinayagar', 'ganesha'],
        Hanuman: ['hanuman', 'anjaneya'],
        Lakshmi: ['lakshmi', 'mahalakshmi', 'kubera'],
        Murugan: ['murugan', 'subramanya', 'karthikeya', 'kaumaram'],
        'Sai Baba': ['sai baba', 'shirdi'],
        Shiva: ['shiva', 'siva', 'natarajar', 'mallikarjuna', 'jyotirlinga'],
        Satyanarayana: ['satyanarayana'],
      };
      const aliasKey = Object.keys(deityAliases).find((key) =>
        selectedDeity.toLowerCase().includes(key.toLowerCase())
      );
      const aliases = aliasKey ? deityAliases[aliasKey] : [selectedDeity];
      const matchDeityByAlias = aliases.some((alias) => {
        const haystack =
          `${temple.name} ${temple.deity} ${temple.tradition} ${temple.description}`.toLowerCase();
        return haystack.includes(alias.toLowerCase());
      });
      const matchDeity =
        !selectedDeity ||
        matchDeityByAlias;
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
      return matchDeity && matchState && matchTradition && matchQuery;
    });
  }, [selectedState, selectedTradition, query, selectedDeity]);

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container" style={{ padding: "1rem" }}>
          <h1 className="ep-page-banner-title">
            {selectedDeity ? `${selectedDeity} Temples` : 'Sacred Temples of India'}
          </h1>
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
              {filteredTemples.map((temple) => (
                <TempleCard
                  key={temple.id}
                  temple={temple}
                  variant="detailed"
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default function TemplesPage() {
  return (
    <Suspense fallback={null}>
      <TemplesPageContent />
    </Suspense>
  );
}
