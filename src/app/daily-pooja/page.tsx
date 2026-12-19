'use client';

import { useMemo, useState } from 'react';
import { CalendarDays, ShoppingBag } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { POOJAS } from '@/data/poojas';
import { TEMPLES } from '@/data/temples';
import { useBooking } from '@/context/BookingContext';
import type { Temple } from '@/types';

const WEEKDAY_SHORT: string[] = [
  'Sun',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
];

const WEEKDAY_TEMPLE_INDEX_MAP: Record<number, number[]> = {
  0: [0, 3, 5, 7, 1, 4],
  1: [1, 4, 8, 2, 7, 0],
  2: [2, 6, 7, 3, 5, 1],
  3: [0, 5, 7, 1, 2, 6],
  4: [5, 0, 2, 6, 8, 3],
  5: [2, 5, 7, 0, 4, 8],
  6: [3, 0, 8, 4, 6, 1],
};

function getDayWiseTemples(weekdayIndex: number): Temple[] {
  const order = WEEKDAY_TEMPLE_INDEX_MAP[weekdayIndex] ?? [0, 1, 2, 3, 4, 5];
  const matched = order
    .map((index) => TEMPLES[index])
    .filter((temple): temple is Temple => Boolean(temple));
  return matched.length > 0 ? matched : TEMPLES.slice(0, 6);
}

export default function DailyPoojaPage() {
  const router = useRouter();
  const { addBooking, setIsCartOpen } = useBooking();
  const today = useMemo(() => new Date(), []);
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();
  const currentDayOfMonth = today.getDate();

  const [selectedDay, setSelectedDay] = useState<number>(currentDayOfMonth);

  const monthName = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        month: 'long',
      }).format(new Date(currentYear, currentMonth, 1)),
    [currentYear, currentMonth]
  );

  const calendarCells = useMemo(() => {
    const firstWeekday = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const cells: Array<number | null> = [];

    for (let i = 0; i < firstWeekday; i += 1) {
      cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      cells.push(day);
    }
    const remainder = cells.length % 14;
    if (remainder !== 0) {
      const trailingCount = 14 - remainder;
      for (let i = 0; i < trailingCount; i += 1) {
        cells.push(null);
      }
    }
    return cells;
  }, [currentYear, currentMonth]);

  const selectedDateObj = useMemo(
    () => new Date(currentYear, currentMonth, selectedDay),
    [currentYear, currentMonth, selectedDay]
  );

  const selectedWeekday = useMemo(
    () =>
      new Intl.DateTimeFormat('en-US', {
        weekday: 'long',
      }).format(selectedDateObj),
    [selectedDateObj]
  );

  const selectedFormattedDate = useMemo(
    () =>
      `${selectedDay} ${monthName}, ${currentYear}`,
    [selectedDay, monthName, currentYear]
  );

  const selectedDateIso = useMemo(() => {
    const mm = String(currentMonth + 1).padStart(2, '0');
    const dd = String(selectedDay).padStart(2, '0');
    return `${currentYear}-${mm}-${dd}`;
  }, [currentYear, currentMonth, selectedDay]);

  const dayWiseTemples = useMemo(
    () => getDayWiseTemples(selectedDateObj.getDay()),
    [selectedDateObj]
  );

  const handleAddDailyPooja = (temple: Temple) => {
    const linkedPooja =
      POOJAS.find((p) => temple.poojaIds.includes(p.id)) || POOJAS[0];

    addBooking(
      {
        ...linkedPooja,
        id: `daily-${temple.id}-${selectedDateIso}`,
        title: `${temple.name} — Daily Pooja`,
        temple: `${temple.name}, ${temple.location}`,
        deity: temple.deity,
        price: temple.price,
      },
      {
        selectedTemple: `${temple.name}, ${temple.location}`,
        devoteeName: 'Family Sankalpam',
        gothram: 'To be confirmed',
        nakshatram: 'As per Devotee',
        poojaDate: selectedDateIso,
      }
    );
    setIsCartOpen(false);
    router.push('/cart');
  };

  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Daily Pooja List</h1>
          <p className="ep-page-banner-desc">
            Select any date in {monthName} {currentYear} to view temple-wise Daily Pooja schedules and add your seva directly to cart.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-daily-sheet">
            <div className="ep-daily-sheet-top">
              <div>
                <h2 className="ep-daily-sheet-heading">
                  Daily Pooja List — {monthName} {currentYear}
                </h2>
                <div className="ep-daily-sheet-divider" />
              </div>

              <span className="ep-daily-sheet-pill">
                <CalendarDays size={15} />
                <span>
                  Selected: {selectedFormattedDate} ({selectedWeekday})
                </span>
              </span>
            </div>

            <p className="ep-daily-sheet-note">
              Click on a date to see the list of temples where you can perform a pooja. Click on &lsquo;Add to Pooja&rsquo;, next to the temple you wish to select for Pooja.
            </p>

            <div className="ep-daily-cal14-wrap">
              <div className="ep-daily-cal14-grid" role="grid" aria-label={`${monthName} ${currentYear} calendar`}>
                {WEEKDAY_SHORT.map((day, idx) => (
                  <div
                    key={`wk1-${day}`}
                    className={`ep-daily-cal14-head ${
                      idx === 0 ? 'ep-daily-cal14-head-sun' : ''
                    }`}
                  >
                    {day}
                  </div>
                ))}
                {WEEKDAY_SHORT.map((day, idx) => (
                  <div
                    key={`wk2-${day}`}
                    className={`ep-daily-cal14-head ep-daily-cal14-head-dup ${
                      idx === 0 ? 'ep-daily-cal14-head-sun' : ''
                    }`}
                  >
                    {day}
                  </div>
                ))}

                {calendarCells.map((day, index) => {
                  if (day === null) {
                    return (
                      <div
                        key={`blank-${index}`}
                        className="ep-daily-cal14-cell ep-daily-cal14-blank"
                        aria-hidden="true"
                      />
                    );
                  }

                  const isSelected = day === selectedDay;
                  const isToday = day === currentDayOfMonth;

                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      aria-pressed={isSelected}
                      aria-label={`${day} ${monthName} ${currentYear}`}
                      className={`ep-daily-cal14-cell ep-daily-cal14-day ${
                        isToday ? 'ep-daily-cal14-today' : ''
                      } ${isSelected ? 'ep-daily-cal14-selected' : ''}`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ep-daily-list-box">
              <div className="ep-daily-list-bar">
                <h3 className="ep-daily-list-bar-title">
                  {selectedFormattedDate} - {selectedWeekday}
                </h3>
                <span className="ep-daily-list-bar-count">
                  {dayWiseTemples.length} Temples Available
                </span>
              </div>

              <div className="ep-daily-list-rows">
                {dayWiseTemples.map((temple) => (
                  <article key={temple.id} className="ep-daily-list-row">
                    <div className="ep-daily-list-temple-col">
                      <h4 className="ep-daily-list-temple-name">
                        {temple.name}, {temple.location}
                      </h4>
                      <span className="ep-daily-list-date-meta">
                        {selectedWeekday} • {selectedFormattedDate}
                      </span>
                    </div>

                    <div className="ep-daily-list-price-col">
                      ₹ {temple.price.toFixed(2)}*
                    </div>

                    <div className="ep-daily-list-action-col">
                      <button
                        type="button"
                        className="ep-btn ep-btn-primary ep-btn-sm ep-daily-add-btn"
                        onClick={() => handleAddDailyPooja(temple)}
                      >
                        <span>Add to Pooja</span>
                        <ShoppingBag size={15} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
