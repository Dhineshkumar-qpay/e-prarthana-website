"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Landmark, MapPin, ShoppingBag, X } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { POOJAS } from "@/data/poojas";
import { SPECIFIC_PURPOSE_CATEGORIES, type SpecificPurposeCategory } from "@/data/specificPurposes";
import { TEMPLES } from "@/data/temples";
import type { Pooja, Temple } from "@/types";

interface PurposeListing {
  category: SpecificPurposeCategory;
  temple?: Temple;
  templeName: string;
  location: string;
  sevas: PurposeSeva[];
}

interface PurposeSeva {
  pooja: Pooja;
  temple?: Temple;
  templeName: string;
  location: string;
  description: string;
}

function getPurposeSevas(category: SpecificPurposeCategory): PurposeSeva[] {
  return category.poojaIds.flatMap((poojaId, index): PurposeSeva[] => {
    const pooja = POOJAS.find((item) => item.id === poojaId);
    if (!pooja) {
      return [];
    }

    const temples = TEMPLES.filter((item) => item.poojaIds.includes(pooja.id));
    if (temples.length > 0) {
      return temples.map((temple) => ({
        pooja,
        temple,
        templeName: temple.name,
        location: temple.location,
        description:
          index === 0 && category.templeDescription
            ? category.templeDescription
            : temple.description,
      }));
    }

    return [
      {
        pooja,
        temple: undefined,
        templeName:
          index === 0 && category.templeName
            ? category.templeName
            : pooja.temple.split(",")[0].trim(),
        location:
          index === 0 && category.location
            ? category.location
            : pooja.temple.split(",").slice(1).join(",").trim() ||
              "Temple location details available on request",
        description:
          index === 0 && category.templeDescription
            ? category.templeDescription
            : pooja.description,
      },
    ];
  });
}

function getPurposeListings(): PurposeListing[] {
  return SPECIFIC_PURPOSE_CATEGORIES.flatMap((category) => {
    const pooja = POOJAS.find((item) => item.id === category.poojaIds[0]);
    if (!pooja) {
      return [];
    }

    const relatedTemples = TEMPLES.filter((item) =>
      item.poojaIds.includes(pooja.id),
    );
    const templeName = category.templeName ??
      relatedTemples[0]?.name ??
      pooja.temple.split(",")[0].trim();
    const temple =
      relatedTemples.find(
        (item) => item.name.toLowerCase() === templeName.toLowerCase(),
      ) ?? (category.templeName ? undefined : relatedTemples[0]);
    const location =
      category.location ??
      temple?.location ??
      (pooja.temple.split(",").slice(1).join(",").trim() ||
        "Temple location details available on request");

    return [
      {
        category,
        temple,
        templeName,
        location,
        sevas: getPurposeSevas(category),
      },
    ];
  });
}

