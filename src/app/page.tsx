"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Droplets,
  Flame,
  Gift,
  Heart,
  Home as HomeIcon,
  Landmark,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  Truck,
  Video,
} from "lucide-react";
import { DEVOTEE_REVIEWS, POOJA_CATEGORIES } from "@/data/poojas";
import { TEMPLES } from "@/data/temples";
import { SACRED_EVENTS } from "@/data/sacredEvents";
import { useBooking } from "@/context/BookingContext";
import TempleCard from "@/components/TempleCard";
import PanjangamWidget from "@/components/PanjangamWidget";
import type { CategoryIconName, Pooja } from "@/types";

interface HeroSlide {
  id: string;
  bgClass: string;
  badge: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  desc: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
}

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

const HERO_EVENTS = SACRED_EVENTS;

const getEventDateParts = (value: string) => {
  const [month, dayWithComma] = value.split(" ");
  return {
    month: month?.toUpperCase() ?? "",
    day: dayWithComma?.replace(",", "") ?? "",
  };
};

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    bgClass: "ep-hero-bg-maroon",
    badge: "Authentic Vedic Sankalpam • Pan-India Temples",
    titlePrefix: "Book Sacred Temple ",
    titleHighlight: "Poojas & Homams",
    titleSuffix: " Online",
    desc: "Perform personalized Gothram & Nakshatram Sankalpam across India’s revered shrines with HD ritual video & blessed Prasadam delivered home.",
    ctaLabel: "Explore Pooja Bookings",
    ctaHref: "/poojas",
    secondaryLabel: "Check Today’s Panjangam",
    secondaryHref: "/panjangam",
  },
  {
    id: "slide-2",
    bgClass: "ep-hero-bg-saffron",
    badge: "Mandala & Margazhi Auspicious Season",
    titlePrefix: "Special ",
    titleHighlight: "Gruhapravesham & Navagraha",
    titleSuffix: " Homam Kits",
    desc: "Complete Vedic Pandit coordination, 38-item pure Samagri kit, and Panchangam-verified Muhurat selection for your family milestones.",
    ctaLabel: "Book Homam Sevas",
    ctaHref: "/poojas?category=Ganapathi+Homam",
    secondaryLabel: "Browse Sacred Temples",
    secondaryHref: "/temples",
  },
  {
    id: "slide-3",
    bgClass: "ep-hero-bg-royal",
    badge: "Live Daily Panjangam & Muhurat Guide",
    titlePrefix: "Plan Every Ritual by ",
    titleHighlight: "Tithi, Nakshatram & Hora",
    titleSuffix: "",
    desc: "Check Rahu Kalam, Yamagandam, Abhijit Muhurat, and upcoming Ekadashi & Pradosham days before booking your temple seva.",
    ctaLabel: "Open Full Panjangam",
    ctaHref: "/panjangam",
    secondaryLabel: "Explore Temples",
    secondaryHref: "/temples",
  },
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
    id: "religious-tour",
    title: "Religious Tour",
    imageSrc: "/images/packages/religious-tour.jpg",
    imageAlt: "South Indian temple gopuram sunrise pilgrimage tour",
    shortDescription:
      "Guided multi-temple spiritual yatra covering Divya Desam, Jyotirlinga, and Navagraha shrines with darshan assistance and satvik stay.",
    priceLabel: "₹12,500",
    mrpLabel: "₹15,000",
    pooja: {
      id: "pkg-religious-tour",
      title: "Sacred South & North India Religious Tour Package",
      temple: "Divya Desam, Jyotirlinga & Navagraha Circuit",
      deity: "Multi-Temple Darshan & Yatra",
      category: "Temple Prasadam",
      tabGroup: "Temple Sevas",
      price: 12500,
      mrp: 15000,
      discountLabel: "Save 17%",
      duration: "5 Days / 4 Nights • Guided Yatra",
      rating: 4.9,
      reviewsCount: 184,
      theme: "maroon",
      includes: [
        "Guided Temple Darshan & Archana Assistance",
        "Comfortable AC Travel & Clean Devotee Stay",
        "Pure Satvik Meals & Temple History Briefing",
        "Dedicated E-Prarthana Yatra Coordinator",
      ],
      description:
        "Guided multi-temple spiritual yatra covering Divya Desam, Jyotirlinga, and Navagraha shrines with darshan assistance and satvik stay.",
    },
  },
  {
    id: "monthly-lakshmi-kubera-pooja",
    title: "Monthly Lakshmi Kubera Pooja",
    imageSrc: "/images/packages/lakshmi-kubera-pooja.jpg",
    imageAlt:
      "Lakshmi Kubera Pooja golden kalash, lotus flowers, and brass lamps",
    shortDescription:
      "Performed every Pournami and Friday with your family Gothram Sankalpam for wealth, business prosperity, and blessed monthly Prasadam.",
    priceLabel: "₹1,200 / mo",
    mrpLabel: "₹1,600",
    featured: true,
    pooja: {
      id: "pkg-monthly-lakshmi-kubera",
      title: "Monthly Lakshmi Kubera Pooja & Kubera Yantra Seva",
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
        "Monthly Family Gothram & Nakshatram Sankalpam",
        "Sri Suktam, Kanakadhara & Kubera Mantra Archana",
        "Blessed Kubera Coin & Kumkum Prasadam Dispatch",
        "HD Sankalpam Video Clip Sent Every Month",
      ],
      description:
        "Performed every Pournami and Friday with your family Gothram Sankalpam for wealth, business prosperity, and blessed monthly Prasadam.",
    },
  },
  {
    id: "yearly-subscription-package",
    title: "Yearly Subscription Package",
    imageSrc: "/images/packages/yearly-subscription.jpg",
    imageAlt:
      "Traditional brass pooja thali with bell, rudraksha, bilva leaves, and havan fire",
    shortDescription:
      "Year-round family Sankalpam covering Ekadashi, Pradosham, Pournami, and Janma Nakshatram rituals with quarterly Prasadam delivery.",
    priceLabel: "₹9,999 / yr",
    mrpLabel: "₹14,400",
    pooja: {
      id: "pkg-yearly-subscription",
      title: "E-Prarthana Yearly Subscription Package (All Major Festivals)",
      temple: "Multi-Temple Pan-India Seva Coverage",
      deity: "Ganesha, Shiva, Vishnu, Devi & Navagrahas",
      category: "Temple Prasadam",
      tabGroup: "Trending This Week",
      price: 9999,
      mrp: 14400,
      discountLabel: "Save 31%",
      duration: "12 Months • 24+ Sacred Rituals",
      rating: 5.0,
      reviewsCount: 312,
      theme: "royal",
      includes: [
        "Monthly Ekadashi, Pradosham & Pournami Archanas",
        "Annual Family Janma Nakshatram Special Homam",
        "Quarterly Sacred Temple Prasadam Courier Boxes",
        "Priority Muhurat & Panjangam Consultation",
      ],
      description:
        "Year-round family Sankalpam covering Ekadashi, Pradosham, Pournami, and Janma Nakshatram rituals with quarterly Prasadam delivery.",
    },
  },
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
        subtitle: "Sashti & Ekadashi Sevas",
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
      "Perform Navagraha, Rahu-Ketu & Kuja Dosha Shanti rituals with authentic Vedic Sankalpam.",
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
      "Sacred Lakshmi Hayagriva & Vidya Saraswathi sevas for focus, wisdom, and exam success.",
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
      "Maha Mrityunjaya Japam & Dhanvantari Seva performed by Agama Pandits for longevity.",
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
    imageSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvgICeC-kZUxKtn7fSSS4mwo0zzEbxOBgftfnGOT0rwg&s=10",
    href: "/pooja-packages",
  },
  {
    id: "home-pkg-pancha-boodha",
    title: "Pancha Boodha Stala Pooja",
    subtitle: "5 Elemental Shiva Temples (Air, Earth, Fire, Sky, Water)",
    badge: "5 Temples",
    imageSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzABil71T72UzgShORc5wi1tfKhefRH54n_XWovXDEPUi4mX7SDjh88Z4&s=10",
    href: "/pooja-packages",
  },
  {
    id: "home-pkg-navagraha",
    title: "Navagraha Stala Pooja Package",
    subtitle: "9 Planetary Shrines Parihara Circuit",
    badge: "9 Temples",
    imageSrc: "https://astropuja.com/media/catalog/product/cache/daa4c7cd3f8ba46b20b58f6eb1a66701/n/a/navagraha_pooja_-_creatives_2024_-_600_600px_2.jpg",
    href: "/pooja-packages",
  },
  {
    id: "home-pkg-shakthi-1",
    title: "Shakthi Pooja Package I",
    subtitle: "Madurai Meenakshi, Kamakshi & Abirami Shrines",
    badge: "Shakti Suite I",
    imageSrc: "https://pujaabhishekam-crm.s3.ap-south-1.amazonaws.com/assets/01J826TC7SN54VEGY9YS1FRGFK.jpg",
    href: "/pooja-packages",
  },
  {
    id: "home-pkg-shakthi-2",
    title: "Shakthi Pooja Package II",
    subtitle: "Karpagambal, Akilandeswari & Mookambika Sevas",
    badge: "Shakti Suite II",
    imageSrc: "https://sonicnyc.com/wp-content/uploads/2018/01/download-29.jpg",
    href: "/pooja-packages",
  },
];

