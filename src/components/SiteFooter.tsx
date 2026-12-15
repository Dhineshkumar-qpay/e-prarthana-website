'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Briefcase,
  Calendar,
  Facebook,
  Flame,
  Globe,
  Home,
  Instagram,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sparkles,
  Youtube,
} from 'lucide-react';

export default function SiteFooter() {
  const pathname = usePathname();
  const [subscribeEmail, setSubscribeEmail] = useState<string>('');
  const [subscribedAddress, setSubscribedAddress] = useState<string | null>(null);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = subscribeEmail.trim();
    if (!cleaned) return;
    setSubscribedAddress(cleaned);
    setSubscribeEmail('');
  };

  return (
    <>
      <footer className="ep-footer">
        <div className="ep-footer-newsletter-band">
          <div className="ep-container ep-footer-newsletter-inner">
            <div className="ep-footer-newsletter-copy">
              <h3 className="ep-footer-newsletter-title">
                SUBSCRIBE FOR POOJA &amp; PANCHANGAM UPDATES
              </h3>
              <p className="ep-footer-newsletter-note">
                Auspicious Ekadashi, Pradosham &amp; temple reminders. Agree with{' '}
                <Link href="/privacy-policy" className="ep-footer-subscribe-policy-link">
                  Privacy Policy
                </Link>
                .
              </p>
              {subscribedAddress && (
                <p className="ep-footer-subscribe-status">
                  Subscribed with {subscribedAddress}! Thank you for joining E-Prarthana.
                </p>
              )}
            </div>

            <form className="ep-footer-subscribe-form" onSubmit={handleSubscribe}>
              <div className="ep-footer-subscribe-group">
                <input
                  type="email"
                  className="ep-footer-subscribe-input"
                  placeholder="Enter your email address"
                  value={subscribeEmail}
                  onChange={(e) => setSubscribeEmail(e.target.value)}
                  aria-label="Email address for newsletter subscription"
                  required
                />
                <button type="submit" className="ep-footer-subscribe-btn">
                  SUBSCRIBE
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="ep-footer-main">
          <span className="ep-footer-watermark" aria-hidden="true">
            EP
          </span>
          <div className="ep-container">
            <div className="ep-footer-grid">
              <div className="ep-footer-brand-col">
                <Link href="/" className="ep-footer-brand-row" aria-label="E-Prarthana Home">
                  <div className="ep-footer-logo-wrap">
                    <img
                      src="/images/e-prarthana-logo.png"
                      alt="E-Prarthana Logo"
                      className="ep-footer-logo"
                    />
                  </div>
                  <span className="ep-footer-brand-name">E-PRARTHANA</span>
                </Link>

                <p className="ep-footer-about">
                  Sun Software Solutions (P) Ltd. (EPrarthana.com), 1st Floor, 26, Sathya Illam,
                  Indira Gandhi Street, Palayapalayam, Erode - 638 011, Tamilnadu, India.
                </p>

                <a href="mailto:support@eprarthana.com" className="ep-footer-brand-email">
                  support@eprarthana.com
                </a>

                <div className="ep-footer-brand-follow">
                  <h3 className="ep-footer-heading">FOLLOW</h3>
                  <div className="ep-footer-social-row">
                    <Link
                      href="/contact"
                      className="ep-footer-social-icon"
                      aria-label="E-Prarthana Facebook & Devotee Connect"
                    >
                      <Facebook size={15} />
                    </Link>
                    <Link
                      href="/image-gallery"
                      className="ep-footer-social-icon"
                      aria-label="Sacred Image Gallery"
                    >
                      <Instagram size={15} />
                    </Link>
                    <Link
                      href="/temples"
                      className="ep-footer-social-icon"
                      aria-label="Temple Darshan Videos & Guide"
                    >
                      <Youtube size={15} />
                    </Link>
                    <Link
                      href="/sitemap-services"
                      className="ep-footer-social-icon"
                      aria-label="Global Sacred Services"
                    >
                      <Globe size={15} />
                    </Link>
                    <a
                      href="mailto:support@eprarthana.com"
                      className="ep-footer-social-icon"
                      aria-label="Email Customer Support"
                    >
                      <Mail size={15} />
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="ep-footer-heading">QUICK LINKS</h3>
                <ul className="ep-footer-links">
                  <li>
                    <Link href="/" className="ep-footer-link">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/poojas" className="ep-footer-link">
                      Book Temple Pooja
                    </Link>
                  </li>
                  <li>
                    <Link href="/temples" className="ep-footer-link">
                      Sacred Temples Directory
                    </Link>
                  </li>
                  <li>
                    <Link href="/panjangam" className="ep-footer-link">
                      Daily Panjangam &amp; Muhurat
                    </Link>
                  </li>
                  <li>
                    <Link href="/cart" className="ep-footer-link">
                      Pooja Shopping Cart
                    </Link>
                  </li>
                  <li>
                    <Link href="/my-account" className="ep-footer-link">
                      My Account
                    </Link>
                  </li>
                  <li>
                    <Link href="/order-status" className="ep-footer-link">
                      Order Status
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="ep-footer-link">
                      Contact Us &amp; Support
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="ep-footer-heading">POLICIES</h3>
                <ul className="ep-footer-links">
                  <li>
                    <Link href="/privacy-policy" className="ep-footer-link">
                      Privacy Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms-and-conditions" className="ep-footer-link">
                      Terms and Conditions
                    </Link>
                  </li>
                  <li>
                    <Link href="/faqs" className="ep-footer-link">
                      FAQ&apos;s
                    </Link>
                  </li>
                  <li>
                    <Link href="/disclaimer" className="ep-footer-link">
                      Disclaimer
                    </Link>
                  </li>
                  <li>
                    <Link href="/shipping-delivery-policy" className="ep-footer-link">
                      Shipping &amp; Delivery Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/cancellation-return-policy" className="ep-footer-link">
                      Cancellation &amp; Return Policy
                    </Link>
                  </li>
                  <li>
                    <Link href="/secure-shopping" className="ep-footer-link">
                      Secure Shopping
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="ep-footer-heading">DEVOTEE SUPPORT &amp; ADDRESS</h3>
                <div className="ep-footer-contact-item">
                  <MapPin size={15} className="ep-footer-contact-icon" />
                  <div>
                    <div className="ep-footer-contact-label">Postal Address</div>
                    <span>
                      Sun Software Solutions (P) Ltd. (EPrarthana.com), 1st Floor, 26, Sathya Illam,
                      Indira Gandhi Street, Palayapalayam, Erode - 638 011, Tamilnadu, India.
                    </span>
                  </div>
                </div>
                <div className="ep-footer-contact-item">
                  <Phone size={15} className="ep-footer-contact-icon" />
                  <div>
                    <div className="ep-footer-contact-label">Tel</div>
                    <span>+91 - 98416 27874 / 99406 20016</span>
                  </div>
                </div>
                <div className="ep-footer-contact-item">
                  <Mail size={15} className="ep-footer-contact-icon" />
                  <div>
                    <div className="ep-footer-contact-label">Customer Support</div>
                    <a href="mailto:support@eprarthana.com" className="ep-footer-link">
                      support@eprarthana.com
                    </a>
                  </div>
                </div>
                <div className="ep-footer-contact-item">
                  <Briefcase size={15} className="ep-footer-contact-icon" />
                  <div>
                    <div className="ep-footer-contact-label">Business Development</div>
                    <a href="mailto:siva@eprarthana.com" className="ep-footer-link">
                      siva@eprarthana.com
                    </a>
                  </div>
                </div>
                <div className="ep-footer-contact-item">
                  <Sparkles size={15} className="ep-footer-contact-icon" />
                  <div>
                    <div className="ep-footer-contact-label">
                      Customized Poojas, Special Requests
                    </div>
                    <a href="mailto:eprarthana@vsnl.com" className="ep-footer-link">
                      support@eprarthana.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="ep-footer-bottom-bar">
          <div className="ep-container ep-footer-bottom">
            <div className="ep-footer-legal-links">
              <Link href="/terms-and-conditions" className="ep-footer-legal-link">
                TERMS &amp; CONDITIONS
              </Link>
              <Link href="/privacy-policy" className="ep-footer-legal-link">
                PRIVACY POLICY
              </Link>
              <Link href="/disclaimer" className="ep-footer-legal-link">
                DISCLAIMER
              </Link>
            </div>

            <div className="ep-footer-copyright-col">
              <span>Copyright 2026 © E-Prarthana.com (Sun Software Solutions (P) Ltd.)</span>
            </div>
          </div>
        </div>
      </footer>


      <nav className="ep-mobile-bottom-nav" aria-label="Mobile Quick Navigation">
        <Link
          href="/"
          className={`ep-mobile-nav-item ${pathname === '/' ? 'ep-mobile-nav-item-active' : ''}`}
        >
          <Home size={18} />
          <span>Home</span>
        </Link>
        <Link
          href="/poojas"
          className={`ep-mobile-nav-item ${pathname === '/poojas' ? 'ep-mobile-nav-item-active' : ''}`}
        >
          <Flame size={18} />
          <span>Poojas</span>
        </Link>
        <Link
          href="/temples"
          className={`ep-mobile-nav-item ${pathname === '/temples' ? 'ep-mobile-nav-item-active' : ''}`}
        >
          <Landmark size={18} />
          <span>Temples</span>
        </Link>
        <Link
          href="/panjangam"
          className={`ep-mobile-nav-item ${pathname === '/panjangam' ? 'ep-mobile-nav-item-active' : ''}`}
        >
          <Calendar size={18} />
          <span>Panjangam</span>
        </Link>
        <Link
          href="/cart"
          className={`ep-mobile-nav-item ${pathname === '/cart' ? 'ep-mobile-nav-item-active' : ''}`}
        >
          <ShoppingBag size={18} />
          <span>Cart</span>
        </Link>
      </nav>
    </>
  );
}
