"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Landmark, MapPin, ShoppingBag } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { POOJAS } from "@/data/poojas";
import { TEMPLES } from "@/data/temples";
import type { SpecificPurposeCategory } from "@/data/specificPurposes";
import type { Pooja } from "@/types";

interface SpecificPurposeTempleListProps {
  category: SpecificPurposeCategory;
}

export default function SpecificPurposeTempleList({
  category,
}: SpecificPurposeTempleListProps) {
  const router = useRouter();
  const { addBooking, setIsCartOpen } = useBooking();
  const poojas = category.poojaIds
    .map((id) => POOJAS.find((pooja) => pooja.id === id))
    .filter((pooja): pooja is Pooja => Boolean(pooja));

  const addPoojaToCart = (pooja: Pooja) => {
    const temple = TEMPLES.find((item) => item.poojaIds.includes(pooja.id));
    const usesCategoryTemple = category.poojaIds[0] === pooja.id;
    const templeName =
      (usesCategoryTemple ? category.templeName : undefined) ??
      temple?.name ??
      pooja.temple.split(",")[0].trim();
    const location =
      (usesCategoryTemple ? category.location : undefined) ??
      temple?.nearestTown ??
      (pooja.id === "swarnakarshana-bhairava-pooja"
        ? "Chidambaram"
        : temple?.district ?? "Temple pooja");

    addBooking(
      {
        ...pooja,
        temple: `${templeName}, ${location}`,
      },
      {
        selectedTemple: `${templeName}, ${location}`,
        devoteeName: "Family Devotee",
        gothram: "To be confirmed",
        nakshatram: "Don't Know",
      },
    );
    setIsCartOpen(false);
    router.push("/cart");
  };

  return (
    <div className="ep-purpose-list-page">
      <div className="ep-purpose-list-container">
        <Link href="/" className="ep-purpose-list-back">
          <ArrowLeft size={16} />
          Back to home
        </Link>

        <header className="ep-purpose-list-header">
          <span>Specific Purpose Pooja</span>
          <h1>{category.title}</h1>
          <p>{category.description}</p>
        </header>

        <div className="ep-purpose-offerings">
          {poojas.map((pooja, index) => {
            const temple = TEMPLES.find((item) =>
              item.poojaIds.includes(pooja.id),
            );
            const usesCategoryTemple = category.poojaIds[0] === pooja.id;
            const templeName =
              (usesCategoryTemple ? category.templeName : undefined) ??
              temple?.name ??
              pooja.temple.split(",")[0].trim();
            const location =
              (usesCategoryTemple ? category.location : undefined) ??
              temple?.nearestTown ??
              (pooja.id === "swarnakarshana-bhairava-pooja"
                ? "Chidambaram"
                : temple?.district ?? "Temple pooja");

            return (
              <article className="ep-purpose-offering-card" key={pooja.id}>
                <div className="ep-purpose-offering-title">
                  <span>{index + 1}.</span>
                  <h2>{templeName}</h2>
                </div>
                <div className="ep-purpose-offering-content">
                  <div className="ep-purpose-offering-image">
                    {temple?.imageSrc ? (
                      <img src={temple.imageSrc} alt={templeName} />
                    ) : (
                      <Landmark size={38} aria-hidden="true" />
                    )}
                  </div>
                  <div className="ep-purpose-offering-description">
                    <h3>{pooja.title}</h3>
                    <p>{pooja.description}</p>
                  </div>
                  <div className="ep-purpose-offering-price">
                    <span>Pooja Dakshina</span>
                    <strong>₹{pooja.price.toLocaleString("en-IN")}</strong>
                  </div>
                </div>
                <div className="ep-purpose-offering-footer">
                  <span>
                    <MapPin size={16} />
                    Location: {location}
                  </span>
                  <button
                    type="button"
                    className="ep-purpose-offering-add"
                    onClick={() => addPoojaToCart(pooja)}
                  >
                    <ShoppingBag size={16} />
                    Add to Cart
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
