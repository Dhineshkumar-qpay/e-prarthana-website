'use client';

import { useEffect, useMemo, useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  Calendar,
  CheckCircle2,
  Heart,
  LogOut,
  Mail,
  MapPin,
  Package,
  Phone,
  ShieldCheck,
  ShoppingBag,
  User,
} from 'lucide-react';
import { useBooking } from '@/context/BookingContext';
import { POOJAS } from '@/data/poojas';
import PoojaCard from '@/components/PoojaCard';
import type { TrackedOrder } from '@/types';

type AccountMenuTab = 'profile' | 'orders' | 'saved';

const ORDER_STATUS_FILTERS: string[] = [
  'All Orders',
  'Booking Confirmed',
  'Pooja Scheduled',
  'Prasadam Dispatched',
  'Completed & Delivered',
];

export default function MyAccountPage() {
  const {
    wishlistIds,
    totalCount,
    orders,
    currentUser,
    setIsAuthSidebarOpen,
    setAuthMode,
    logoutUser,
    updateCurrentUser,
  } = useBooking();

  const [activeMenu, setActiveMenu] = useState<AccountMenuTab>('profile');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('All Orders');
  const [fullName, setFullName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [address, setAddress] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [zipcode, setZipcode] = useState<string>('');
  const [stateVal, setStateVal] = useState<string>('');
  const [country, setCountry] = useState<string>('');
  const [gender, setGender] = useState<string>('Male');
  const [dateOfBirth, setDateOfBirth] = useState<string>('');
  const [savedBanner, setSavedBanner] = useState<boolean>(false);

  useEffect(() => {
    if (!currentUser) {
      setIsAuthSidebarOpen(true);
      return;
    }
    setFullName(currentUser.fullName);
    setPhone(currentUser.phone);
    setAddress(currentUser.address);
    setCity(currentUser.city);
    setZipcode(currentUser.zipcode);
    setStateVal(currentUser.state);
    setCountry(currentUser.country);
    setGender(currentUser.gender);
    setDateOfBirth(currentUser.dateOfBirth);
  }, [currentUser, setIsAuthSidebarOpen]);

  const savedPoojas = POOJAS.filter((p) => wishlistIds.includes(p.id));

  const filteredOrders = useMemo(() => {
    if (orderStatusFilter === 'All Orders') return orders;
    return orders.filter((order) => order.statusLabel === orderStatusFilter);
  }, [orders, orderStatusFilter]);

  const getInitials = (name: string) => {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'EP';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  };

  const renderOrderCard = (order: TrackedOrder) => (
    <article key={order.orderId} className="ep-order-card ep-order-grid-card">
      <div className="ep-order-grid-top">
        <span className="ep-order-id-badge">
          <Package size={13} /> {order.orderId}
        </span>
        <span className="ep-tag-chip">{order.statusLabel}</span>
      </div>

      <div className="ep-order-grid-heading">
        <h3 className="ep-order-title">{order.poojaTitle}</h3>
        <p className="ep-order-temple">{order.temple}</p>
      </div>

      <div className="ep-order-grid-price-bar">
        <span>Total Amount</span>
        <strong className="ep-order-amount">
          ₹{order.amount.toLocaleString('en-IN')}
        </strong>
      </div>

      <div className="ep-order-meta-grid ep-order-grid-meta">
        <div className="ep-order-meta-item ep-order-meta-item-wide">
          <span className="ep-order-meta-label">Devotee Name</span>
          <span className="ep-order-meta-value">{order.sankalpamName}</span>
        </div>
        <div className="ep-order-meta-item">
          <span className="ep-order-meta-label">Pooja Date</span>
          <span className="ep-order-meta-value">{order.poojaDate}</span>
        </div>
        <div className="ep-order-meta-item">
          <span className="ep-order-meta-label">Booked On</span>
          <span className="ep-order-meta-value">{order.orderedOn}</span>
        </div>
      </div>

      <div className="ep-order-mini-steps">
        {order.steps.map((step) => (
          <div
            key={`${order.orderId}-${step.title}`}
            className={`ep-order-mini-step ${
              step.done ? 'ep-order-mini-step-done' : ''
            }`}
          >
            <CheckCircle2 size={12} />
            <span>{step.title}</span>
          </div>
        ))}
      </div>

      <div className="ep-order-card-footer ep-order-grid-footer">
        <p className="ep-order-courier-note">{order.courierNote}</p>
        <div className="ep-order-grid-actions">
          <Link href="/order-status" className="ep-btn ep-btn-outline ep-btn-sm">
            Track Order
          </Link>
          <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
            Temples
          </Link>
        </div>
      </div>
    </article>
  );

  const handleSaveProfile = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateCurrentUser({
      fullName,
      phone,
      address,
      city,
      zipcode,
      state: stateVal,
      country,
      gender,
      dateOfBirth,
    });
    setSavedBanner(true);
  };

  if (!currentUser) {
    return (
      <>
        <section className="ep-page-banner">
          <div className="ep-container">
            <h1 className="ep-page-banner-title">My Account</h1>
            <p className="ep-page-banner-desc">
              Login with your registered email and password, or register a new devotee account from the sidebar.
            </p>
          </div>
        </section>

        <section className="ep-section">
          <div className="ep-container">
            <div className="ep-empty-state">
              <div className="ep-empty-state-icon">
                <User size={28} />
              </div>
              <h2 className="ep-empty-state-title">Login or Register to View My Account</h2>
              <p className="ep-empty-state-desc">
                Sign in with your email and password or register your profile to manage bookings, saved poojas, and Prasadam delivery details.
              </p>
              <div className="ep-hero-cta-row ep-tabs-bar">
                <button
                  type="button"
                  className="ep-btn ep-btn-primary"
                  onClick={() => {
                    setAuthMode('login');
                    setIsAuthSidebarOpen(true);
                  }}
                >
                  Open Login Sidebar
                </button>
                <button
                  type="button"
                  className="ep-btn ep-btn-outline"
                  onClick={() => {
                    setAuthMode('register');
                    setIsAuthSidebarOpen(true);
                  }}
                >
                  Open Register Sidebar
                </button>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <section className="ep-page-banner ep-account-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">My Account</h1>
          <p className="ep-page-banner-desc">
            Manage your devotee profile, view your booked Pooja orders, saved temple poojas, and Prasadam delivery address.
          </p>
        </div>
      </section>

      <section className="ep-section ep-account-section">
        <div className="ep-container">
          <div className="ep-account-overview-card">
            <div className="ep-account-overview-identity">
              <div className="ep-account-avatar" aria-hidden="true">
                {getInitials(currentUser.fullName)}
              </div>
              <div className="ep-account-identity-copy">
                <span className="ep-account-verified-pill">
                  <ShieldCheck size={13} />
                  <span>Verified Devotee Account</span>
                </span>
                <h2 className="ep-account-overview-name">{currentUser.fullName}</h2>
                <p className="ep-account-overview-sub">
                  {currentUser.email} • {currentUser.phone}
                </p>
              </div>
            </div>

            <div className="ep-account-stats-row">
              <button
                type="button"
                className="ep-account-stat-box"
                onClick={() => setActiveMenu('orders')}
              >
                <strong>{orders.length}</strong>
                <span>Total Orders</span>
              </button>
              <button
                type="button"
                className="ep-account-stat-box"
                onClick={() => setActiveMenu('saved')}
              >
                <strong>{savedPoojas.length}</strong>
                <span>Saved Poojas</span>
              </button>
              <Link href="/cart" className="ep-account-stat-box">
                <strong>{totalCount}</strong>
                <span>Cart Items</span>
              </Link>
            </div>
          </div>

          <nav className="ep-account-menu-bar" aria-label="My Account Menu">
            <div className="ep-account-menu-tabs">
              <button
                type="button"
                className={`ep-account-menu-btn ${
                  activeMenu === 'profile' ? 'ep-account-menu-btn-active' : ''
                }`}
                onClick={() => setActiveMenu('profile')}
              >
                <User size={16} />
                <span>Profile Details</span>
              </button>

              <button
                type="button"
                className={`ep-account-menu-btn ${
                  activeMenu === 'orders' ? 'ep-account-menu-btn-active' : ''
                }`}
                onClick={() => setActiveMenu('orders')}
              >
                <Package size={16} />
                <span>My Orders ({orders.length})</span>
              </button>

              <button
                type="button"
                className={`ep-account-menu-btn ${
                  activeMenu === 'saved' ? 'ep-account-menu-btn-active' : ''
                }`}
                onClick={() => setActiveMenu('saved')}
              >
                <Heart size={16} />
                <span>Saved Poojas ({savedPoojas.length})</span>
              </button>
            </div>

            <div className="ep-account-menu-links">
              <Link href="/cart" className="ep-btn ep-btn-outline ep-btn-sm">
                <ShoppingBag size={15} />
                <span>Cart ({totalCount})</span>
              </Link>
              <button
                type="button"
                className="ep-btn ep-btn-outline ep-btn-sm"
                onClick={logoutUser}
              >
                <LogOut size={15} />
                <span>Logout</span>
              </button>
            </div>
          </nav>

          {activeMenu === 'profile' && (
            <div className="ep-account-workspace">
              <div className="ep-account-sidebar-col">
                <div className="ep-account-summary-card">
                  <span className="ep-section-eyebrow">Devotee Profile</span>
                  <h2 className="ep-card-section-title">{currentUser.fullName}</h2>

                  <div className="ep-account-info-list">
                    <div className="ep-account-info-item">
                      <Mail size={15} />
                      <div>
                        <span>Email Address</span>
                        <strong>{currentUser.email}</strong>
                      </div>
                    </div>
                    <div className="ep-account-info-item">
                      <Phone size={15} />
                      <div>
                        <span>Phone Number</span>
                        <strong>{currentUser.phone}</strong>
                      </div>
                    </div>
                    <div className="ep-account-info-item">
                      <Calendar size={15} />
                      <div>
                        <span>Gender &amp; Date of Birth</span>
                        <strong>
                          {currentUser.gender} • {currentUser.dateOfBirth}
                        </strong>
                      </div>
                    </div>
                    <div className="ep-account-info-item">
                      <MapPin size={15} />
                      <div>
                        <span>Prasadam Delivery Address</span>
                        <strong>
                          {currentUser.address}, {currentUser.city}, {currentUser.state}{' '}
                          {currentUser.zipcode}, {currentUser.country}
                        </strong>
                      </div>
                    </div>
                  </div>

                  <div className="ep-account-card-actions">
                    <button
                      type="button"
                      className="ep-btn ep-btn-maroon ep-btn-sm"
                      onClick={() => setActiveMenu('orders')}
                    >
                      <Package size={15} />
                      <span>My Orders ({orders.length})</span>
                    </button>
                    <Link href="/order-status" className="ep-btn ep-btn-outline ep-btn-sm">
                      Order Status
                    </Link>
                  </div>
                </div>

                <div className="ep-account-wishlist-card">
                  <div className="ep-account-wishlist-head">
                    <Heart size={18} />
                    <h2>Saved Poojas ({savedPoojas.length})</h2>
                  </div>
                  <p>
                    {savedPoojas.length === 0
                      ? 'Save temple poojas from our catalog to keep your favorite rituals ready to book.'
                      : 'Your saved temple poojas are ready whenever you wish to schedule a prayer.'}
                  </p>
                  <div className="ep-account-card-actions">
                    <button
                      type="button"
                      className="ep-btn ep-btn-primary ep-btn-sm"
                      onClick={() => setActiveMenu('saved')}
                    >
                      View Saved Poojas
                    </button>
                    <Link href="/temples" className="ep-btn ep-btn-outline ep-btn-sm">
                      Browse Temples
                    </Link>
                  </div>
                </div>
              </div>

              <div className="ep-account-form-card">
                <span className="ep-section-eyebrow">Profile Details</span>
                <h2 className="ep-card-section-title">Update Account Information</h2>

            {savedBanner && (
              <div className="ep-success-banner">
                <CheckCircle2 size={16} /> Your account details have been updated.
              </div>
            )}

            <form className="ep-form-stack" onSubmit={handleSaveProfile}>
              <div className="ep-form-grid">
                <div className="ep-form-field">
                  <label htmlFor="acc-name" className="ep-label">
                    Fullname
                  </label>
                  <input
                    id="acc-name"
                    type="text"
                    className="ep-input"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setSavedBanner(false);
                    }}
                    required
                  />
                </div>

                <div className="ep-form-field">
                  <label htmlFor="acc-phone" className="ep-label">
                    Phone
                  </label>
                  <input
                    id="acc-phone"
                    type="tel"
                    className="ep-input"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setSavedBanner(false);
                    }}
                    required
                  />
                </div>
              </div>

              <div className="ep-form-field">
                <label htmlFor="acc-address" className="ep-label">
                  Address
                </label>
                <input
                  id="acc-address"
                  type="text"
                  className="ep-input"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    setSavedBanner(false);
                  }}
                  required
                />
              </div>

              <div className="ep-form-grid">
                <div className="ep-form-field">
                  <label htmlFor="acc-city" className="ep-label">
                    City
                  </label>
                  <input
                    id="acc-city"
                    type="text"
                    className="ep-input"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      setSavedBanner(false);
                    }}
                    required
                  />
                </div>

                <div className="ep-form-field">
                  <label htmlFor="acc-zipcode" className="ep-label">
                    Zipcode
                  </label>
                  <input
                    id="acc-zipcode"
                    type="text"
                    className="ep-input"
                    value={zipcode}
                    onChange={(e) => {
                      setZipcode(e.target.value);
                      setSavedBanner(false);
                    }}
                    required
                  />
                </div>
              </div>

              <div className="ep-form-grid">
                <div className="ep-form-field">
                  <label htmlFor="acc-state" className="ep-label">
                    State
                  </label>
                  <input
                    id="acc-state"
                    type="text"
                    className="ep-input"
                    value={stateVal}
                    onChange={(e) => {
                      setStateVal(e.target.value);
                      setSavedBanner(false);
                    }}
                    required
                  />
                </div>

                <div className="ep-form-field">
                  <label htmlFor="acc-country" className="ep-label">
                    Country
                  </label>
                  <input
                    id="acc-country"
                    type="text"
                    className="ep-input"
                    value={country}
                    onChange={(e) => {
                      setCountry(e.target.value);
                      setSavedBanner(false);
                    }}
                    required
                  />
                </div>
              </div>

              <div className="ep-form-grid">
                <div className="ep-form-field">
                  <label htmlFor="acc-gender" className="ep-label">
                    Gender
                  </label>
                  <select
                    id="acc-gender"
                    className="ep-select"
                    value={gender}
                    onChange={(e) => {
                      setGender(e.target.value);
                      setSavedBanner(false);
                    }}
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="ep-form-field">
                  <label htmlFor="acc-dob" className="ep-label">
                    Dateofbirth
                  </label>
                  <input
                    id="acc-dob"
                    type="date"
                    className="ep-input"
                    value={dateOfBirth}
                    onChange={(e) => {
                      setDateOfBirth(e.target.value);
                      setSavedBanner(false);
                    }}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="ep-btn ep-btn-primary ep-btn-full">
                Save Profile Changes
              </button>
            </form>
          </div>
        </div>
          )}

          {activeMenu === 'orders' && (
            <div>
              <div className="ep-section-header">
                <div>
                  <span className="ep-section-eyebrow">Booking History</span>
                  <h2 className="ep-section-title">My Orders</h2>
                  <p className="ep-section-subtitle">
                    Review all your temple Pooja bookings, devotee details, and Prasadam dispatch progress.
                  </p>
                </div>
                <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
                  Explore Temples
                </Link>
              </div>

              <div className="ep-tabs-bar">
                {ORDER_STATUS_FILTERS.map((status) => (
                  <button
                    key={status}
                    type="button"
                    className={`ep-tab-btn ${
                      orderStatusFilter === status ? 'ep-tab-btn-active' : ''
                    }`}
                    onClick={() => setOrderStatusFilter(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>

              {filteredOrders.length === 0 ? (
                <div className="ep-empty-state">
                  <div className="ep-empty-state-icon">
                    <Package size={28} />
                  </div>
                  <h3 className="ep-empty-state-title">No Orders Under This Status</h3>
                  <p className="ep-empty-state-desc">
                    Select another filter or book a sacred temple ritual from our Pooja catalog.
                  </p>
                  <button
                    type="button"
                    className="ep-btn ep-btn-outline ep-btn-sm"
                    onClick={() => setOrderStatusFilter('All Orders')}
                  >
                    Show All Orders
                  </button>
                </div>
              ) : (
                <div className="ep-orders-grid">
                  {filteredOrders.map((order) => renderOrderCard(order))}
                </div>
              )}
            </div>
          )}

          {activeMenu === 'saved' && (
            <div>
              <div className="ep-section-header">
                <div>
                  <span className="ep-section-eyebrow">Your Wishlist</span>
                  <h2 className="ep-section-title">Saved Temple Poojas</h2>
                </div>
                <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
                  Explore All Temples
                </Link>
              </div>
              {savedPoojas.length === 0 ? (
                <div className="ep-empty-state">
                  <div className="ep-empty-state-icon">
                    <Heart size={28} />
                  </div>
                  <h3 className="ep-empty-state-title">No Saved Poojas Yet</h3>
                  <p className="ep-empty-state-desc">
                    Click the heart icon on any Pooja or Temple card to save your favorite poojas here.
                  </p>
                  <Link href="/temples" className="ep-btn ep-btn-primary ep-btn-sm">
                    Browse Temples
                  </Link>
                </div>
              ) : (
                <div className="ep-grid-4">
                  {savedPoojas.map((pooja) => (
                    <PoojaCard key={pooja.id} pooja={pooja} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {activeMenu === 'profile' && (
        <section className="ep-section ep-section-cream">
          <div className="ep-container">
            <div className="ep-section-header">
              <div>
                <span className="ep-section-eyebrow">My Orders</span>
                <h2 className="ep-section-title">Recent Pooja Bookings</h2>
                <p className="ep-section-subtitle">
                  Your recent temple Pooja orders, devotee details, and Prasadam delivery milestones.
                </p>
              </div>
              <button
                type="button"
                className="ep-btn ep-btn-outline ep-btn-sm"
                onClick={() => setActiveMenu('orders')}
              >
                View All My Orders ({orders.length})
              </button>
            </div>

            <div className="ep-orders-grid">
              {orders.map((order) => renderOrderCard(order))}
            </div>
          </div>
        </section>
      )}

      {activeMenu === 'profile' && savedPoojas.length > 0 && (
        <section className="ep-section ep-section-soft">
          <div className="ep-container">
            <div className="ep-section-header">
              <div>
                <span className="ep-section-eyebrow">Your Wishlist</span>
                <h2 className="ep-section-title">Saved Temple Poojas</h2>
              </div>
            </div>
            <div className="ep-grid-4">
              {savedPoojas.map((pooja) => (
                <PoojaCard key={pooja.id} pooja={pooja} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