export default function SpecificPurposeDirectory() {
  const router = useRouter();
  const { addBooking, setIsCartOpen } = useBooking();
  const [selectedListing, setSelectedListing] = useState<PurposeListing | null>(
    null,
  );
  const listings = getPurposeListings();

  useEffect(() => {
    if (!selectedListing) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedListing(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedListing]);

  const addTempleSevaToCart = (seva: PurposeSeva) => {
    if (!selectedListing) {
      return;
    }

    const temple = `${seva.templeName}, ${seva.location}`;
    const templeSuffix =
      seva.temple?.id ??
      seva.templeName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    addBooking(
      {
        ...seva.pooja,
        id: `${seva.pooja.id}-at-${templeSuffix}`,
        temple,
      },
      {
        selectedTemple: temple,
        devoteeName: "Family Devotee",
        gothram: "To be confirmed",
        nakshatram: "Don't Know",
      },
    );
    setSelectedListing(null);
    setIsCartOpen(false);
    router.push("/cart");
  };

  return (
    <main className="ep-purpose-directory-page">
      <div className="ep-purpose-directory-container">
        <Link href="/" className="ep-purpose-list-back">
          <ArrowLeft size={16} />
          Back to home
        </Link>
        <section
          className="ep-purpose-directory-section"
          aria-labelledby="ep-purpose-directory-section-title"
        >
          <div className="ep-purpose-directory-section-heading">
            <div>
              <span>Find the right pooja</span>
              <h2 id="ep-purpose-directory-section-title">
                Explore by spiritual purpose
              </h2>
            </div>
            <span className="ep-purpose-directory-section-count">
              {listings.length} categories
            </span>
          </div>

          <div className="ep-purpose-directory-cards">
            {listings.map((listing, index) => (
              <article
                className="ep-purpose-directory-card"
                key={listing.category.slug}
              >
                <div className="ep-purpose-directory-image">
                  {listing.temple?.imageSrc ? (
                    <img
                      src={listing.temple.imageSrc}
                      alt={`${listing.templeName} temple`}
                    />
                  ) : (
                    <Landmark size={42} aria-hidden="true" />
                  )}
                  <span className="ep-purpose-directory-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="ep-purpose-directory-card-copy">
                  <span className="ep-purpose-directory-card-kicker">
                    Spiritual purpose
                  </span>
                  <h3>{listing.category.title}</h3>
                  <p>{listing.category.description}</p>
                  <div className="ep-purpose-directory-temple">
                    <MapPin size={15} />
                    <span>{listing.templeName}</span>
                  </div>
                  <div className="ep-purpose-directory-card-footer">
                    <span className="ep-purpose-directory-seva-count">
                      {listing.sevas.length}{" "}
                      {listing.sevas.length === 1 ? "temple pooja" : "temple poojas"}
                    </span>
                    <button
                      type="button"
                      className="ep-purpose-directory-details"
                      onClick={() => setSelectedListing(listing)}
                      aria-label={`Explore temple poojas for ${listing.category.title}`}
                    >
                      Explore poojas
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>

      {selectedListing && (
        <div className="ep-purpose-drawer-layer">
          <button
            type="button"
            className="ep-purpose-drawer-backdrop"
            onClick={() => setSelectedListing(null)}
            aria-label="Close temple details"
          />
          <aside
            className="ep-purpose-drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ep-purpose-drawer-title"
          >
            <header className="ep-purpose-drawer-header">
              <div>
                <span>Specific Purpose Pooja</span>
                <h2 id="ep-purpose-drawer-title">
                  {selectedListing.category.title}
                </h2>
                <p>{selectedListing.sevas.length} temple poojas to explore</p>
              </div>
              <button
                type="button"
                className="ep-purpose-drawer-close"
                onClick={() => setSelectedListing(null)}
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </header>

            <div className="ep-purpose-drawer-content">
              <p className="ep-purpose-drawer-intro">
                Choose a temple below to review its details and add the pooja to
                your cart.
              </p>
              <div className="ep-purpose-drawer-sevas">
                {selectedListing.sevas.map((seva) => (
                  <article
                    className="ep-purpose-drawer-seva"
                    key={`${seva.pooja.id}-${seva.temple?.id ?? seva.templeName}`}
                  >
                    {seva.temple?.imageSrc ? (
                      <img
                        src={seva.temple.imageSrc}
                        alt={`${seva.templeName} temple`}
                        className="ep-purpose-drawer-seva-image"
                      />
                    ) : (
                      <div className="ep-purpose-drawer-seva-image ep-purpose-drawer-image-placeholder">
                        <Landmark size={35} aria-hidden="true" />
                      </div>
                    )}
                    <div className="ep-purpose-drawer-seva-copy">
                      <h3>{seva.templeName}</h3>
                      <span>{seva.pooja.title}</span>
                      <p>{seva.description}</p>
                      <div className="ep-purpose-drawer-seva-location">
                        <MapPin size={15} />
                        {seva.location}
                      </div>
                    </div>
                    <footer className="ep-purpose-drawer-seva-footer">
                      <strong>
                        ₹{seva.pooja.price.toLocaleString("en-IN")}
                      </strong>
                      <button
                        type="button"
                        className="ep-purpose-drawer-book"
                        onClick={() => addTempleSevaToCart(seva)}
                      >
                        <ShoppingBag size={16} />
                        Add to Cart
                      </button>
                    </footer>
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
