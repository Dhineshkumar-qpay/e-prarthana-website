'use client';

import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gift,
  Image as ImageIcon,
  Mail,
  Eye,
  Sparkles,
  X,
} from 'lucide-react';
import { EGREETING_CATEGORIES } from '@/data/egreetings';
import type { DeityGalleryPhoto } from '@/data/ammanGallery';

const ITEMS_PER_PAGE = 12;
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

interface GreetingDetails {
  recipientEmails: string;
  recipientName: string;
  namePrefix: string;
  senderEmail: string;
  senderName: string;
  message: string;
  background: string;
  day: string;
  month: string;
  year: string;
  scheduleForLater: boolean;
}

const EMPTY_GREETING: GreetingDetails = {
  recipientEmails: '',
  recipientName: '',
  namePrefix: 'Dear',
  senderEmail: '',
  senderName: '',
  message: '',
  background: 'none',
  day: '19',
  month: 'December',
  year: '2026',
  scheduleForLater: false,
};

function isValidEmailList(value: string) {
  const emails = value
    .split(/[;,]/)
    .map((email) => email.trim());
  return (
    emails.length > 0 &&
    emails.every((email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
  );
}

export default function EGreetingsPage() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [selectedPhoto, setSelectedPhoto] = useState<DeityGalleryPhoto | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [greeting, setGreeting] = useState<GreetingDetails>(EMPTY_GREETING);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [formError, setFormError] = useState('');

  const selectedCategory =
    EGREETING_CATEGORIES.find((category) => category.id === selectedCategoryId) ||
    null;
  const totalPages = selectedCategory
    ? Math.max(1, Math.ceil(selectedCategory.photos.length / ITEMS_PER_PAGE))
    : 1;
  const pagePhotos = selectedCategory
    ? selectedCategory.photos.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
      )
    : [];
  const imageCount = EGREETING_CATEGORIES.reduce(
    (total, category) => total + category.photos.length,
    0
  );
  const currentStep = selectedPhoto ? 3 : selectedCategory ? 2 : 1;

  const updateGreeting = <K extends keyof GreetingDetails>(
    key: K,
    value: GreetingDetails[K]
  ) => {
    setGreeting((current) => ({ ...current, [key]: value }));
    setFormError('');
  };

  const selectCategory = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setSelectedPhoto(null);
    setCurrentPage(1);
    setFormError('');
  };

  const returnToCategories = () => {
    setSelectedCategoryId(null);
    setSelectedPhoto(null);
    setCurrentPage(1);
    setIsPreviewOpen(false);
  };

  const handleSendCard = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEmailList(greeting.recipientEmails)) {
      setFormError('Enter one or more valid recipient email addresses.');
      return;
    }

    if (!selectedPhoto || !selectedCategory) return;
    const recipients = greeting.recipientEmails
      .split(/[;,]/)
      .map((email) => email.trim())
      .filter(Boolean)
      .join(',');
    const subject = `${selectedPhoto.title} eGreeting`;
    const message = [
      `${greeting.namePrefix} ${greeting.recipientName},`,
      '',
      greeting.message,
      '',
      `Warm wishes, ${greeting.senderName}`,
      `Sender email: ${greeting.senderEmail}`,
      `View the greeting image: ${window.location.origin}${selectedPhoto.src}`,
      `Greeting category: ${selectedCategory.name}`,
      `Greeting date: ${greeting.day} ${greeting.month} ${greeting.year}`,
    ].join('\n');

    const encodedRecipients = recipients
      .split(',')
      .map((email) => encodeURIComponent(email))
      .join(',');
    window.location.href = `mailto:${encodedRecipients}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(message)}`;
  };

  return (
    <>
      <section className="ep-section">
        <div className="ep-container">
          <section className="ep-egreeting-intro" aria-label="eGreeting steps">
            <div className="ep-egreeting-intro-copy">
              <span className="ep-egreeting-eyebrow">
                <Sparkles size={14} /> PERSONALIZED DEVOTIONAL GREETINGS
              </span>
              <h2>Share a blessing with someone you love</h2>
              <p>
                Choose a deity and image, add your personal message, then preview
                your eGreeting before sharing it.
              </p>
            </div>
            <div className="ep-egreeting-catalog-count">
              <Gift size={18} />
              <span>
                <strong>{EGREETING_CATEGORIES.length} categories</strong>
                <small>{imageCount} available designs</small>
              </span>
            </div>
            <ol className="ep-egreeting-steps">
              {[
                'Choose a deity',
                'Select an image',
                'Personalize & share',
              ].map((step, index) => {
                const stepNumber = index + 1;
                return (
                  <li
                    className={stepNumber === currentStep ? 'ep-egreeting-step-active' : ''}
                    key={step}
                  >
                    <span>
                      {stepNumber < currentStep ? (
                        <CheckCircle2 size={16} />
                      ) : (
                        `0${stepNumber}`
                      )}
                    </span>
                    {step}
                    {stepNumber < 3 && <ArrowRight size={14} aria-hidden="true" />}
                  </li>
                );
              })}
            </ol>
          </section>

          {!selectedCategory && (
            <section className="ep-egreeting-catalog" aria-labelledby="ep-egreeting-title">
              <header className="ep-egreeting-catalog-heading">
                <h2 id="ep-egreeting-title">Choose a deity for your eGreeting</h2>
                <p>
                  Select a category to view its available sacred greeting images.
                </p>
              </header>
              <div className="ep-egreeting-category-grid">
                {EGREETING_CATEGORIES.map((category) => (
                  <button
                    className="ep-egreeting-category-card"
                    key={category.id}
                    type="button"
                    onClick={() => selectCategory(category.id)}
                  >
                    <span className="ep-egreeting-category-image-wrap">
                      <img
                        src={category.photos[0].src}
                        alt=""
                        className="ep-egreeting-category-image"
                      />
                      <span className="ep-egreeting-category-badge">
                        {category.photos.length} images
                      </span>
                    </span>
                    <span className="ep-egreeting-category-title">{category.name}</span>
                    <span className="ep-egreeting-category-subtitle">
                      {category.subtitle}
                    </span>
                    <span className="ep-egreeting-category-open">
                      Browse images <ChevronRight size={14} />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {selectedCategory && !selectedPhoto && (
            <section className="ep-gallery-board ep-egreeting-gallery-board" aria-labelledby="ep-egreeting-gallery-title">
              <div className="ep-egreeting-breadcrumb">
                <button type="button" onClick={returnToCategories}>Home</button>
                <span aria-hidden="true">&gt;</span>
                <span>eGreetings</span>
                <span aria-hidden="true">&gt;</span>
                <span>{selectedCategory.name}</span>
              </div>
              <div className="ep-gallery-board-top">
                <div>
                  <h2 className="ep-gallery-board-title" id="ep-egreeting-gallery-title">
                    {selectedCategory.name} Images ({selectedCategory.photos.length})
                  </h2>
                  <p className="ep-egreeting-category-subtitle">
                    {selectedCategory.subtitle}
                  </p>
                </div>
                {totalPages > 1 && (
                  <div className="ep-gallery-pagination" aria-label="Image pages">
                    <span className="ep-gallery-pages-label">Pages</span>
                    {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                      (page) => (
                        <button
                          key={page}
                          type="button"
                          className={`ep-gallery-page-num ${
                            page === currentPage ? 'ep-gallery-page-num-active' : ''
                          }`}
                          aria-current={page === currentPage ? 'page' : undefined}
                          onClick={() => setCurrentPage(page)}
                        >
                          {page}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
              <div className="ep-gallery-board-subbar">
                <p className="ep-gallery-hint-text">
                  <ImageIcon size={14} />
                  <span>Select an image or title to personalize your greeting.</span>
                </p>
                <div className="ep-gallery-nav-links">
                  <button
                    type="button"
                    className="ep-gallery-nav-link"
                    onClick={returnToCategories}
                  >
                    <ArrowLeft size={15} />
                    All categories
                  </button>
                  {currentPage < totalPages && (
                    <button
                      type="button"
                      className="ep-gallery-nav-link"
                      onClick={() => setCurrentPage((page) => page + 1)}
                    >
                      Next page <ChevronRight size={15} />
                    </button>
                  )}
                  {currentPage > 1 && (
                    <button
                      type="button"
                      className="ep-gallery-nav-link"
                      onClick={() => setCurrentPage((page) => page - 1)}
                    >
                      <ChevronLeft size={15} /> Previous
                    </button>
                  )}
                </div>
              </div>
              <div className="ep-gallery-table-grid ep-egreeting-image-grid">
                {pagePhotos.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    className="ep-gallery-table-cell ep-egreeting-image-card"
                    onClick={() => {
                      setSelectedPhoto(photo);
                      setFormError('');
                    }}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="ep-gallery-cell-thumb"
                    />
                    <span className="ep-egreeting-image-copy">
                      <span className="ep-gallery-cell-link">{photo.title}</span>
                      <span>{photo.caption}</span>
                    </span>
                    <span className="ep-egreeting-image-action">
                      Personalize <ChevronRight size={14} />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {selectedCategory && selectedPhoto && (
            <section className="ep-egreeting-detail">
              <div className="ep-egreeting-breadcrumb">
                <button type="button" onClick={returnToCategories}>Home</button>
                <span aria-hidden="true">&gt;</span>
                <button type="button" onClick={() => setSelectedPhoto(null)}>
                  eGreetings
                </button>
                <span aria-hidden="true">&gt;</span>
                <button type="button" onClick={() => setSelectedPhoto(null)}>
                  {selectedCategory.name}
                </button>
                <span aria-hidden="true">&gt;</span>
                <span>{selectedPhoto.title}</span>
              </div>

              <header className="ep-egreeting-detail-header">
                <button
                  type="button"
                  className="ep-egreeting-back-link"
                  onClick={() => setSelectedPhoto(null)}
                >
                  <ArrowLeft size={16} /> Back to {selectedCategory.name} images
                </button>
                <h2>{selectedPhoto.title}</h2>
                <p>{selectedPhoto.caption}</p>
              </header>

              <div className="ep-egreeting-detail-grid">
                <div className="ep-egreeting-selected-image">
                  <img src={selectedPhoto.src} alt={selectedPhoto.title} />
                  <span>{selectedCategory.name} eGreeting</span>
                </div>

                <form className="ep-egreeting-form" onSubmit={handleSendCard}>
                  <div className="ep-egreeting-form-heading">
                    <span>PERSONALIZE YOUR CARD</span>
                    <h3>Greeting details</h3>
                    <p>Tell us who the card is for and add your personal message.</p>
                  </div>

                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="egreeting-recipient-email">
                      Recipient email *
                    </label>
                    <input
                      id="egreeting-recipient-email"
                      className="ep-input"
                      type="text"
                      inputMode="email"
                      autoComplete="email"
                      placeholder="name@example.com"
                      value={greeting.recipientEmails}
                      onChange={(event) =>
                        updateGreeting('recipientEmails', event.target.value)
                      }
                      required
                    />
                    <small>Separate multiple email addresses with a comma or semicolon.</small>
                  </div>

                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="egreeting-recipient-name">
                      Recipient name *
                    </label>
                    <input
                      id="egreeting-recipient-name"
                      className="ep-input"
                      value={greeting.recipientName}
                      onChange={(event) =>
                        updateGreeting('recipientName', event.target.value)
                      }
                      required
                    />
                  </div>

                  <fieldset className="ep-egreeting-prefix-field">
                    <legend>Name prefix</legend>
                    {['Dear', 'Hi', 'Mr.', 'Mrs.', 'Miss'].map((prefix) => (
                      <label key={prefix}>
                        <input
                          type="radio"
                          name="egreeting-prefix"
                          checked={greeting.namePrefix === prefix}
                          onChange={() => updateGreeting('namePrefix', prefix)}
                        />
                        {prefix}
                      </label>
                    ))}
                  </fieldset>

                  <div className="ep-egreeting-form-row">
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="egreeting-sender-email">
                        Sender email *
                      </label>
                      <input
                        id="egreeting-sender-email"
                        className="ep-input"
                        type="email"
                        autoComplete="email"
                        value={greeting.senderEmail}
                        onChange={(event) =>
                          updateGreeting('senderEmail', event.target.value)
                        }
                        required
                      />
                    </div>
                    <div className="ep-form-field">
                      <label className="ep-label" htmlFor="egreeting-sender-name">
                        Sender name *
                      </label>
                      <input
                        id="egreeting-sender-name"
                        className="ep-input"
                        value={greeting.senderName}
                        onChange={(event) =>
                          updateGreeting('senderName', event.target.value)
                        }
                        required
                      />
                    </div>
                  </div>

                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="egreeting-message">
                      Greeting text
                    </label>
                    <textarea
                      id="egreeting-message"
                      className="ep-input"
                      maxLength={100}
                      rows={3}
                      placeholder="Write a short greeting"
                      value={greeting.message}
                      onChange={(event) =>
                        updateGreeting('message', event.target.value)
                      }
                    />
                    <small>{greeting.message.length}/100 characters</small>
                  </div>

                  <div className="ep-form-field">
                    <label className="ep-label" htmlFor="egreeting-background">
                      Choose a background
                    </label>
                    <select
                      id="egreeting-background"
                      className="ep-input"
                      value={greeting.background}
                      onChange={(event) =>
                        updateGreeting('background', event.target.value)
                      }
                    >
                      <option value="none">Classic cream</option>
                      <option value="lotus">Lotus pink</option>
                      <option value="gold">Temple gold</option>
                    </select>
                  </div>

                  <fieldset className="ep-egreeting-date-field">
                    <legend>Send date</legend>
                    <div className="ep-egreeting-date-selects">
                      <label>
                        Day
                        <select
                          value={greeting.day}
                          onChange={(event) => updateGreeting('day', event.target.value)}
                        >
                          {Array.from({ length: 31 }, (_, index) => index + 1).map(
                            (day) => (
                              <option key={day} value={String(day)}>
                                {day}
                              </option>
                            )
                          )}
                        </select>
                      </label>
                      <label>
                        Month
                        <select
                          value={greeting.month}
                          onChange={(event) => updateGreeting('month', event.target.value)}
                        >
                          {MONTHS.map((month) => (
                            <option key={month}>{month}</option>
                          ))}
                        </select>
                      </label>
                      <label>
                        Year
                        <select
                          value={greeting.year}
                          onChange={(event) => updateGreeting('year', event.target.value)}
                        >
                          {[2026, 2027, 2028].map((year) => (
                            <option key={year}>{year}</option>
                          ))}
                        </select>
                      </label>
                    </div>
                    <label className="ep-egreeting-schedule">
                      <input
                        type="checkbox"
                        checked={greeting.scheduleForLater}
                        onChange={(event) =>
                          updateGreeting('scheduleForLater', event.target.checked)
                        }
                      />
                      Schedule this greeting for the selected date
                    </label>
                  </fieldset>

                  {formError && (
                    <p className="ep-egreeting-error" role="alert" aria-live="polite">
                      {formError}
                    </p>
                  )}

                  <div className="ep-egreeting-form-actions">
                    <button
                      type="button"
                      className="ep-btn ep-btn-outline"
                      onClick={() => setIsPreviewOpen(true)}
                    >
                      <Eye size={16} /> Preview
                    </button>
                    <button type="submit" className="ep-btn ep-btn-primary">
                      <Mail size={16} /> Send Card
                    </button>
                  </div>
                  <p className="ep-egreeting-mailto-note">
                    Send Card opens your email app with the greeting details ready to send.
                  </p>
                </form>
              </div>
            </section>
          )}
        </div>
      </section>

      {isPreviewOpen && selectedPhoto && selectedCategory && (
        <div
          className="ep-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Greeting card preview"
          onClick={(event) => {
            if (event.target === event.currentTarget) setIsPreviewOpen(false);
          }}
        >
          <div className="ep-modal ep-egreeting-preview-modal">
            <div className="ep-modal-header">
              <h2 className="ep-modal-title">eGreeting Preview</h2>
              <button
                type="button"
                className="ep-close-btn"
                onClick={() => setIsPreviewOpen(false)}
                aria-label="Close preview"
              >
                <X size={20} />
              </button>
            </div>
            <div className="ep-modal-body">
              <div className={`ep-egreeting-preview ep-egreeting-preview-${greeting.background}`}>
                <img src={selectedPhoto.src} alt={selectedPhoto.title} />
                <div>
                  <strong>
                    {greeting.namePrefix} {greeting.recipientName || 'Recipient'}
                  </strong>
                  <p>{greeting.message || 'May blessings and happiness be with you.'}</p>
                  <span>With warm wishes, {greeting.senderName || 'Your name'}</span>
                </div>
              </div>
              <p className="ep-egreeting-preview-date">
                {greeting.scheduleForLater ? 'Scheduled for ' : 'Greeting date: '}
                {greeting.day} {greeting.month} {greeting.year}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
