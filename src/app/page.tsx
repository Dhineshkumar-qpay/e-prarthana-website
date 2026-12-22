"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Flame,
  Heart,
  Landmark,
  ShieldCheck,
  Star,
  Sun,
  Truck,
  Video,
} from "lucide-react";
import { DEVOTEE_REVIEWS, POOJA_CATEGORIES } from "@/data/poojas";
import { TEMPLES } from "@/data/temples";
import { SACRED_EVENTS } from "@/data/sacredEvents";
import { YEARLY_POOJA_PACKAGES } from "@/data/yearlyPoojaPackages";
import { useBooking } from "@/context/BookingContext";
import TempleCard from "@/components/TempleCard";
import PanjangamWidget from "@/components/PanjangamWidget";
import type { CategoryIconName, Pooja } from "@/types";

interface PaymentOptionLogo {
  name: string;
  src: string;
}

const PAYMENT_ROW_LTR: PaymentOptionLogo[] = [
  { name: "VISA", src: "/images/payments/visa.svg" },
  { name: "Mastercard", src: "/images/payments/mastercard.svg" },
  { name: "RuPay", src: "/images/payments/rupay.svg" },
  { name: "UPI", src: "/images/payments/upi.svg" },
  { name: "Google Pay", src: "/images/payments/gpay.svg" },
  { name: "PhonePe", src: "/images/payments/phonepe.svg" },
];

const PAYMENT_ROW_RTL: PaymentOptionLogo[] = [
  { name: "Paytm", src: "/images/payments/paytm.svg" },
  { name: "NetBanking", src: "/images/payments/netbanking.svg" },
  { name: "American Express", src: "/images/payments/amex.svg" },
  { name: "BHIM UPI", src: "/images/payments/bhim.svg" },
  { name: "Diners Club", src: "/images/payments/diners.svg" },
  { name: "Razorpay", src: "/images/payments/razorpay.svg" },
];

interface SacredPackageCard {
  id: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  shortDescription: string;
  priceLabel: string;
  mrpLabel: string;
  featured?: boolean;
  pooja: Pooja;
}

const SACRED_PACKAGES: SacredPackageCard[] = [
  {
    id: "monthly-lakshmi-kubera-pooja",
    title: "Monthly Lakshmi Kubera Pooja",
    imageSrc: "/images/packages/lakshmi-kubera-pooja.jpg",
    imageAlt:
      "Lakshmi Kubera Pooja golden kalash, lotus flowers, and brass lamps",
    shortDescription:
      "Performed every Pournami and Friday with your family Gothram prayers for wealth, business prosperity, and blessed monthly Prasadam.",
    priceLabel: "₹1,200 / mo",
    mrpLabel: "₹1,600",
    featured: true,
    pooja: {
      id: "pkg-monthly-lakshmi-kubera",
      title: "Monthly Lakshmi Kubera Pooja & Kubera Yantra",
      temple: "Sri Mahalakshmi & Kubera Tradition Shrine",
      deity: "Goddess Mahalakshmi & Lord Kubera",
      category: "Daily Archana",
      tabGroup: "Festival Vrathams",
      price: 1200,
      mrp: 1600,
      discountLabel: "Save 25%",
      duration: "Monthly • Pournami & Friday",
      rating: 4.9,
      reviewsCount: 426,
      theme: "saffron",
      includes: [
        "Monthly Family Gothram & Nakshatram Pooja",
        "Sri Suktam, Kanakadhara & Kubera Mantra Archana",
        "Blessed Kubera Coin & Kumkum Prasadam Dispatch",
        "HD Ritual Video Clip Sent Every Month",
      ],
      description:
        "Performed every Pournami and Friday with your family Gothram prayers for wealth, business prosperity, and blessed monthly Prasadam.",
    },
  },
  ...YEARLY_POOJA_PACKAGES.map((yearlyPackage) => ({
    id: yearlyPackage.pooja.id,
    title: yearlyPackage.title,
    imageSrc: yearlyPackage.imageSrc,
    imageAlt: yearlyPackage.imageAlt,
    shortDescription: yearlyPackage.shortDescription,
    priceLabel: yearlyPackage.priceLabel,
    mrpLabel: yearlyPackage.mrpLabel,
    pooja: yearlyPackage.pooja,
  })),
];

interface HomeCategoryItem {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  href: string;
  imageSrc?: string;
  themeClass?: string;
  bookedLabel?: string;
  topTag?: string;
  shrineCountText?: string;
  ritualFocusText?: string;
  chips?: string[];
}

