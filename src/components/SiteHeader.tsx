'use client';

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Flame,
  Landmark,
  MapPin,
  Menu,
  Phone,
  Search,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import { getDailyPanjangam } from '@/data/panjangam';
import { POOJAS } from '@/data/poojas';
import { TEMPLES } from '@/data/temples';
import type { Temple } from '@/types';

interface NavItem {
  href: string;
  label: string;
  subtitle: string;
}

const POOJAS_SUBMENUS: NavItem[] = [
  { href: '/pooja-packages', label: 'Pooja Packages', subtitle: 'Multi-temple archana bundles' },
  { href: '/specific-purpose', label: 'Specific Pooja', subtitle: 'Wealth, health & dosham relief' },
  { href: '/poojas?category=Monthly%20Pooja', label: 'Monthly Pooja', subtitle: 'Recurring sankalpam sevas' },
  { href: '/daily-pooja', label: 'Daily Pooja', subtitle: 'Calendar-based nitya archanas' },
  { href: '/freebies/festivals', label: 'Fasting Days', subtitle: 'Ekadashi, Pradosham & Sashti' },
  { href: '/temples?deity=Amman', label: 'Amman', subtitle: 'Devi & Shakti peetha sevas' },
  { href: '/temples?deity=Ayyappan', label: 'Ayyappan', subtitle: 'Sabarimala & Dharma Sastha' },
  { href: '/temples?deity=Balaji', label: 'Balaji', subtitle: 'Venkateswara Perumal archanas' },
  { href: '/temples?deity=Ganesh', label: 'Ganesh', subtitle: 'Vigneshwara obstacle removal' },
  { href: '/temples?deity=Hanuman', label: 'Hanuman', subtitle: 'Strength & sankat mochanam' },
  { href: '/temples?deity=Lakshmi', label: 'Lakshmi', subtitle: 'Kubera & prosperity blessings' },
  { href: '/temples?deity=Murugan', label: 'Murugan', subtitle: 'Arupadai Veedu & Kavadi sevas' },
  { href: '/temples?deity=Sai%20Baba', label: 'Sai Baba', subtitle: 'Shirdi Thursday archana' },
  { href: '/temples?deity=Shiva', label: 'Shiva', subtitle: 'Abhishekam & Rudra homams' },
];

const SHOPPING_SUBMENUS: NavItem[] = [
  { href: '/shopping/solar-lamps', label: 'Solar Lamps', subtitle: 'Eco-friendly temple deepams' },
  { href: '/temples', label: 'Famous Temples', subtitle: 'Ancient shrines & booking directory' },
  { href: '/shopping/how-to-order-poojas', label: 'How to Order Poojas', subtitle: 'Step-by-step sankalpam guide' },
  { href: '/shopping/site-map-services', label: 'Site Map & Services', subtitle: 'Complete portal service index' },
];

const FREEBIES_SUBMENUS: NavItem[] = [
  { href: '/freebies/downloads', label: 'Downloads', subtitle: 'Slokas, wallpapers & PDFs' },
  { href: '/freebies/egreeting', label: 'eGreeting', subtitle: 'Send festive devotional wishes' },
  { href: '/freebies/festivals', label: 'Festivals', subtitle: 'Auspicious vratam & festival dates' },
  { href: '/freebies/image-gallery', label: 'Image Gallery', subtitle: 'Sacred deity photos & cards' },
  { href: '/panjangam', label: 'Panchangam', subtitle: 'Live Tithi, Nakshatra & Muhurat' },
];

const ABOUT_YOU_SUBMENUS: NavItem[] = [
  { href: '/my-account', label: 'My Account', subtitle: 'Devotee profile & saved orders' },
  { href: '/order-status', label: 'Order Status', subtitle: 'Track archana & prasadam dispatch' },
  { href: '/disclaimer', label: 'Disclaimer', subtitle: 'Service terms & disclosures' },
];

interface NavDialogueCardProps {
  ariaLabel: string;
  eyebrow: string;
  title: string;
  countLabel: string;
  items: NavItem[];
  pathname: string;
  wide?: boolean;
  showArrowPrefix?: boolean;
  footerHref: string;
  footerLabel: string;
  headerIcon: React.ReactNode;
  onSelect: () => void;
}