function CategoryIcon({ name }: { name: CategoryIconName }) {
  switch (name) {
    case "Flame":
      return <Flame size={26} />;
    case "Sun":
      return <Sun size={26} />;
    case "Home":
      return <HomeIcon size={26} />;
    case "BookOpen":
      return <BookOpen size={26} />;
    case "Compass":
      return <Compass size={26} />;
    case "Droplets":
      return <Droplets size={26} />;
    case "Gift":
      return <Gift size={26} />;
    default:
      return <Sparkles size={26} />;
  }
}

export default function HomePage() {
  const router = useRouter();
  const { setActivePoojaForModal, addBooking, setIsCartOpen } = useBooking();
  const [activeSlide, setActiveSlide] = useState<number>(0);
  const [activeEventIndex, setActiveEventIndex] = useState<number>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveEventIndex((prev) => (prev + 1) % HERO_EVENTS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const slide = HERO_SLIDES[activeSlide];
  const currentEvent = HERO_EVENTS[activeEventIndex];
  const nextEvent = HERO_EVENTS[(activeEventIndex + 1) % HERO_EVENTS.length];
  const currentEventDate = getEventDateParts(currentEvent.eventdate);
  const nextEventDate = getEventDateParts(nextEvent.eventdate);
  const featuredTemples = TEMPLES.slice(0, 3);

  return (
    <>
      <section className="ep-hero">
        <img
          src="https://static.vecteezy.com/system/resources/thumbnails/070/419/586/small/sunlight-illuminates-hanging-floral-garland-on-orange-wall-free-photo.jpg"
          alt="Sacred Temple Background"
          className="ep-hero-bg-img"
        />
        <div className="ep-hero-bg-scrim" aria-hidden="true" />

        <div className={`ep-hero-slide ${slide.bgClass}`}>
          <div className="ep-container ep-hero-stage">
            <div className="ep-hero-left-stage">
              <dl className="ep-hero-stats">
                <div className="ep-hero-stat">
                  <dt className="ep-hero-stat-value">108+</dt>
                  <dd className="ep-hero-stat-label">Sacred Temples</dd>
                </div>
                <div className="ep-hero-stat">
                  <dt className="ep-hero-stat-value">50,000+</dt>
                  <dd className="ep-hero-stat-label">Poojas Done</dd>
                </div>
                <div className="ep-hero-stat">
                  <dt className="ep-hero-stat-value">4.9 ★</dt>
                  <dd className="ep-hero-stat-label">Devotee Rating</dd>
                </div>
              </dl>

              <div className="ep-hero-slide-tabs" role="tablist">
                {HERO_SLIDES.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeSlide}
                    className={`ep-hero-slide-tab ${idx === activeSlide ? "ep-hero-slide-tab-active" : ""}`}
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                  >
                    <span className="ep-hero-slide-num">0{idx + 1}</span>
                    <span>
                      {
                        ["Temple Poojas", "Homam & Samagri", "Daily Panjangam"][
                          idx
                        ]
                      }
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="ep-hero-right-stage">
              <div className="ep-hero-copy">
                <span className="ep-hero-badge">
                  <span className="ep-hero-badge-line" />
                  {slide.badge}
                </span>

                <h1 className="ep-hero-title">
                  {slide.titlePrefix}
                  <span className="ep-hero-title-highlight">
                    {slide.titleHighlight}
                  </span>
                  {slide.titleSuffix}
                </h1>

                <p className="ep-hero-desc">{slide.desc}</p>

                <ul className="ep-hero-pillars">
                  <li className="ep-hero-pillar">
                    <ShieldCheck size={15} className="ep-hero-pillar-icon" />
                    <span>Verified Temple Priests</span>
                  </li>
                  <li className="ep-hero-pillar-sep" aria-hidden="true">
                    •
                  </li>
                  <li className="ep-hero-pillar">
                    <Video size={15} className="ep-hero-pillar-icon" />
                    <span>Live HD Sankalpam</span>
                  </li>
                  <li className="ep-hero-pillar-sep" aria-hidden="true">
                    •
                  </li>
                  <li className="ep-hero-pillar">
                    <Truck size={15} className="ep-hero-pillar-icon" />
                    <span>Pan-India Prasadam</span>
                  </li>
                </ul>

                <div className="ep-hero-cta-row">
                  <Link
                    href={slide.ctaHref}
                    className="ep-btn ep-hero-primary-btn"
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight size={16} />
                  </Link>
                  <Link
                    href={slide.secondaryHref}
                    className="ep-btn ep-btn-hero-ghost"
                  >
                    {slide.secondaryLabel}
                  </Link>
                </div>
              </div>

              <div
                className="ep-hero-events-showcase"
                aria-label="Upcoming sacred events"
              >
                <div className="ep-hero-progress-row">
                  <span className="ep-hero-progress-index">
                    {String(activeEventIndex + 1).padStart(2, "0")}
                  </span>
                  <div className="ep-hero-progress-track">
                    <span
                      className={`ep-hero-progress-fill ep-hero-prog-${activeEventIndex}`}
                    />
                  </div>
                  <span className="ep-hero-progress-total">
                    {String(HERO_EVENTS.length).padStart(2, "0")}
                  </span>
                </div>

                <div className="ep-hero-glass-viewport">
                  <article className="ep-hero-glass-card">
                    <div className="ep-hero-glass-thumb">
                      <img
                        src={currentEvent.eventimage}
                        alt={currentEvent.eventname}
                        className="ep-hero-glass-img"
                      />
                      <div
                        className="ep-hero-glass-date"
                        aria-label={currentEvent.eventdate}
                      >
                        <span className="ep-hero-glass-date-month">
                          {currentEventDate.month}
                        </span>
                        <strong className="ep-hero-glass-date-day">
                          {currentEventDate.day}
                        </strong>
                      </div>
                    </div>

                    <div className="ep-hero-glass-body">
                      <div className="ep-hero-glass-topline">
                        <span className="ep-hero-glass-eyebrow">
                          Upcoming Sacred Event
                        </span>
                        <span className="ep-hero-glass-status">
                          <span aria-hidden="true" />
                          Confirmed
                        </span>
                      </div>
                      <h2 className="ep-hero-glass-title">
                        {currentEvent.eventname}
                      </h2>
                      <p className="ep-hero-glass-desc">
                        {currentEvent.eventdescription}
                      </p>
                      <div className="ep-hero-glass-footer">
                        <Link
                          href={`/events/${currentEvent.slug}`}
                          className="ep-hero-glass-btn"
                        >
                          Explore Event
                          <ArrowRight size={14} />
                        </Link>
                        <div className="ep-hero-arrow-controls">
                          <button
                            type="button"
                            className="ep-hero-arrow-btn"
                            onClick={() =>
                              setActiveEventIndex(
                                (p) =>
                                  (p - 1 + HERO_EVENTS.length) %
                                  HERO_EVENTS.length,
                              )
                            }
                            aria-label="Previous upcoming event"
                          >
                            <ChevronLeft size={16} />
                          </button>
                          <button
                            type="button"
                            className="ep-hero-arrow-btn ep-hero-arrow-btn-solid"
                            onClick={() =>
                              setActiveEventIndex(
                                (p) => (p + 1) % HERO_EVENTS.length,
                              )
                            }
                            aria-label="Next upcoming event"
                          >
                            <ChevronRight size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>

                  <button
                    type="button"
                    className="ep-hero-glass-card ep-hero-glass-card-peek"
                    onClick={() =>
                      setActiveEventIndex((p) => (p + 1) % HERO_EVENTS.length)
                    }
                    aria-label={`Next event: ${nextEvent.eventname}`}
                  >
                    <div className="ep-hero-glass-thumb">
                      <img
                        src={nextEvent.eventimage}
                        alt={nextEvent.eventname}
                        className="ep-hero-glass-img"
                      />
                      <div className="ep-hero-glass-peek-date">
                        <span>{nextEventDate.month}</span>
                        <strong>{nextEventDate.day}</strong>
                      </div>
                    </div>
                    <div className="ep-hero-glass-peek-body">
                      <span>Next</span>
                      <strong>{nextEvent.eventname}</strong>
                    </div>
                  </button>
                </div>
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
                      router.push(
                        `/poojas?category=${encodeURIComponent(cat.id)}`,
                      );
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
              href="/poojas?category=Specific%20Pooja"
              className="ep-btn ep-btn-primary ep-btn-sm"
            >
              Explore Purpose Poojas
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

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-section-header">
            <div>
              <h2 className="ep-section-title">
                Pooja {" "}
                <span className="ep-title-accent">Package</span>{" "}                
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
              View All Packages
            </Link>
          </div>

          <div className="ep-pkgcat-grid">
            {POOJA_PACKAGE_CATEGORIES.map((item, idx) => (
              <Link
                key={item.id}
                href={item.href}
                className={`ep-pkgcat-card ${idx === 0 ? 'ep-pkgcat-card-featured' : ''}`}
              >
                <div className="ep-pkgcat-media">
                  {item.imageSrc && (
                    <img
                      src={item.imageSrc}
                      alt={item.title}
                      className="ep-pkgcat-media-img"
                      loading="lazy"
                    />
                  )}
                  <span className="ep-pkgcat-count">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="ep-pkgcat-media-tag">{item.badge}</span>
                </div>
                <div className="ep-pkgcat-card-body">
                  <h3 className="ep-pkgcat-card-title">{item.title}</h3>
                  <p className="ep-pkgcat-card-sub">{item.subtitle}</p>
                  <span className="ep-pkgcat-card-link">
                    View Package
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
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
              Poojas, and exclusive year-round family Sankalpam packages.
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
                "Annual Seva",
              ][idx % 3];

              return (
                <article
                  key={pkg.id}
                  className={`ep-package-card ${cardThemeClass}`}
                >
                  <div className="ep-pkg-cb-body">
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
                    <p className="ep-package-short-desc">
                      {pkg.shortDescription}
                    </p>
                    <div className="ep-pkg-cb-price">
                      {pkg.priceLabel} • {pkg.pooja.discountLabel}
                    </div>
                  </div>

                  <div className="ep-pkg-cb-actions">
                    <button
                      type="button"
                      className="ep-pkg-cb-action-btn"
                      onClick={() => setActivePoojaForModal(pkg.pooja)}
                    >
                      Book Sankalpam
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
                sevas directly in your family’s name.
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
              <Link href="/poojas" className="ep-btn ep-btn-primary ep-btn-sm">
                Book Auspicious Pooja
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
                Agama &amp; Veda-trained temple priests performing rituals with
                pure sankalpam.
              </p>
            </div>

            <div className="ep-trust-card">
              <div className="ep-trust-icon ep-trust-icon-blue">
                <Video size={20} />
              </div>
              <h3 className="ep-trust-title">HD Sankalpam Video</h3>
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
              Hear from families across India and worldwide performing Sankalpam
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
              <span className="ep-title-accent">Sacred Temple Seva?</span>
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
              <Link href="/poojas" className="ep-btn ep-btn-primary ep-btn-sm">
                Explore All Poojas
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
