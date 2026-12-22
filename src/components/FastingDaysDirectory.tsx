"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  ShoppingBag,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { POOJAS } from "@/data/poojas";
import { TEMPLES } from "@/data/temples";

interface FastingDay {
  id: string;
  name: string;
  weekday: string;
  date: string;
  details: string;
}

interface FastingTempleSeva {
  id: string;
  name: string;
  location: string;
  deity: string;
  price: number;
  poojaId: string;
}

const FASTING_DAYS: FastingDay[] = [
  {
    id: "ashtami-dec-1",
    name: "Ashtami",
    weekday: "Tuesday",
    date: "2026-12-01",
    details:
      "Ashtami and Pournami Tithis are considered auspicious for Lord Bhairavar. Worship on Ashtami is traditionally associated with seeking protection and relief from debts and disputes.",
  },
  {
    id: "ekadashi-dec-4",
    name: "Ekadasi",
    weekday: "Friday",
    date: "2026-12-04",
    details:
      "Ekadasi is observed with devotion to Lord Vishnu through prayer, fasting, and recitation of sacred names.",
  },
  {
    id: "pradosham-dec-6",
    name: "Pradosham",
    weekday: "Sunday",
    date: "2026-12-06",
    details:
      "Pradosham is an auspicious time for Lord Shiva worship, traditionally observed with Shiva and Nandi prayers.",
  },
  {
    id: "sivarathri-dec-7",
    name: "Sivarathri",
    weekday: "Monday",
    date: "2026-12-07",
    details:
      "Sivarathri is dedicated to Lord Shiva and is observed with prayer, meditation, and devotional worship.",
  },
  {
    id: "amaavasai-dec-8",
    name: "Amaavasai",
    weekday: "Tuesday",
    date: "2026-12-08",
    details:
      "Amaavasai is a day traditionally set aside for remembrance, prayer, and acts of devotion.",
  },
  {
    id: "chadhurthi-dec-13",
    name: "Chadhurthi",
    weekday: "Sunday",
    date: "2026-12-13",
    details:
      "Chadhurthi is an auspicious occasion for Lord Ganesha worship and prayers for the removal of obstacles.",
  },
  {
    id: "sashti-dec-15",
    name: "Sashti",
    weekday: "Tuesday",
    date: "2026-12-15",
    details:
      "Sashti is observed in devotion to Lord Murugan, with prayers for strength, wellbeing, and protection.",
  },
  {
    id: "ashtami-dec-16",
    name: "Ashtami",
    weekday: "Wednesday",
    date: "2026-12-16",
    details:
      "Ashtami and Pournami Tithis are considered auspicious for Lord Bhairavar. Worship on Ashtami is traditionally associated with seeking protection and relief from debts and disputes.",
  },
  {
    id: "ekadashi-dec-20",
    name: "Ekadasi",
    weekday: "Sunday",
    date: "2026-12-20",
    details:
      "Ekadasi is observed with devotion to Lord Vishnu through prayer, fasting, and recitation of sacred names.",
  },
  {
    id: "krithigai-dec-21",
    name: "Krithigai",
    weekday: "Monday",
    date: "2026-12-21",
    details:
      "Krithigai is associated with Lord Murugan and is observed with special prayers and devotional offerings.",
  },
  {
    id: "pradosham-dec-21",
    name: "Pradosham",
    weekday: "Monday",
    date: "2026-12-21",
    details:
      "Pradosham is an auspicious time for Lord Shiva worship, traditionally observed with Shiva and Nandi prayers.",
  },
  {
    id: "pournami-dec-23",
    name: "Pournami",
    weekday: "Wednesday",
    date: "2026-12-23",
    details:
      "Pournami, the full-moon day, is observed with prayer and worship including Satyanarayana Swamy Vratham.",
  },
  {
    id: "sankatahara-chadhurthi-dec-27",
    name: "Sankatahara Chadhurthi",
    weekday: "Sunday",
    date: "2026-12-27",
    details:
      "Sankatahara Chadhurthi is dedicated to Lord Ganesha, with devotees praying for relief from difficulties.",
  },
  {
    id: "sashti-dec-29",
    name: "Sashti",
    weekday: "Tuesday",
    date: "2026-12-29",
    details:
      "Sashti is observed in devotion to Lord Murugan, with prayers for strength, wellbeing, and protection.",
  },
  {
    id: "ashtami-dec-31",
    name: "Ashtami",
    weekday: "Thursday",
    date: "2026-12-31",
    details:
      "Ashtami and Pournami Tithis are considered auspicious for Lord Bhairavar. Worship on Ashtami is traditionally associated with seeking protection and relief from debts and disputes.",
  },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const FASTING_POOJA_IDS: Record<string, string> = {
  Ashtami: "rudrabhishekam",
  Ekadasi: "srinivasa-kalyanam",
  Pradosham: "rudrabhishekam",
  Sivarathri: "rudrabhishekam",
  Amaavasai: "navagraha-shanti-homam",
  Chadhurthi: "ganapathi-homam",
  Sashti: "subramanya-sarpa-dosha",
  Krithigai: "subramanya-sarpa-dosha",
  Pournami: "satyanarayana-vratham",
  "Sankatahara Chadhurthi": "ganapathi-homam",
};

function formatFastingDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}

