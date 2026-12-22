"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Landmark,
  MapPin,
  ShoppingBag,
  X,
} from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { MONTHLY_POOJAS, type MonthlyPoojaItem, type MonthlyPoojaTemple } from "@/data/monthlyPoojas";
import { POOJAS } from "@/data/poojas";

export default function MonthlyPoojaDirectory() {
  const router = useRouter();
  const { addBooking, setIsCartOpen } = useBooking();
  const [selectedPooja, setSelectedPooja] = useState<MonthlyPoojaItem | null>(
    null,
  );

  useEffect(() => {
    if (!selectedPooja) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPooja(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedPooja]);

  const addTemplePoojaToCart = (
    pooja: MonthlyPoojaItem,
    temple: MonthlyPoojaTemple,
  ) => {
    const basePooja = POOJAS.find((item) => item.id === pooja.poojaId);
    if (!basePooja) {
      throw new Error(`Monthly pooja is missing its booking data: ${pooja.id}`);
    }

    const selectedTemple = `${temple.name}, ${temple.location}`;
    addBooking(
      {
        ...basePooja,
        id: `monthly-${pooja.id}-${temple.id}`,
        title: `${pooja.title} — ${temple.name}`,
        temple: selectedTemple,
        deity: temple.deity,
        category: "Monthly Pooja",
        sacredCategory: "Monthly Pooja",
        price: temple.price,
        mrp: temple.price,
        description: pooja.details,
      },
      {
        selectedTemple,
        devoteeName: "Family Devotee",
        gothram: "To be confirmed",
        nakshatram: "Don't Know",
      },
    );
    setSelectedPooja(null);
    setIsCartOpen(false);
    router.push("/cart");
  };

  return (
    <main className="ep-monthly-page">
      <div className="ep-monthly-container">
        <Link href="/" className="ep-monthly-back">
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <section
          className="ep-monthly-list-section"
          aria-labelledby="ep-monthly-list-title"
        >
          <div className="ep-monthly-list-heading">
            <div>
              <span>Event &amp; Temple Details</span>
              <h2 id="ep-monthly-list-title">
                Choose a monthly observance
              </h2>
            </div>
            <span className="ep-monthly-count">
              {MONTHLY_POOJAS.length} observances
            </span>
          </div>

          <div className="ep-monthly-list">
            {MONTHLY_POOJAS.map((pooja, index) => (
              <article className="ep-monthly-list-card" key={pooja.id}>
                <div className="ep-monthly-card-top">
                  <span className="ep-monthly-list-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ep-monthly-card-icon" aria-hidden="true">
                    <CalendarDays size={20} />
                  </span>
                </div>
                <div className="ep-monthly-list-copy">
                  <span className="ep-monthly-card-kicker">
                    Monthly observance
                  </span>
                  <h3>{pooja.title}</h3>
                  <p>{pooja.description}</p>
                </div>
                <button
                  type="button"
                  className="ep-monthly-more"
                  onClick={() => setSelectedPooja(pooja)}
                  aria-label={`More details about ${pooja.title}`}
                >
                  Explore temple poojas
                  <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
        </section>
      </div>

      {selectedPooja && (
        <div className="ep-monthly-drawer-layer">
          <button
            type="button"
            className="ep-monthly-drawer-backdrop"
            onClick={() => setSelectedPooja(null)}
            aria-label="Close monthly pooja details"
          />
          <aside
            className="ep-monthly-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ep-monthly-drawer-title"
          >
            <header className="ep-monthly-drawer-header">
              <div>
                <span>Home &nbsp;›&nbsp; Pooja &nbsp;›&nbsp; Monthly Pooja</span>
                <h2 id="ep-monthly-drawer-title">{selectedPooja.title}</h2>
                <p>{selectedPooja.details}</p>
              </div>
              <button
                type="button"
                className="ep-monthly-drawer-close"
                onClick={() => setSelectedPooja(null)}
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </header>

            <div className="ep-monthly-drawer-content">
              <div className="ep-monthly-temples-heading">
                <div>
                  <span>Temple Poojas</span>
                  <h3>Pooja for {selectedPooja.title.replace(/ Pooja$/, "")}</h3>
                </div>
                <span>{selectedPooja.temples.length} temples</span>
              </div>

              <div className="ep-monthly-temple-list">
                {selectedPooja.temples.map((temple) => (
                  <article
                    className="ep-monthly-temple-card"
                    key={temple.id}
                  >
                    {temple.imageSrc ? (
                      <img src={temple.imageSrc} alt={temple.name} />
                    ) : (
                      <div className="ep-monthly-temple-image-placeholder">
                        <Landmark size={32} aria-hidden="true" />
                      </div>
                    )}
                    <div className="ep-monthly-temple-copy">
                      <h4>{temple.name}</h4>
                      <span className="ep-monthly-temple-deity">
                        Deity: {temple.deity}
                      </span>
                      <p>{temple.description}</p>
                      <span className="ep-monthly-temple-location">
                        <MapPin size={14} />
                        {temple.location}
                      </span>
                    </div>
                    <div className="ep-monthly-temple-booking">
                      <span>
                        <CalendarDays size={14} />
                        Next auspicious date
                      </span>
                      <strong>₹{temple.price.toFixed(2)}</strong>
                      <button
                        type="button"
                        onClick={() => addTemplePoojaToCart(selectedPooja, temple)}
                      >
                        <ShoppingBag size={15} />
                        Add to Pooja
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
