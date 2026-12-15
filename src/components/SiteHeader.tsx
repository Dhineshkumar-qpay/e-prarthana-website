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
  ChevronDown,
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
}

const POOJAS_SUBMENUS: NavItem[] = [
  { href: '/pooja-packages', label: 'Pooja Packages' },
  { href: '/poojas?category=Specific%20Pooja', label: 'Specific Pooja' },
  { href: '/poojas?category=Monthly%20Pooja', label: 'Monthly Pooja' },
  { href: '/daily-pooja', label: 'Daily Pooja' },
  { href: '/freebies/festivals', label: 'Fasting Days' },
  { href: '/poojas?deity=Amman', label: 'Amman' },
  { href: '/poojas?deity=Ayyappan', label: 'Ayyappan' },
  { href: '/poojas?deity=Balaji', label: 'Balaji' },
  { href: '/poojas?deity=Ganesh', label: 'Ganesh' },
  { href: '/poojas?deity=Hanuman', label: 'Hanuman' },
  { href: '/poojas?deity=Lakshmi', label: 'Lakshmi' },
  { href: '/poojas?deity=Murugan', label: 'Murugan' },
  { href: '/poojas?deity=Sai%20Baba', label: 'Sai Baba' },
  { href: '/poojas?deity=Shiva', label: 'Shiva' },
];

const SHOPPING_SUBMENUS: NavItem[] = [
  { href: '/shopping/solar-lamps', label: 'Solar Lamps' },
  { href: '/temples', label: 'Famous Temples' },
  { href: '/shopping/how-to-order-poojas', label: 'How to Order Poojas' },
  { href: '/shopping/site-map-services', label: 'Site Map & Services' },
];

const FREEBIES_SUBMENUS: NavItem[] = [
  { href: '/freebies/downloads', label: 'Downloads' },
  { href: '/freebies/egreeting', label: 'eGreeting' },
  { href: '/freebies/festivals', label: 'Festivals' },
  { href: '/freebies/image-gallery', label: 'Image Gallery' },
  { href: '/panjangam', label: 'Panchangam' },
  { href: '/freebies/virtual-pooja', label: 'Virtual Pooja' },
  { href: '/freebies/quotes', label: 'Quotes' },
];