const FASTING_DAYS_CATEGORIES: HomeCategoryItem[] = [
  {
    id: "fasting-sashti-pooja",
    title: "Sashti Pooja",
    subtitle: "Lord Murugan • Shashti Tithi",
    href: "/temples?deity=Murugan",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS0X4GFRBZr5YBitT5RSQx4hn7AX3wLRV4SgLmPtmjAiYkexZS7x4zrqFs&s=10",
    themeClass: "ep-fasting-theme-gold",
  },
  {
    id: "fasting-sadhurthi-pooja",
    title: "Sadhurthi Pooja",
    subtitle: "Lord Ganesha • Sankashti Chaturthi",
    href: "/temples?deity=Ganesh",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs3M9PNxkMIHayqGHeEEgpM0cLb4sEQeCP8t2nQZHL-u1rt09IhnigGPNG&s=10",
    themeClass: "ep-fasting-theme-green",
  },
  {
    id: "fasting-pradosham-pooja",
    title: "Pradosham Pooja",
    subtitle: "Lord Shiva & Nandi • Trayodashi",
    href: "/temples?deity=Shiva",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHwt5Fg8nxhszEGLXyxkUtiG43iftQHxjfxVdkrUrR4E06SJPDjOPRqnQ&s=10",
    themeClass: "ep-fasting-theme-light",
  },
  {
    id: "fasting-ekadesi-pooja",
    title: "Ekadesi Pooja",
    subtitle: "Lord Vishnu • Ekadashi Tithi",
    href: "/temples?deity=Balaji",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-jww6h7LlTbv__cpMEm6AI5nZnu_QFfaJeWdR7AvSvUP9zn9NI6TojFgB&s=10",
    themeClass: "ep-fasting-theme-overlay",
  },
  {
    id: "fasting-pournami-pooja",
    title: "Pournami Pooja",
    subtitle: "Sri Satyanarayana & Devi • Full Moon",
    href: "/temples?deity=Satyanarayana",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbBXbOnt4SFxe9FpxnKZPnmS1Vce9e0VQRmtmf3DlIuEis8pukWoL72Us&s=10",
    themeClass: "ep-fasting-theme-blue",
  },
  {
    id: "fasting-krithigai-pooja",
    title: "Krithigai Pooja",
    subtitle: "Lord Karthikeya • Krittika Nakshatram",
    href: "/temples?deity=Murugan",
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJLD5DkTtlT4wZ2oCcj7oDmLngytLLvuq7VGUFigJd7Zbjsezfg80MUgw&s=10",
    themeClass: "ep-fasting-theme-red",
  },
  {
    id: "fasting-sivarathri",
    title: "Sivarathri",
    subtitle: "Maha & Masa Shivaratri • Nishita Kala",
    href: "/temples?deity=Shiva",
    imageSrc:
      "https://mir-s3-cdn-cf.behance.net/projects/404/b1f08d163996473.Y3JvcCwyMTYwLDE2ODksMCw0MTc.jpg",
    themeClass: "ep-fasting-theme-cream",
  },
];

const HOME_POOJA_CATEGORIES = POOJA_CATEGORIES.map((category) =>
  category.id === "Special Pooja"
    ? {
      ...category,
      id: "Fasting Days",
      name: "Fasting Days",
      count: FASTING_DAYS_CATEGORIES.length,
      icon: "Sun" as CategoryIconName,
      subtitle: "Sashti & Ekadashi Poojas",
      imageSrc:
        FASTING_DAYS_CATEGORIES[0].imageSrc || category.imageSrc,
    }
    : category,
);