function getFastingDateParts(date: string) {
  const parsedDate = new Date(`${date}T12:00:00Z`);
  return {
    day: new Intl.DateTimeFormat("en", {
      day: "2-digit",
      timeZone: "UTC",
    }).format(parsedDate),
    month: new Intl.DateTimeFormat("en", {
      month: "short",
      timeZone: "UTC",
    })
      .format(parsedDate)
      .toUpperCase(),
  };
}

function getFastingTempleSevas(day: FastingDay): FastingTempleSeva[] {
  const poojaId = FASTING_POOJA_IDS[day.name];
  if (!poojaId) {
    throw new Error(`Fasting day is missing its pooja mapping: ${day.name}`);
  }

  if (day.name === "Ashtami") {
    return [
      {
        id: "natarajar-chidambaram-bhairavar",
        name: "Natarajar Temple",
        location: "Chidambaram",
        deity: "Bhairavar",
        price: 250,
        poojaId,
      },
    ];
  }

  return TEMPLES.filter((temple) => temple.poojaIds.includes(poojaId)).map(
    (temple) => ({
      id: temple.id,
      name: temple.name,
      location: `${temple.location}, ${temple.nearestTown}`,
      deity: temple.deity,
      price: temple.price,
      poojaId,
    }),
  );
}

export default function FastingDaysDirectory() {
  const { addBooking } = useBooking();
  const [selectedMonth, setSelectedMonth] = useState<number | null>(11);
  const [selectedDay, setSelectedDay] = useState<FastingDay | null>(null);

  const visibleDays =
    selectedMonth === null
      ? FASTING_DAYS
      : FASTING_DAYS.filter(
          (day) => new Date(`${day.date}T12:00:00Z`).getUTCMonth() === selectedMonth,
        );
  const periodLabel =
    selectedMonth === null
      ? "Full year · 2026 · IST"
      : `${MONTH_NAMES[selectedMonth]} 2026 · IST`;

  const addFastingTempleSeva = (day: FastingDay, seva: FastingTempleSeva) => {
    const basePooja = POOJAS.find((pooja) => pooja.id === seva.poojaId);
    if (!basePooja) {
      throw new Error(`Fasting seva is missing its pooja data: ${seva.poojaId}`);
    }

    const temple = `${seva.name}, ${seva.location}`;
    addBooking(
      {
        ...basePooja,
        id: `fasting-${day.id}-${seva.id}`,
        title: `${day.name} Tithi Pooja — ${seva.name}`,
        temple,
        deity: seva.deity,
        category: `${day.name} Pooja`,
        price: seva.price,
        mrp: seva.price,
        discountLabel: "",
        duration: "Temple Pooja",
        description: day.details,
      },
      {
        selectedTemple: temple,
        poojaDate: formatFastingDate(day.date),
      },
    );
  };

  return (
    <div className="ep-fasting-calendar-page ep-fasting-redesign">
      <div className="ep-fasting-calendar-container ep-fasting-redesign-container">
        {selectedDay ? (
          <>
            <button
              type="button"
              className="ep-fasting-redesign-back"
              onClick={() => setSelectedDay(null)}
            >
              <ArrowLeft size={16} />
              Back to fasting calendar
            </button>

            <section className="ep-fasting-temple-results">
              <header className="ep-fasting-temple-results-header">
                <div>
                  <span className="ep-fasting-redesign-eyebrow">
                    Temple pooja directory
                  </span>
                  <h1>{selectedDay.name} temple offerings</h1>
                  <p>
                    Available temple poojas for {formatFastingDate(selectedDay.date)}.
                    Select a temple to add its pooja to your booking cart.
                  </p>
                </div>
                <span className="ep-fasting-temple-count">
                  {getFastingTempleSevas(selectedDay).length} temples
                </span>
              </header>

              <div className="ep-fasting-temple-grid">
                {getFastingTempleSevas(selectedDay).map((seva) => (
                  <article
                    className="ep-daily-list-row ep-fasting-temple-card"
                    key={seva.id}
                  >
                    <div className="ep-fasting-temple-card-content">
                      <h2>{seva.name}</h2>
                      <span className="ep-fasting-temple-deity">
                        Deity: {seva.deity}
                      </span>
                      <span className="ep-fasting-temple-location">
                        <MapPin size={14} />
                        {seva.location}
                      </span>
                      <span className="ep-daily-list-date-meta ep-fasting-temple-date">
                        {selectedDay.weekday} · {formatFastingDate(selectedDay.date)}
                      </span>
                    </div>
                    <div className="ep-daily-list-price-col ep-fasting-temple-price">
                      ₹ {seva.price.toFixed(2)}*
                    </div>
                    <div className="ep-daily-list-action-col">
                      <button
                        type="button"
                        className="ep-btn ep-btn-primary ep-btn-sm ep-daily-add-btn"
                        onClick={() => addFastingTempleSeva(selectedDay, seva)}
                      >
                        <span>Add to Pooja</span>
                        <ShoppingBag size={15} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="ep-fasting-selected-detail">
              <div className="ep-fasting-selected-date">
                <span>{getFastingDateParts(selectedDay.date).month}</span>
                <strong>{getFastingDateParts(selectedDay.date).day}</strong>
                <small>{selectedDay.weekday}</small>
              </div>
              <div>
                <span className="ep-fasting-redesign-eyebrow">
                  Observance details · 2026
                </span>
                <h2>{selectedDay.name} Tithi</h2>
                <p>{selectedDay.details}</p>
              </div>
            </section>
          </>
        ) : (
          <section className="ep-fasting-redesign-calendar">
            <div className="ep-fasting-redesign-calendar-panel">
              <div className="ep-fasting-redesign-month-heading">
                <div>
                  <span>Browse calendar</span>
                  <h2>Select a month</h2>
                </div>
                <span className="ep-fasting-redesign-period">{periodLabel}</span>
              </div>
              <div className="ep-fasting-redesign-months">
                <button
                  type="button"
                  className={`ep-fasting-redesign-month ${
                    selectedMonth === null ? "is-active" : ""
                  }`}
                  aria-pressed={selectedMonth === null}
                  onClick={() => setSelectedMonth(null)}
                >
                  <span>Full year</span>
                </button>
                {MONTHS.map((month, index) => (
                  <button
                    key={month}
                    type="button"
                    className={`ep-fasting-redesign-month ${
                      selectedMonth === index ? "is-active" : ""
                    }`}
                    aria-pressed={selectedMonth === index}
                    onClick={() => setSelectedMonth(index)}
                  >
                    <span>{month}</span>
                  </button>
                ))}
              </div>

              <header className="ep-fasting-redesign-schedule-header">
                <div>
                  <span>Observance schedule</span>
                  <h2>
                    {selectedMonth === null
                      ? "All fasting days"
                      : `${MONTH_NAMES[selectedMonth]} observances`}
                  </h2>
                  <p>
                    Select a date to view its significance and temple pooja details.
                  </p>
                </div>
                <div className="ep-fasting-redesign-count">
                  <strong>{visibleDays.length}</strong>
                  <span>
                    {visibleDays.length === 1 ? "observance" : "observances"}
                  </span>
                </div>
              </header>
              {visibleDays.length > 0 ? (
                <div className="ep-fasting-redesign-days">
                  {visibleDays.map((day) => {
                    return (
                      <button
                        key={day.id}
                        type="button"
                        className={`ep-daily-list-row ep-fasting-redesign-day ${
                          ["Ekadasi", "Pradosham", "Pournami", "Sashti", "Sivarathri"].includes(day.name)
                            ? "is-highlighted"
                            : ""
                        }`}
                        onClick={() => setSelectedDay(day)}
                      >
                        <span className="ep-fasting-redesign-content">
                          <strong>{day.name}</strong>
                          <span className="ep-fasting-redesign-category">
                            Hindu observance
                          </span>
                        </span>
                        <span className="ep-fasting-redesign-date-meta">
                          <strong>
                            {formatFastingDate(day.date)}
                          </strong>
                          <span>{day.weekday}</span>
                        </span>
                        <span className="ep-fasting-redesign-link">
                          Details <ArrowRight size={15} />
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="ep-fasting-redesign-empty">
                  <CalendarDays size={24} />
                  <h3>
                    No dates available for{" "}
                    {selectedMonth === null ? "2026" : MONTH_NAMES[selectedMonth]}
                  </h3>
                  <p>
                    Observance dates for this month are not available in the
                    current calendar.
                  </p>
                </div>
              )}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