const ABOUT_YOU_SUBMENUS: NavItem[] = [
  { href: '/my-account', label: 'My Account' },
  { href: '/order-status', label: 'Order Status' },
  { href: '/disclaimer', label: 'Disclaimer' },
];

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
  const dialogSearchInputRef = useRef<HTMLInputElement | null>(null);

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

  const matchingTemples = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return TEMPLES;
    return TEMPLES.filter(
      (temple) =>
        temple.name.toLowerCase().includes(q) ||
        temple.deity.toLowerCase().includes(q) ||
        temple.location.toLowerCase().includes(q) ||
        temple.nearestTown.toLowerCase().includes(q) ||
        temple.district.toLowerCase().includes(q) ||
        temple.state.toLowerCase().includes(q) ||
        temple.tradition.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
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
          className={`ep-header-nav-bar ${mobileMenuOpen ? 'ep-header-nav-bar-open' : ''}`}
          aria-label="Primary Navigation"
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
                onMouseLeave={() => setOpenDropdown(null)}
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
                <ul
                  className="ep-nav-submenu ep-nav-submenu-wide"
                  aria-label="Poojas Submenu"
                >
                  {POOJAS_SUBMENUS.map((sub) => (
                    <li key={sub.label}>
                      <Link
                        href={sub.href}
                        className={`ep-nav-submenu-link ep-nav-submenu-item-arrow ${pathname === sub.href ? 'ep-nav-submenu-link-active' : ''
                          }`}
                        onClick={() => {
                          setOpenDropdown(null);
                          setMobileMenuOpen(false);
                        }}
                      >
                        <span className="ep-nav-submenu-arrow" aria-hidden="true">
                          »
                        </span>
                        <span>{sub.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              <li
                className={`ep-nav-dropdown ${openDropdown === 'shopping' ? 'ep-nav-dropdown-open' : ''
                  }`}
                onMouseLeave={() => setOpenDropdown(null)}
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
                <ul className="ep-nav-submenu" aria-label="Shopping Submenu">
                  {SHOPPING_SUBMENUS.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        className={`ep-nav-submenu-link ${pathname === sub.href ? 'ep-nav-submenu-link-active' : ''
                          }`}
                        onClick={() => {
                          setOpenDropdown(null);
                          setMobileMenuOpen(false);
                        }}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>

              <li
                className={`ep-nav-dropdown ${openDropdown === 'freebies' ? 'ep-nav-dropdown-open' : ''
                  }`}
                onMouseLeave={() => setOpenDropdown(null)}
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
                <ul className="ep-nav-submenu" aria-label="Freebies Submenu">
                  {FREEBIES_SUBMENUS.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        className={`ep-nav-submenu-link ${pathname === sub.href ? 'ep-nav-submenu-link-active' : ''
                          }`}
                        onClick={() => {
                          setOpenDropdown(null);
                          setMobileMenuOpen(false);
                        }}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
              <li
                className={`ep-nav-dropdown ${openDropdown === 'about' ? 'ep-nav-dropdown-open' : ''
                  }`}
                onMouseLeave={() => setOpenDropdown(null)}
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
                <ul className="ep-nav-submenu" aria-label="About You Submenu">
                  {ABOUT_YOU_SUBMENUS.map((sub) => (
                    <li key={sub.href}>
                      <Link
                        href={sub.href}
                        className={`ep-nav-submenu-link ${pathname === sub.href ? 'ep-nav-submenu-link-active' : ''
                          }`}
                        onClick={() => {
                          setOpenDropdown(null);
                          setMobileMenuOpen(false);
                        }}
                      >
                        {sub.label}
                      </Link>
                    </li>
                  ))}
                </ul>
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
            <div className="ep-modal-header">
              <h2 className="ep-modal-title">Search Sacred Temples</h2>
              <button
                type="button"
                className="ep-close-btn"
                onClick={() => setIsSearchDialogOpen(false)}
                aria-label="Close temple search dialog"
              >
                <X size={20} />
              </button>
            </div>

            <div className="ep-modal-body">
              <div className="ep-search-dialog-bar">
                <Search size={18} className="ep-search-dialog-icon" />
                <input
                  ref={dialogSearchInputRef}
                  type="search"
                  className="ep-search-dialog-input"
                  placeholder="Type temple name, deity, city, district, or state..."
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

              <div className="ep-search-dialog-meta">
                <span>
                  Showing {matchingTemples.length} of {TEMPLES.length} temples
                </span>
                <Link
                  href="/temples"
                  className="ep-search-dialog-browse"
                  onClick={() => setIsSearchDialogOpen(false)}
                >
                  Browse All Temples
                </Link>
              </div>

              {matchingTemples.length === 0 ? (
                <div className="ep-search-dialog-empty">
                  <p>No temples matched &ldquo;{searchQuery}&rdquo;.</p>
                  <button
                    type="button"
                    className="ep-btn ep-btn-primary ep-btn-sm"
                    onClick={() => {
                      setSearchQuery('');
                      dialogSearchInputRef.current?.focus();
                    }}
                  >
                    Reset Search
                  </button>
                </div>
              ) : (
                <div className="ep-search-dialog-results">
                  {matchingTemples.map((temple) => (
                    <article key={temple.id} className="ep-search-temple-item">
                      <img
                        src={temple.imageSrc}
                        alt={temple.name}
                        className="ep-search-temple-thumb"
                      />
                      <div className="ep-search-temple-info">
                        <h3 className="ep-search-temple-name">{temple.name}</h3>
                        <p className="ep-search-temple-deity">{temple.deity}</p>
                        <span className="ep-search-temple-location">
                          <MapPin size={13} />
                          {temple.location}, {temple.district}, {temple.state}
                        </span>
                        <div className="ep-search-temple-tags">
                          <span className="ep-search-temple-price">
                            ₹ {temple.price.toLocaleString('en-IN')}
                          </span>
                          <span className="ep-tag-chip">{temple.leadTime}</span>
                        </div>
                      </div>
                      <div className="ep-search-temple-actions">
                        <button
                          type="button"
                          className="ep-btn ep-btn-primary ep-btn-sm"
                          onClick={() => handleBookFromTempleSearch(temple)}
                        >
                          Book Seva
                        </button>
                        <Link
                          href="/temples"
                          className="ep-btn ep-btn-outline ep-btn-sm"
                          onClick={() => setIsSearchDialogOpen(false)}
                        >
                          View All
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