const SPECIFIC_PURPOSE_CATEGORIES: HomeCategoryItem[] = [
  {
    id: "purpose-relief-doshams",
    title: "Get Relief from Doshams",
    subtitle:
      "Perform Navagraha, Rahu-Ketu & Kuja Dosha Shanti rituals with authentic Vedic prayers.",
    badge: "Dosha Shanti",
    bookedLabel: "Booked 420+ times",
    themeClass: "ep-purpose-tile-blue",
    href: "/specific-purpose/purpose-relief-doshams",
  },
  {
    id: "purpose-relief-loans-debts",
    title: "Get Relief from Loans and Debts",
    subtitle:
      "Invoke Rinamochana Angaraka & Narasimha blessings to clear financial burdens smoothly.",
    badge: "Rinamochana",
    bookedLabel: "Booked 310+ times",
    themeClass: "ep-purpose-tile-gold",
    href: "/specific-purpose/purpose-relief-loans-debts",
  },
  {
    id: "purpose-prosperity",
    title: "Pooja for Prosperity",
    subtitle:
      "Traditional Sri Suktam & Lakshmi Kubera Archana performed at revered Devi shrines.",
    badge: "Wealth & Grace",
    bookedLabel: "Booked 580+ times",
    themeClass: "ep-purpose-tile-red",
    href: "/specific-purpose/purpose-prosperity",
  },
  {
    id: "purpose-good-education",
    title: "To Get Good Education",
    subtitle:
      "Sacred Lakshmi Hayagriva & Vidya Saraswathi poojas for focus, wisdom, and exam success.",
    badge: "Vidya Buddhi",
    bookedLabel: "Booked 295+ times",
    themeClass: "ep-purpose-tile-green",
    href: "/specific-purpose/purpose-good-education",
  },
  {
    id: "purpose-achieve-trades",
    title: "To Achieve in All Trades",
    subtitle:
      "Book Karyasiddhi Ganapathi & Vyapara Vriddhi homam rituals for career and trade growth.",
    badge: "Business Growth",
    bookedLabel: "Booked 360+ times",
    themeClass: "ep-purpose-tile-cream",
    href: "/specific-purpose/purpose-achieve-trades",
  },
  {
    id: "purpose-health",
    title: "Pooja for Health",
    subtitle:
      "Maha Mrityunjaya Japam & Dhanvantari Pooja performed by Agama Pandits for longevity.",
    badge: "Ayur Arogya",
    bookedLabel: "Booked 490+ times",
    themeClass: "ep-purpose-tile-navy",
    href: "/specific-purpose/purpose-health",
  },
];

const POOJA_PACKAGE_CATEGORIES: HomeCategoryItem[] = [
  {
    id: "home-pkg-arupadai",
    title: "Arupadai Veedu Pooja Package",
    subtitle: "6 Sacred Abodes of Lord Murugan across Tamil Nadu shrines",
    badge: "6 Temples",
    topTag: "Top Circuit",
    shrineCountText: "6 Shrines",
    ritualFocusText: "Murugan Pooja",
    chips: ["Agama Priests", "Prasadam", "Tamil Nadu"],
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvgICeC-kZUxKtn7fSSS4mwo0zzEbxOBgftfnGOT0rwg&s=10",
    href: "/pooja-packages",
  },
  {
    id: "home-pkg-pancha-boodha",
    title: "Pancha Boodha Stala Pooja",
    subtitle: "5 Elemental Shiva Temples (Air, Earth, Fire, Sky, Water)",
    badge: "5 Temples",
    topTag: "Most Booked",
    shrineCountText: "5 Shrines",
    ritualFocusText: "Elemental Shiva",
    chips: ["5 Elements", "Prasadam", "Sacred Circuit"],
    imageSrc:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzABil71T72UzgShORc5wi1tfKhefRH54n_XWovXDEPUi4mX7SDjh88Z4&s=10",
    href: "/pooja-packages",
  },
  {
    id: "home-pkg-navagraha",
    title: "Navagraha Stala Pooja Package",
    subtitle: "9 Planetary Shrines Parihara Circuit for Peace & Prosperity",
    badge: "9 Temples",
    topTag: "Parihara Pick",
    shrineCountText: "9 Shrines",
    ritualFocusText: "Graha Shanti",
    chips: ["9 Planets", "Dosha Relief", "Prasadam"],
    imageSrc:
      "https://astropuja.com/media/catalog/product/cache/daa4c7cd3f8ba46b20b58f6eb1a66701/n/a/navagraha_pooja_-_creatives_2024_-_600_600px_2.jpg",
    href: "/pooja-packages",
  },
  {
    id: "home-pkg-shakthi-1",
    title: "Shakthi Pooja Package I",
    subtitle: "Madurai Meenakshi, Kamakshi & Abirami Shrines",
    badge: "Shakti Suite I",
    topTag: "Featured Suite",
    shrineCountText: "3 Shrines",
    ritualFocusText: "Devi Archana",
    imageSrc:
      "https://pujaabhishekam-crm.s3.ap-south-1.amazonaws.com/assets/01J826TC7SN54VEGY9YS1FRGFK.jpg",
    href: "/pooja-packages",
  },
  {
    id: "home-pkg-shakthi-2",
    title: "Shakthi Pooja Package II",
    subtitle: "Karpagambal, Akilandeswari & Mookambika Poojas",
    badge: "Shakti Suite II",
    topTag: "Sacred Choice",
    shrineCountText: "3 Shrines",
    ritualFocusText: "Shakti Pooja",
    imageSrc: "https://sonicnyc.com/wp-content/uploads/2018/01/download-29.jpg",
    href: "/pooja-packages",
  },
];