function NavDialogueCard({
  ariaLabel,
  eyebrow,
  title,
  countLabel,
  items,
  pathname,
  wide = false,
  showArrowPrefix = false,
  footerHref,
  footerLabel,
  headerIcon,
  onSelect,
}: NavDialogueCardProps) {
  return (
    <div
      className={`ep-nav-submenu ${wide ? 'ep-nav-submenu-wide' : ''}`}
      role="region"
      aria-label={ariaLabel}
    >
      <div className="ep-nav-card-head">
        <div className="ep-nav-card-title-row">
          <span className="ep-nav-card-badge" aria-hidden="true">
            {headerIcon}
          </span>
          <div>
            <div className="ep-nav-card-eyebrow">{eyebrow}</div>
            <div className="ep-nav-card-title">{title}</div>
          </div>
        </div>
        <span className="ep-nav-card-count">{countLabel}</span>
      </div>

      <ul className={`ep-nav-card-list ${wide ? 'ep-nav-card-grid-wide' : ''}`}>
        {items.map((sub) => {
          const isActive = pathname === sub.href;
          return (
            <li key={sub.label}>
              <Link
                href={sub.href}
                className={`ep-nav-submenu-link ${
                  isActive ? 'ep-nav-submenu-link-active' : ''
                }`}
                onClick={onSelect}
              >
                <span className="ep-nav-item-dot" aria-hidden="true">
                  {showArrowPrefix ? '»' : '•'}
                </span>
                <span className="ep-nav-item-copy">
                  <span className="ep-nav-item-title">{sub.label}</span>
                  <span className="ep-nav-item-sub">{sub.subtitle}</span>
                </span>
                <ArrowRight size={13} className="ep-nav-item-arrow" aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="ep-nav-card-foot">
        <Link href={footerHref} className="ep-nav-card-foot-link" onClick={onSelect}>
          <span>{footerLabel}</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  );
}

type DropdownKey = 'poojas' | 'shopping' | 'freebies' | 'about' | null;

export default function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    totalCount,
    setIsCartOpen,
    setActivePoojaForModal,
    searchQuery,
    setSearchQuery,
    currentUser,
    setIsAuthSidebarOpen,
    setAuthMode,
  } = useBooking();
  const [showAnnouncement, setShowAnnouncement] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [isSearchDialogOpen, setIsSearchDialogOpen] = useState<boolean>(false);
  const [searchDialogState, setSearchDialogState] = useState<string>('All States');
  const dialogSearchInputRef = useRef<HTMLInputElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const isPoojasActive =
    pathname === '/poojas' ||
    pathname === '/pooja-packages' ||
    pathname === '/daily-pooja';
  const isShoppingActive = SHOPPING_SUBMENUS.some((sub) => pathname === sub.href);
  const isFreebiesActive = FREEBIES_SUBMENUS.some((sub) => pathname === sub.href);
  const isAboutYouActive = ABOUT_YOU_SUBMENUS.some((sub) => pathname === sub.href);

  useEffect(() => {
    if (!isSearchDialogOpen) return;
    dialogSearchInputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsSearchDialogOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchDialogOpen]);

  useEffect(() => {
    if (!openDropdown) {
      return;
    }

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !navRef.current?.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
      }
    };

    document.addEventListener('pointerdown', closeOnOutsideClick);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsideClick);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [openDropdown]);

  const templeStates = useMemo(
    () => ['All States', ...Array.from(new Set(TEMPLES.map((t) => t.state)))],
    []
  );

  const matchingTemples = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return TEMPLES.filter((temple) => {
      const matchState =
        searchDialogState === 'All States' || temple.state === searchDialogState;
      const matchQuery =
        !q ||
        temple.name.toLowerCase().includes(q) ||
        temple.deity.toLowerCase().includes(q) ||
        temple.location.toLowerCase().includes(q) ||
        temple.nearestTown.toLowerCase().includes(q) ||
        temple.district.toLowerCase().includes(q) ||
        temple.state.toLowerCase().includes(q) ||
        temple.tradition.toLowerCase().includes(q);
      return matchState && matchQuery;
    });
  }, [searchQuery, searchDialogState]);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const openDropdownOnMouseEnter =
    (key: Exclude<DropdownKey, null>) =>
    (event: React.PointerEvent<HTMLLIElement>) => {
      if (event.pointerType === 'mouse') {
        setOpenDropdown(key);
      }
    };
  const closeDropdownOnMouseLeave = (event: React.PointerEvent<HTMLLIElement>) => {
    if (event.pointerType === 'mouse') {
      setOpenDropdown(null);
    }
  };

  const todayPanjangam = getDailyPanjangam('2026-12-10', 'Chennai, TN');

  const handleSearchSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSearchDialogOpen(true);
  };

  const handleBookFromTempleSearch = (temple: Temple) => {
    const linkedPooja =
      POOJAS.find((p) => temple.poojaIds.includes(p.id)) || POOJAS[0];
    setActivePoojaForModal({
      ...linkedPooja,
      id: `temple-${temple.id}`,
      title: `${temple.name} — Archana & Seva`,
      temple: `${temple.name}, ${temple.location}`,
      deity: temple.deity,
      price: temple.price,
    });
    setIsSearchDialogOpen(false);
  };

  const handleMyAccountClick = () => {
    if (currentUser) {
      router.push('/my-account');
    } else {
      setAuthMode('login');
      setIsAuthSidebarOpen(true);
    }
  };

  return (
    <>
      {showAnnouncement && (
        <div className="ep-announcement-bar">
          <div className="ep-container ep-announcement-inner">
            <span className="ep-announcement-badge">Shubha Muhurat</span>
            <span>
              Book Authentic Temple Poojas &amp; Homams with Family Sankalpam + Pan-India Prasadam Delivery
              <Link href="/poojas" className="ep-announcement-link">
                Explore Poojas
              </Link>
            </span>
          </div>
          <button
            type="button"
            className="ep-announcement-close"
            onClick={() => setShowAnnouncement(false)}
            aria-label="Close announcement"
          >
            <X size={16} />
          </button>
        </div>
      )}

      <header className="ep-header">
        <div className="ep-header-top">
          <div className="ep-container ep-header-top-row">
            <Link href="/" className="ep-logo-link" aria-label="E-Prarthana Home">
              <img
                src="/images/e-prarthana-logo.png"
                alt="E-Prarthana - The Divine Link"
                className="ep-logo-img"
              />
            </Link>

            <form className="ep-search-form" onSubmit={handleSearchSubmit}>
              <input
                type="search"
                className="ep-search-input"
                placeholder="Search Temples by name, deity, city, or state..."
                value={searchQuery}
                onClick={() => setIsSearchDialogOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchDialogOpen(true);
                }}
                aria-label="Search temples"
              />
              <button
                type="submit"
                className="ep-search-btn"
                onClick={() => setIsSearchDialogOpen(true)}
                aria-label="Open temple search dialog"
              >
                <Search size={17} />
              </button>
            </form>

            <div className="ep-header-actions">
              <a
                href="tel:+919841627874"
                className="ep-header-phone-link"
                title="Call Devotee Helpline"
              >
                <Phone size={15} />
                <span>+91 9841627874</span>
              </a>

              <button
                type="button"
                className="ep-icon-btn"
                onClick={handleMyAccountClick}
                aria-label="My Account"
              >
                <User size={17} />
                <span>{currentUser ? currentUser.fullName : 'My Account'}</span>
              </button>

              <button
                type="button"
                className="ep-icon-btn ep-icon-btn-cart"
                onClick={() => setIsCartOpen(true)}
                aria-label="Open booking cart"
              >
                <ShoppingBag size={17} />
                <span>Bookings</span>
                <span className="ep-badge-count">{totalCount}</span>
              </button>

              <button
                type="button"
                className="ep-mobile-menu-toggle"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>

        <nav
          ref={navRef}
          className={`ep-header-nav-bar ${mobileMenuOpen ? 'ep-header-nav-bar-open' : ''}`}
          aria-label="Primary Navigation"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest('a')) {
              setOpenDropdown(null);
            }
          }}
        >
          <div className="ep-container">
            <ul className="ep-nav-list">
              <li>
                <Link
                  href="/"
                  className={`ep-nav-link ${pathname === '/' ? 'ep-nav-link-active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>

              <li
                className={`ep-nav-dropdown ${openDropdown === 'poojas' ? 'ep-nav-dropdown-open' : ''
                  }`}
                onPointerEnter={openDropdownOnMouseEnter('poojas')}
                onPointerLeave={closeDropdownOnMouseLeave}
              >
                <div className="ep-nav-home-group">
                  <Link
                    href="/poojas"
                    className={`ep-nav-link ${isPoojasActive ? 'ep-nav-link-active' : ''}`}
                    onClick={() => {
                      setOpenDropdown(null);
                      setMobileMenuOpen(false);
                    }}
                  >
                    Poojas
                  </Link>
                  <button
                    type="button"
                    className="ep-nav-link ep-nav-trigger ep-nav-caret-btn"
                    aria-expanded={openDropdown === 'poojas'}
                    aria-haspopup="true"
                    aria-label="Toggle Poojas submenu"
                    onClick={() => toggleDropdown('poojas')}
                  >
                    <ChevronDown size={15} className="ep-nav-chevron" />
                  </button>
                </div>
                <NavDialogueCard
                  ariaLabel="Poojas Submenu"
                  eyebrow="Temple & Sankalpam"
                  title="Sacred Poojas & Deities"
                  countLabel={`${POOJAS_SUBMENUS.length} Options`}
                  items={POOJAS_SUBMENUS}
                  pathname={pathname}
                  wide
                  showArrowPrefix
                  footerHref="/poojas"
                  footerLabel="Browse All Temple Poojas"
                  headerIcon={<Flame size={16} />}
                  onSelect={() => {
                    setOpenDropdown(null);
                    setMobileMenuOpen(false);
                  }}
                />
              </li>

              <li
                className={`ep-nav-dropdown ${openDropdown === 'shopping' ? 'ep-nav-dropdown-open' : ''
                  }`}
                onPointerEnter={openDropdownOnMouseEnter('shopping')}
                onPointerLeave={closeDropdownOnMouseLeave}
              >
                <button
                  type="button"
                  className={`ep-nav-link ep-nav-trigger ${isShoppingActive ? 'ep-nav-link-active' : ''
                    }`}
                  aria-expanded={openDropdown === 'shopping'}
                  aria-haspopup="true"
                  onClick={() => toggleDropdown('shopping')}
                >
                  <span>Shopping</span>
                  <ChevronDown size={15} className="ep-nav-chevron" />
                </button>
                <NavDialogueCard
                  ariaLabel="Shopping Submenu"
                  eyebrow="Devotee Store"
                  title="Shopping & Temple Guides"
                  countLabel={`${SHOPPING_SUBMENUS.length} Guides`}
                  items={SHOPPING_SUBMENUS}
                  pathname={pathname}
                  wide
                  footerHref="/temples"
                  footerLabel="Explore Famous Temples"
                  headerIcon={<ShoppingBag size={16} />}
                  onSelect={() => {
                    setOpenDropdown(null);
                    setMobileMenuOpen(false);
                  }}
                />
              </li>

              <li
                className={`ep-nav-dropdown ${openDropdown === 'freebies' ? 'ep-nav-dropdown-open' : ''
                  }`}
                onPointerEnter={openDropdownOnMouseEnter('freebies')}
                onPointerLeave={closeDropdownOnMouseLeave}
              >
                <button
                  type="button"
                  className={`ep-nav-link ep-nav-trigger ${isFreebiesActive ? 'ep-nav-link-active' : ''
                    }`}
                  aria-expanded={openDropdown === 'freebies'}
                  aria-haspopup="true"
                  onClick={() => toggleDropdown('freebies')}
                >
                  <span>Freebies</span>
                  <ChevronDown size={15} className="ep-nav-chevron" />
                </button>
                <NavDialogueCard
                  ariaLabel="Freebies Submenu"
                  eyebrow="Spiritual Corner"
                  title="Devotional Freebies & Tools"
                  countLabel={`${FREEBIES_SUBMENUS.length} Freebies`}
                  items={FREEBIES_SUBMENUS}
                  pathname={pathname}
                  wide
                  footerHref="/panjangam"
                  footerLabel="Open Today's Panjangam"
                  headerIcon={<Sparkles size={16} />}
                  onSelect={() => {
                    setOpenDropdown(null);
                    setMobileMenuOpen(false);
                  }}
                />
              </li>
              <li
                className={`ep-nav-dropdown ${openDropdown === 'about' ? 'ep-nav-dropdown-open' : ''
                  }`}
                onPointerEnter={openDropdownOnMouseEnter('about')}
                onPointerLeave={closeDropdownOnMouseLeave}
              >
                <button
                  type="button"
                  className={`ep-nav-link ep-nav-trigger ${isAboutYouActive ? 'ep-nav-link-active' : ''
                    }`}
                  aria-expanded={openDropdown === 'about'}
                  aria-haspopup="true"
                  onClick={() => toggleDropdown('about')}
                >
                  <span>About You</span>
                  <ChevronDown size={15} className="ep-nav-chevron" />
                </button>
                <NavDialogueCard
                  ariaLabel="About You Submenu"
                  eyebrow="Devotee Portal"
                  title="My Account & Order Info"
                  countLabel={`${ABOUT_YOU_SUBMENUS.length} Links`}
                  items={ABOUT_YOU_SUBMENUS}
                  pathname={pathname}
                  wide
                  footerHref="/contact"
                  footerLabel="Contact Support Desk"
                  headerIcon={<User size={16} />}
                  onSelect={() => {
                    setOpenDropdown(null);
                    setMobileMenuOpen(false);
                  }}
                />
              </li>

              <li>
                <Link
                  href="/temples"
                  className={`ep-nav-link ${pathname === '/temples' ? 'ep-nav-link-active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Temples
                </Link>
              </li>

              <li>
                <Link
                  href="/panjangam"
                  className={`ep-nav-link ${pathname === '/panjangam' ? 'ep-nav-link-active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Daily Panjangam
                </Link>
              </li>


              <li>
                <Link
                  href="/cart"
                  className={`ep-nav-link ${pathname === '/cart' ? 'ep-nav-link-active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Cart
                </Link>
              </li>

              <li>
                <Link
                  href="/contact"
                  className={`ep-nav-link ${pathname === '/contact' ? 'ep-nav-link-active' : ''}`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </li>


            </ul>
          </div>
        </nav>
      </header>

      <div className="ep-marquee-strip" aria-label="Sacred updates">
        <div className="ep-marquee-track">
          <span className="ep-marquee-item">
            <Sparkles size={14} className="ep-marquee-dot" />
            <span>Today: {todayPanjangam.tithi} • {todayPanjangam.nakshatram} • Rahu Kalam: {todayPanjangam.rahuKalam}</span>
          </span>
          <span className="ep-marquee-item">
            <Sparkles size={14} className="ep-marquee-dot" />
            <span>Verified Vedic Priests • Live Gothram &amp; Nakshatram Sankalpam</span>
          </span>
          <span className="ep-marquee-item">
            <Sparkles size={14} className="ep-marquee-dot" />
            <span>Pan-India Sacred Prasadam Dispatch within 3–5 Days</span>
          </span>
          <span className="ep-marquee-item">
            <Sparkles size={14} className="ep-marquee-dot" />
            <span>Today: {todayPanjangam.tithi} • {todayPanjangam.nakshatram} • Rahu Kalam: {todayPanjangam.rahuKalam}</span>
          </span>
          <span className="ep-marquee-item">
            <Sparkles size={14} className="ep-marquee-dot" />
            <span>Verified Vedic Priests • Live Gothram &amp; Nakshatram Sankalpam</span>
          </span>
          <span className="ep-marquee-item">
            <Sparkles size={14} className="ep-marquee-dot" />
            <span>Pan-India Sacred Prasadam Dispatch within 3–5 Days</span>
          </span>
        </div>
      </div>

      {isSearchDialogOpen && (
        <div
          className="ep-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Search Sacred Temples"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsSearchDialogOpen(false);
            }
          }}
        >
          <div className="ep-modal ep-search-modal">
            <div className="ep-search-modal-head">
              <div className="ep-search-modal-title-group">
                <span className="ep-search-modal-icon-badge" aria-hidden="true">
                  <Landmark size={19} />
                </span>
                <div>
                  <span className="ep-search-modal-eyebrow">Divine Temple Finder</span>
                  <h2 className="ep-search-modal-title">Search Sacred Temples</h2>
                </div>
              </div>
              <div className="ep-search-modal-head-right">
                <span className="ep-search-modal-count-pill">
                  {matchingTemples.length} / {TEMPLES.length} Temples
                </span>
                <button
                  type="button"
                  className="ep-close-btn"
                  onClick={() => setIsSearchDialogOpen(false)}
                  aria-label="Close temple search dialog"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="ep-search-modal-controls">
              <div className="ep-search-dialog-bar">
                <Search size={18} className="ep-search-dialog-icon" />
                <input
                  ref={dialogSearchInputRef}
                  type="search"
                  className="ep-search-dialog-input"
                  placeholder="Type temple name, main deity, city, district, or state..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Filter temples in dialog"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="ep-search-dialog-clear"
                    onClick={() => {
                      setSearchQuery('');
                      dialogSearchInputRef.current?.focus();
                    }}
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="ep-search-quick-chips" role="group" aria-label="Filter temples by state">
                {templeStates.map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`ep-search-state-chip ${
                      searchDialogState === st ? 'ep-search-state-chip-active' : ''
                    }`}
                    onClick={() => setSearchDialogState(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="ep-modal-body ep-search-modal-body">
              <div className="ep-search-dialog-meta">
                <span>
                  Showing <strong>{matchingTemples.length}</strong> of {TEMPLES.length} sacred temples
                </span>
                <Link
                  href="/temples"
                  className="ep-search-dialog-browse"
                  onClick={() => setIsSearchDialogOpen(false)}
                >
                  <span>Browse Full Directory</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              {matchingTemples.length === 0 ? (
                <div className="ep-search-dialog-empty">
                  <p>
                    No temples matched {searchQuery ? `“${searchQuery}”` : 'the selected state filter'}.
                  </p>
                  <button
                    type="button"
                    className="ep-btn ep-btn-primary ep-btn-sm"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchDialogState('All States');
                      dialogSearchInputRef.current?.focus();
                    }}
                  >
                    Reset Search &amp; Filters
                  </button>
                </div>
              ) : (
                <div className="ep-search-dialog-results">
                  {matchingTemples.map((temple) => (
                    <article key={temple.id} className="ep-search-temple-item">
                      <div className="ep-search-temple-card-top">
                        <div className="ep-search-temple-thumb-wrap">
                          <img
                            src={temple.imageSrc}
                            alt={temple.name}
                            className="ep-search-temple-thumb"
                          />
                        </div>
                        <div className="ep-search-temple-info">
                          <div className="ep-search-temple-state-row">
                            <span className="ep-search-temple-state">{temple.state}</span>
                            <span className="ep-search-temple-lead">
                              <Clock size={11} /> {temple.leadTime}
                            </span>
                          </div>
                          <h3 className="ep-search-temple-name">{temple.name}</h3>
                          <p className="ep-search-temple-deity">
                            <Sparkles size={12} /> {temple.deity}
                          </p>
                          <span className="ep-search-temple-location">
                            <MapPin size={12} />
                            {temple.location}, {temple.district}
                          </span>
                        </div>
                      </div>

                      <div className="ep-search-temple-card-foot">
                        <span className="ep-search-temple-price">
                          ₹ {temple.price.toLocaleString('en-IN')}
                        </span>
                        <div className="ep-search-temple-actions">
                          <Link
                            href="/temples"
                            className="ep-btn ep-btn-outline ep-btn-sm"
                            onClick={() => setIsSearchDialogOpen(false)}
                          >
                            View All
                          </Link>
                          <button
                            type="button"
                            className="ep-btn ep-btn-primary ep-btn-sm"
                            onClick={() => handleBookFromTempleSearch(temple)}
                          >
                            Book Seva
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            <div className="ep-search-modal-foot">
              <span className="ep-search-modal-hint">Press Esc to close</span>
              <Link
                href="/poojas"
                className="ep-search-dialog-browse"
                onClick={() => setIsSearchDialogOpen(false)}
              >
                <span>Explore Temple Poojas</span>
                <ArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
