'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import {
  Briefcase,
  Calendar,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [topic, setTopic] = useState<string>('Pooja Booking Support');
  const [templeOrPooja, setTempleOrPooja] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const ticket = `INQ-${Math.floor(1000 + Math.random() * 8999)}`;
    setSubmittedTicket(ticket);
    setName('');
    setPhone('');
    setEmail('');
    setTempleOrPooja('');
    setMessage('');
  };

  return (
    <>
      <section className="ep-page-banner ep-contact-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Contact E-Prarthana Devotee Support</h1>
          <p className="ep-page-banner-desc">
            Need help choosing an auspicious Muhurat, tracking your Prasadam parcel, or scheduling a custom Temple Homam? Our coordinators are ready to assist.
          </p>
        </div>
      </section>

      <section className="ep-section ep-contact-section">
        <div className="ep-container ep-contact-grid">
          <div className="ep-contact-info-stack">
            <div className="ep-contact-info-card">
              <div className="ep-contact-info-row">
                <div className="ep-contact-icon-badge">
                  <MapPin size={20} />
                </div>
                <div className="ep-contact-info-content">
                  <h2 className="ep-contact-card-title">Postal Address</h2>
                  <p className="ep-contact-card-text">
                    Sun Software Solutions (P) Ltd. (EPrarthana.com)
                    <br />
                    1st Floor, 26, Sathya Illam, Indira Gandhi Street,
                    <br />
                    Palayapalayam, Erode - 638 011,
                    <br />
                    Tamilnadu, India.
                  </p>
                </div>
              </div>
            </div>

            <div className="ep-contact-info-card">
              <div className="ep-contact-info-row">
                <div className="ep-contact-icon-badge">
                  <Phone size={20} />
                </div>
                <div className="ep-contact-info-content">
                  <h2 className="ep-contact-card-title">Tel</h2>
                  <p className="ep-contact-card-text">
                    <a href="tel:+919841627874" className="ep-contact-email-link">
                      +91 - 98416 27874
                    </a>{' '}
                    /{' '}
                    <a href="tel:+919940620016" className="ep-contact-email-link">
                      99406 20016
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="ep-contact-info-card">
              <div className="ep-contact-info-row">
                <div className="ep-contact-icon-badge">
                  <Mail size={20} />
                </div>
                <div className="ep-contact-info-content">
                  <h2 className="ep-contact-card-title">Customer Support</h2>
                  <p className="ep-contact-card-text">
                    <a href="mailto:support@eprarthana.com" className="ep-contact-email-link">
                      support@eprarthana.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="ep-contact-info-card">
              <div className="ep-contact-info-row">
                <div className="ep-contact-icon-badge">
                  <Briefcase size={20} />
                </div>
                <div className="ep-contact-info-content">
                  <h2 className="ep-contact-card-title">Business Development</h2>
                  <p className="ep-contact-card-text">
                    <a href="mailto:siva@eprarthana.com" className="ep-contact-email-link">
                      siva@eprarthana.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="ep-contact-info-card">
              <div className="ep-contact-info-row">
                <div className="ep-contact-icon-badge">
                  <Sparkles size={20} />
                </div>
                <div className="ep-contact-info-content">
                  <h2 className="ep-contact-card-title">Customized Poojas, Special Requests</h2>
                  <p className="ep-contact-card-text">
                    <a href="mailto:support@eprarthana.com" className="ep-contact-email-link">
                      support@eprarthana.com
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="ep-contact-highlight-card">
              <h2 className="ep-contact-card-title ep-contact-highlight-title">
                <Calendar size={18} />
                <span>Need Muhurat Guidance First?</span>
              </h2>
              <p className="ep-contact-card-text">
                Verify today’s Tithi, Nakshatram, Rahu Kalam, and Abhijit Muhurat in our interactive Panjangam before confirming your ritual date.
              </p>
              <div className="ep-contact-highlight-actions">
                <Link href="/panjangam" className="ep-btn ep-btn-maroon ep-btn-sm">
                  Open Daily Panjangam
                </Link>
                <a
                  href="https://wa.me/919841627874"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ep-btn ep-btn-outline ep-btn-sm"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </div>

          <div className="ep-contact-form-card">
            <span className="ep-section-eyebrow">Send a Message</span>
            <h2 className="ep-card-section-title">Request Pooja or Temple Assistance</h2>

            {submittedTicket && (
              <div className="ep-success-banner">
                Thank you! Your inquiry ({submittedTicket}) has been received. Our E-Prarthana pooja desk will reach out shortly.
              </div>
            )}

            <form className="ep-form-stack" onSubmit={handleSubmit}>
              <div className="ep-form-grid">
                <div className="ep-form-field">
                  <label htmlFor="contact-name" className="ep-label">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="ep-input"
                    placeholder="e.g. Lakshmi Narayanan"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>

                <div className="ep-form-field">
                  <label htmlFor="contact-phone" className="ep-label">
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    className="ep-input"
                    placeholder="+91 98400 00000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="ep-form-grid">
                <div className="ep-form-field">
                  <label htmlFor="contact-email" className="ep-label">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="ep-input"
                    placeholder="devotee@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <div className="ep-form-field">
                  <label htmlFor="contact-topic" className="ep-label">
                    Inquiry Topic
                  </label>
                  <select
                    id="contact-topic"
                    className="ep-select"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option value="Pooja Booking Support">Pooja Booking Support</option>
                    <option value="Custom Muhurat / Panjangam Query">
                      Custom Muhurat / Panjangam Query
                    </option>
                    <option value="Prasadam Courier Tracking">Prasadam Courier Tracking</option>
                    <option value="Gruhapravesham / On-Site Priest">
                      Gruhapravesham / On-Site Priest
                    </option>
                    <option value="Temple Partnership">Temple Partnership</option>
                  </select>
                </div>
              </div>

              <div className="ep-form-field">
                <label htmlFor="contact-temple" className="ep-label">
                  Preferred Temple or Pooja Name (Optional)
                </label>
                <input
                  id="contact-temple"
                  type="text"
                  className="ep-input"
                  placeholder="e.g. Tirumala Kalyana Utsavam or Ganapathi Homam"
                  value={templeOrPooja}
                  onChange={(e) => setTempleOrPooja(e.target.value)}
                />
              </div>

              <div className="ep-form-field">
                <label htmlFor="contact-message" className="ep-label">
                  Message &amp; Devotee Details
                </label>
                <textarea
                  id="contact-message"
                  className="ep-textarea"
                  placeholder="Share your preferred date, city, Nakshatram, or questions..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="ep-btn ep-btn-primary ep-btn-full">
                <Send size={16} />
                <span>Submit Inquiry</span>
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="ep-section ep-section-cream ep-contact-section">
        <div className="ep-container">
          <div className="ep-section-header">
            <div>
              <span className="ep-section-eyebrow">Visit Our Office</span>
              <h2 className="ep-section-title">Location Map</h2>
              <p className="ep-section-subtitle">
                Sun Software Solutions (P) Ltd. (EPrarthana.com) — Palayapalayam, Erode, Tamilnadu, India.
              </p>
            </div>
          </div>

          <div className="ep-contact-map-card">
            <div className="ep-contact-map-header">
              <div className="ep-contact-map-title-group">
                <span className="ep-contact-icon-wrap">
                  <MapPin size={18} />
                </span>
                <div className="ep-contact-info-content">
                  <h3 className="ep-contact-map-title">E-Prarthana Head Office</h3>
                  <p className="ep-contact-map-subtitle">
                    1st Floor, 26, Sathya Illam, Indira Gandhi Street, Palayapalayam, Erode - 638 011, Tamilnadu, India.
                  </p>
                </div>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=26+Indira+Gandhi+Street+Palayapalayam+Erode+638011+Tamilnadu+India"
                target="_blank"
                rel="noopener noreferrer"
                className="ep-btn ep-btn-maroon ep-btn-sm ep-contact-map-btn"
              >
                Open in Google Maps
              </a>
            </div>

            <div className="ep-contact-map-frame-wrap">
              <iframe
                title="E-Prarthana Office Location Map"
                src="https://maps.google.com/maps?q=Sun%20Software%20Solutions%20Palayapalayam%20Erode%20638011%20Tamil%20Nadu%20India&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="ep-contact-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="ep-contact-map-footer">
              <p className="ep-contact-map-address-note">
                Palayapalayam, Erode - 638 011, Tamilnadu, India
              </p>
              <p className="ep-contact-map-address-note">
                Tel: +91 - 98416 27874 / 99406 20016
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