export default function HomePage() {
  const router = useRouter();
  const { setActivePoojaForModal, addBooking, setIsCartOpen } = useBooking();
  const [activeEventIndex, setActiveEventIndex] = useState<number>(0);
  const [isEventsPaused, setIsEventsPaused] = useState<boolean>(false);

  const featuredTemples = TEMPLES.slice(0, 3);
  const totalEvents = SACRED_EVENTS.length;
  const activeEvent = SACRED_EVENTS[activeEventIndex] ?? SACRED_EVENTS[0];

  useEffect(() => {
    if (totalEvents <= 1 || isEventsPaused) {
      return;
    }
    const timer = window.setInterval(() => {
      setActiveEventIndex((prev) => (prev + 1) % totalEvents);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [totalEvents, isEventsPaused]);

  const handlePrevEvent = () => {
    setActiveEventIndex((prev) => (prev - 1 + totalEvents) % totalEvents);
  };

  const handleNextEvent = () => {
    setActiveEventIndex((prev) => (prev + 1) % totalEvents);
  };

  return (
    <>
      <section className="ep-hero">
        <div className="ep-container ep-hero-stage">
          <div className="ep-hero-left-stage">
            <h1 className="ep-hero-title">
              Book Sacred Temple{" "}
              <span className="ep-hero-title-highlight">
                Poojas &amp; Events
              </span>{" "}
              Online
            </h1>

            <p className="ep-hero-desc">
              Perform personalized Gothram &amp; Nakshatram prayers across
              India’s revered shrines with HD ritual video &amp; blessed
              Prasadam delivered home.
            </p>

            <div className="ep-hero-cta-row">
              <Link href="/temples" className="ep-btn ep-hero-pill-btn">
                <span>Explore Temples</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <div className="ep-hero-trust-line">
              <Check size={14} className="ep-hero-trust-check" aria-hidden="true" />
              <span>
                Verified Temple Priests &bull; Pan-India Prasadam &bull;{" "}
              </span>
              <Link href="/panjangam" className="ep-hero-trust-link">
                Check Today’s Panjangam
              </Link>
            </div>
          </div>

          <div className="ep-hero-right-stage">
            <div className="ep-hero-visual-stage">
              <div className="ep-hero-visual-circle" aria-hidden="true" />
              <img
                src="https://media.istockphoto.com/id/1307831372/photo/browse-high-resolution-stock-images-of-lord-ganesha.jpg?s=612x612&w=0&k=20&c=ofTjQdTxrp1IR4GI3GFWshS7-mKxrjAZVIDbH9Ts7bI="
                alt="Devotee booking sacred temple poojas on E-Prarthana"
                className="ep-hero-visual-img"
              />

              <div className="ep-hero-float-card ep-hero-float-top">
                <div className="ep-hero-float-title">Temple Poojas</div>
                <div className="ep-hero-float-donut-row">
                  <div className="ep-hero-donut" aria-hidden="true" />
                  <div className="ep-hero-donut-legend">
                    <span>
                      <i className="ep-hero-dot-primary" /> 108+ Temples
                    </span>
                    <span>
                      <i className="ep-hero-dot-green" /> 100% Vedic
                    </span>
                    <span>
                      <i className="ep-hero-dot-gold" /> Live Video
                    </span>
                  </div>
                </div>
              </div>

              <div className="ep-hero-float-card ep-hero-float-bottom">
                <div className="ep-hero-float-stat-copy">
                  <span className="ep-hero-float-kicker">Poojas Completed</span>
                  <strong className="ep-hero-float-metric">50,000+</strong>
                  <span className="ep-hero-float-trend">★ 4.9 Devotee Rating</span>
                </div>
                <div className="ep-hero-mini-bars" aria-hidden="true">
                  <span className="ep-hero-bar-1" />
                  <span className="ep-hero-bar-2" />
                  <span className="ep-hero-bar-3" />
                  <span className="ep-hero-bar-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="ep-hero-events-band"
        aria-label="Upcoming sacred events"
        onMouseEnter={() => setIsEventsPaused(true)}
        onMouseLeave={() => setIsEventsPaused(false)}
      >
        <div className="ep-container ep-events-band-head">
          <div className="ep-events-band-title-row">
            <span className="ep-events-band-pill">
              <span aria-hidden="true" />
              Upcoming Sacred Events
            </span>
          </div>
        </div>

        <div className="ep-ct-container">
          <div className="ep-ct-grid" style={{ marginTop: "20px" }}>
            <div className="ep-ct-image-container">
              {SACRED_EVENTS.map((ev, index) => {
                const isCurrent = index === activeEventIndex;
                const isPrev =
                  (activeEventIndex - 1 + totalEvents) % totalEvents === index;
                const isNext = (activeEventIndex + 1) % totalEvents === index;
                const positionClass = isCurrent
                  ? "ep-ct-image-active"
                  : isPrev
                    ? "ep-ct-image-prev"
                    : isNext
                      ? "ep-ct-image-next"
                      : "ep-ct-image-back";

                return (
                  <button
                    key={ev.slug}
                    type="button"
                    className={`ep-ct-image ${positionClass}`}
                    onClick={() => setActiveEventIndex(index)}
                    aria-label={`View event ${ev.eventname}`}
                  >
                    <img
                      src={ev.eventimage}
                      alt={ev.eventname}
                      className="ep-ct-photo"
                    />
                  </button>
                );
              })}
            </div>

            <div className="ep-ct-content">
              <div key={activeEvent.slug} className="ep-ct-block-anim">
                <div className="ep-ct-status-pill">
                  <i aria-hidden="true" />
                  <span>Confirmed Festival &bull; {activeEvent.eventdate}</span>
                </div>
                <h3 className="ep-ct-name">{activeEvent.eventname}</h3>
                <p className="ep-ct-designation">
                  {activeEvent.deity} &bull; {activeEvent.packageTitle}
                </p>
                <p className="ep-ct-quote">{activeEvent.eventdescription}</p>
              </div>

              <div className="ep-ct-footer-row">
                <div className="ep-ct-arrows">
                  <button
                    type="button"
                    className="ep-ct-arrow-btn"
                    onClick={handlePrevEvent}
                    aria-label="Previous upcoming event"
                  >
                    <ArrowLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="ep-ct-arrow-btn"
                    onClick={handleNextEvent}
                    aria-label="Next upcoming event"
                  >
                    <ArrowRight size={18} />
                  </button>
                </div>

                <Link
                  href={`/events/${activeEvent.slug}`}
                  className="ep-btn ep-btn-primary ep-btn-sm"
                >
                  <span>Explore Event</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="ep-section-compact ep-category-gold-canvas">
        <div className="ep-container">
          <div className="ep-section-header-center">
            <span className="ep-category-eyebrow-pill">Sacred Categories</span>
            <h2 className="ep-section-title">
              Explore <span className="ep-title-accent">Pooja Services</span> by
              Tradition
            </h2>
          </div>

          <div className="ep-category-grid">
            {HOME_POOJA_CATEGORIES.map((cat, idx) => {
              const variantClass = [
                "ep-cat-variant-red",
                "ep-cat-variant-blue",
                "ep-cat-variant-green",
                "ep-cat-variant-red",
                "ep-cat-variant-blue",
              ][idx % 5];

              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`ep-category-card ${variantClass}`}
                  onClick={() => {
                    if (cat.id === "Pooja Packages") {
                      router.push("/pooja-packages");
                    } else if (cat.id === "Daily Pooja") {
                      router.push("/daily-pooja");
                    } else if (cat.id === "Specific Pooja") {
                      router.push("/specific-purpose");
                    } else if (cat.id === "Monthly Pooja") {
                      router.push("/monthly-pooja");
                    } else if (cat.id === "Fasting Days") {
                      router.push("/freebies/festivals");
                    } else {
                      router.push("/temples");
                    }
                  }}
                >
                  <span className="ep-category-ribbon" aria-hidden="true" />

                  <div className="ep-category-visual-frame">
                    <span className="ep-category-circle">
                      <img
                        src={cat.imageSrc}
                        alt={cat.name}
                        className="ep-category-circle-img"
                      />
                    </span>
                  </div>

                  <div className="ep-category-card-body">
                    <span className="ep-category-name">{cat.name}</span>
                    {cat.subtitle && (
                      <span className="ep-category-subtitle">
                        {cat.subtitle}
                      </span>
                    )}
                  </div>

                  <span className="ep-category-cta-bar">Explore Pooja</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ep-section ep-purpose-section">
        <div className="ep-container">
          <div className="ep-section-header">
            <div>
              <span className="ep-section-eyebrow">Specific Purpose Pooja</span>
              <h2 className="ep-section-title">
                Pooja Categories by{" "}
                <span className="ep-title-accent">Spiritual Purpose</span>
              </h2>
              <p className="ep-section-subtitle">
                Select a dedicated category for dosha nivarana, prosperity,
                education, career, or health.
              </p>
            </div>
            <Link
              href="/temples"
              className="ep-btn ep-btn-primary ep-btn-sm"
            >
              Explore Temples
            </Link>
          </div>

          <div className="ep-purpose-cards-grid">
            {SPECIFIC_PURPOSE_CATEGORIES.map((item, idx) => (
              <Link key={item.id} href={item.href} className="ep-purpose-card">
                <div className="ep-purpose-card-top">
                  <span
                    className={`ep-purpose-icon-wrap ${item.themeClass || ""}`}
                  >
                    {[<ShieldCheck size={24} />, <Flame size={24} />, <Sun size={24} />, <BookOpen size={24} />, <Landmark size={24} />, <Heart size={24} />][idx]}
                  </span>
                  <div className="ep-purpose-head-meta">
                    <h3 className="ep-purpose-card-title">{item.title}</h3>
                  </div>
                </div>

                <p className="ep-purpose-card-sub">{item.subtitle}</p>
                <div className="ep-purpose-card-foot">
                  <span className="ep-purpose-view-link" aria-hidden="true">
                    Explore <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ep-section ep-pkgcat-section">
        <div className="ep-container">
          <div className="ep-section-header">
            <div>
              <span className="ep-section-eyebrow">Sacred Temple Circuits</span>
              <h2 className="ep-section-title">
                Pooja <span className="ep-title-accent">Package</span>
              </h2>
              <p className="ep-section-subtitle">
                Explore curated multi-shrine archana circuits across South and
                North India.
              </p>
            </div>
            <Link
              href="/pooja-packages"
              className="ep-btn ep-btn-maroon ep-btn-sm"
            >
              <span>View All Packages</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="ep-pkgcat-grid">
            {POOJA_PACKAGE_CATEGORIES.map((item, idx) => {
              const isImmersive = idx >= 3;

              if (isImmersive) {
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className="ep-pkgcat-card ep-pkgcat-card-immersive"
                  >
                    {item.imageSrc && (
                      <img
                        src={item.imageSrc}
                        alt={item.title}
                        className="ep-pkgcat-immersive-img"
                        loading="lazy"
                      />
                    )}
                    <div className="ep-pkgcat-immersive-scrim" />

                    <div className="ep-pkgcat-immersive-body">
                      <h3 className="ep-pkgcat-immersive-title">
                        {item.title}
                      </h3>
                      <span className="ep-pkgcat-white-cta">
                        <span>View Package Details</span>
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                );
              }

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="ep-pkgcat-card ep-pkgcat-card-editorial"
                >
                  <div className="ep-pkgcat-editorial-media-wrap">
                    <div className="ep-pkgcat-media">
                      {item.imageSrc && (
                        <img
                          src={item.imageSrc}
                          alt={item.title}
                          className="ep-pkgcat-media-img"
                          loading="lazy"
                        />
                      )}
                    </div>
                  </div>

                  <div className="ep-pkgcat-card-body">
                    <h3 className="ep-pkgcat-card-title">{item.title}</h3>
                    <div className="ep-pkgcat-card-foot">
                      <span className="ep-pkgcat-pill-cta">
                        <span>View Package Details</span>
                        <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ep-section ep-fasting-section">
        <div className="ep-container">
          <div className="ep-section-header">
            <div>
              <h2 className="ep-section-title">
                <span className="ep-title-accent">Fasting Days</span> Pooja
              </h2>
              <p className="ep-section-subtitle">
                Explore auspicious Vrat &amp; Fasting Day categories observed
                across Indian temples.
              </p>
            </div>
            <Link
              href="/freebies/festivals"
              className="ep-btn ep-btn-outline ep-btn-sm"
            >
              View Festival Dates
            </Link>
          </div>

          <div className="ep-fasting-grid">
            {FASTING_DAYS_CATEGORIES.map((item, idx) => (
              <Link key={item.id} href={item.href} className="ep-fasting-card">
                <div className={`ep-fasting-media ${item.themeClass || ""}`}>
                  {item.imageSrc && (
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      className="ep-fasting-media-img"
                    />
                  )}
                </div>

                <div className="ep-fasting-card-content">
                  <h3 className="ep-fasting-title">{item.title}</h3>
                  <p className="ep-fasting-sub">{item.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ep-section ep-pkg-showcase-section">
        <div className="ep-container">
          <div className="ep-section-header-center">
            <h2 className="ep-section-title ep-pkg-section-title">
              Sacred Experiences &amp;{" "}
              <span className="ep-title-accent">Subscription Packages</span>
            </h2>
            <p className="ep-section-subtitle">
              Discover guided temple yatra journeys, monthly Lakshmi Kubera
              Poojas, and exclusive year-round family pooja packages.
            </p>
          </div>

          <div className="ep-pkg-showcase-grid">
            {SACRED_PACKAGES.map((pkg, idx) => {
              const cardThemeClass = [
                "ep-pkg-cb-blue",
                "ep-pkg-cb-gold",
                "ep-pkg-cb-white",
              ][idx % 3];

              const cornerLabel = [
                "Guided Yatra",
                "Most Popular",
                "Annual Pooja",
              ][idx % 3];
              const packageDetailHref =
                pkg.id === "monthly-lakshmi-kubera-pooja"
                  ? "/monthly-pooja/lakshmi-kubera"
                  : pkg.id === "yearly-pooja-package-i"
                    ? "/yearly-pooja/package-i"
                    : pkg.id === "yearly-pooja-package-ii"
                      ? "/yearly-pooja/package-ii"
                      : null;
              const packageCardBody = (
                <>
                  <span className="ep-pkg-cb-badge">{cornerLabel}</span>

                  <div className="ep-pkg-cb-avatar-wrap">
                    <img
                      src={pkg.imageSrc}
                      alt={pkg.imageAlt}
                      className="ep-pkg-cb-avatar"
                    />
                  </div>

                  <div className="ep-package-kicker">{pkg.pooja.deity}</div>
                  <h3 className="ep-package-name">{pkg.title}</h3>
                  <p className="ep-package-short-desc">{pkg.shortDescription}</p>
                  <div className="ep-pkg-cb-price">
                    {pkg.priceLabel} • {pkg.pooja.discountLabel}
                  </div>
                </>
              );

              return (
                <article
                  key={pkg.id}
                  className={`ep-package-card ${cardThemeClass}`}
                >
                  <div className="ep-pkg-cb-body">{packageCardBody}</div>
                  {packageDetailHref && (
                    <Link
                      href={packageDetailHref}
                      className="ep-package-card-link-overlay"
                      aria-label={`View details for ${pkg.title}`}
                    />
                  )}

                  <div className="ep-pkg-cb-actions">
                    <button
                      type="button"
                      className="ep-pkg-cb-action-btn"
                      onClick={() => {
                        if (pkg.id === "monthly-lakshmi-kubera-pooja") {
                          router.push("/monthly-pooja/lakshmi-kubera");
                          return;
                        }
                        if (pkg.id === "yearly-pooja-package-i") {
                          router.push("/yearly-pooja/package-i");
                          return;
                        }
                        if (pkg.id === "yearly-pooja-package-ii") {
                          router.push("/yearly-pooja/package-ii");
                          return;
                        }
                        setActivePoojaForModal(pkg.pooja);
                      }}
                    >
                      View Details
                    </button>
                    <button
                      type="button"
                      className="ep-pkg-cb-action-btn"
                      onClick={() => {
                        addBooking(pkg.pooja);
                        setIsCartOpen(false);
                        router.push('/cart');
                      }}
                    >
                      + Quick Add
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ep-section ep-featured-temples-section">
        <div className="ep-container">
          <div className="ep-section-header">
            <div>
              <h2 className="ep-section-title">
                Featured{" "}
                <span className="ep-title-accent">Partnered Temples</span>
              </h2>
              <p className="ep-section-subtitle">
                Explore darshan timings, temple heritage, and book authentic
                poojas directly in your family’s name.
              </p>
            </div>
            <Link href="/temples" className="ep-btn ep-btn-maroon ep-btn-sm">
              Explore All Temples
            </Link>
          </div>

          <div className="ep-grid-3">
            {featuredTemples.map((temple) => (
              <TempleCard key={temple.id} temple={temple} />
            ))}
          </div>
        </div>
      </section>

      <section className="ep-section ep-saas-section-canvas">
        <div className="ep-container">
          <div className="ep-section-header-center">
            <h2 className="ep-section-title">
              Daily <span className="ep-title-accent">Panjangam</span> &amp;
              Shubha Muhurat
            </h2>
            <p className="ep-section-subtitle">
              Check today’s Tithi, Nakshatram, Rahu Kalam, Yamagandam, and
              Abhijit Muhurat in a clean live schedule view.
            </p>
            <div className="ep-saas-top-cta-row">
              <Link
                href="/panjangam"
                className="ep-btn ep-btn-outline ep-btn-sm"
              >
                Full Almanac Register
              </Link>
              <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
                Explore Temples
              </Link>
            </div>
          </div>

          <PanjangamWidget compact />
        </div>
      </section>

      <section className="ep-section ep-saas-trust-section">
        <div className="ep-container">
          <div className="ep-section-header-center">
            <h2 className="ep-section-title">
              Why <span className="ep-title-accent">Devotees Trust</span>{" "}
              E-Prarthana
            </h2>
            <p className="ep-section-subtitle">
              Your Pooja deserves devotion, clarity, and authentic Vedic
              guidance.
            </p>
          </div>

          <div className="ep-trust-grid">
            <div className="ep-trust-card">
              <div className="ep-trust-icon ep-trust-icon-red">
                <Award size={20} />
              </div>
              <h3 className="ep-trust-title">Verified Vedic Pandits</h3>
              <p className="ep-trust-desc">
                Agama &amp; Veda-trained temple priests performing authentic
                temple rituals.
              </p>
            </div>

            <div className="ep-trust-card">
              <div className="ep-trust-icon ep-trust-icon-blue">
                <Video size={20} />
              </div>
              <h3 className="ep-trust-title">HD Ritual Video</h3>
              <p className="ep-trust-desc">
                Receive personalized video clips chanting your family Gothram
                &amp; Nakshatram.
              </p>
            </div>

            <div className="ep-trust-card">
              <div className="ep-trust-icon ep-trust-icon-green">
                <Truck size={20} />
              </div>
              <h3 className="ep-trust-title">Sacred Prasadam Delivery</h3>
              <p className="ep-trust-desc">
                Fast &amp; reliable courier dispatch of blessed Vibhuti, Kumkum
                &amp; Raksha.
              </p>
            </div>

            <div className="ep-trust-card">
              <div className="ep-trust-icon ep-trust-icon-gold">
                <ShieldCheck size={20} />
              </div>
              <h3 className="ep-trust-title">100% Secure Payment</h3>
              <p className="ep-trust-desc">
                Transparent Dakshina pricing with UPI, cards, and instant
                WhatsApp support.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-section-header-center">
            <span className="ep-section-eyebrow">5-Star Devotee Feedback</span>
            <h2 className="ep-section-title">
              What Our <span className="ep-title-accent">Devotees</span> Say
            </h2>
            <p className="ep-section-subtitle">
              Hear from families across India and worldwide booking temple
              rituals with E-Prarthana.
            </p>
          </div>

          <div className="ep-grid-4">
            {DEVOTEE_REVIEWS.map((rev, idx) => {
              const avatarVariant = [
                "ep-review-avatar-blue",
                "ep-review-avatar-red",
                "ep-review-avatar-green",
                "ep-review-avatar-gold",
              ][idx % 4];

              return (
                <article key={rev.id} className="ep-review-card">
                  <div className="ep-stars">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                  </div>
                  <p className="ep-review-text">“{rev.text}”</p>
                  <div className="ep-review-author-row">
                    <span
                      className={`ep-review-avatar-dot ${avatarVariant}`}
                      aria-hidden="true"
                    >
                      {rev.author.charAt(0)}
                    </span>
                    <div>
                      <div className="ep-review-author">{rev.author}</div>
                      <div className="ep-review-meta">
                        {rev.location} • {rev.pooja}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="ep-saas-cta-banner">
            <h2 className="ep-saas-cta-title">
              Ready to Begin Your{" "}
              <span className="ep-title-accent">Sacred Temple Pooja?</span>
            </h2>
            <p className="ep-saas-cta-sub">
              Join thousands of devotee families simplifying authentic Vedic
              pooja bookings, daily Panchangam checks, and pan-India Prasadam
              delivery.
            </p>
            <div className="ep-saas-top-cta-row">
              <Link
                href="/panjangam"
                className="ep-btn ep-btn-outline ep-btn-sm"
              >
                Open Full Panjangam
              </Link>
              <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
                Explore All Temples
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="ep-section-compact ep-section-soft">
        <div className="ep-container">
          <div className="ep-section-header-center">
            <span className="ep-section-eyebrow">
              Trusted Checkout Gateways
            </span>
            <h2 className="ep-section-title">
              We Support <span className="ep-title-accent">Secure Payment</span>{" "}
              Options
            </h2>
            <p className="ep-section-subtitle">
              Fast, encrypted, and convenient payment methods across cards, UPI
              apps, and NetBanking.
            </p>
          </div>

          <div className="ep-pay-slider-rows">
            <div
              className="ep-pay-marquee-wrap"
              aria-label="Payment options row left to right"
            >
              <div className="ep-pay-track ep-pay-track-ltr">
                {[...PAYMENT_ROW_LTR, ...PAYMENT_ROW_LTR].map((option, idx) => (
                  <div
                    key={`ltr-${option.name}-${idx}`}
                    className="ep-pay-logo-card"
                  >
                    <img
                      src={option.src}
                      alt={option.name}
                      className="ep-pay-logo-img"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div
              className="ep-pay-marquee-wrap"
              aria-label="Payment options row right to left"
            >
              <div className="ep-pay-track ep-pay-track-rtl">
                {[...PAYMENT_ROW_RTL, ...PAYMENT_ROW_RTL].map((option, idx) => (
                  <div
                    key={`rtl-${option.name}-${idx}`}
                    className="ep-pay-logo-card"
                  >
                    <img
                      src={option.src}
                      alt={option.name}
                      className="ep-pay-logo-img"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
