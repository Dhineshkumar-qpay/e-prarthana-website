import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: "FAQ's | E-Prarthana",
  description:
    'Frequently asked questions about booking temple poojas, Sankalpam details, Panjangam timings, and Prasadam delivery.',
};

interface FaqEntry {
  question: string;
  answer: string;
}

const FAQS_LIST: FaqEntry[] = [
  {
    question: 'How do I book an Archana or Homam on E-Prarthana?',
    answer:
      'Choose a ritual from the Pooja Booking or Temples page, click "Book Sankalpam", enter Devotee Name, Gothram, Janma Nakshatram, and your preferred date, then confirm your booking from the Shopping Cart.',
  },
  {
    question: 'What details are required for Sankalpam?',
    answer:
      'We typically need the devotee’s full name, family Gothram, Janma Nakshatram (birth star), and preferred temple/date. If you are unsure of your Gothram or Nakshatram, our support desk can guide you.',
  },
  {
    question: 'What happens if a temple is closed on my selected date?',
    answer:
      'If a temple is closed or unable to perform the Archana on your chosen date, we notify you via email with options to reschedule, select an alternate temple, or receive a refund of your invoice amount.',
  },
  {
    question: 'How long does Prasadam delivery take?',
    answer:
      'Prasadam is carefully packed after the ritual is completed and dispatched via postal/courier partners. Domestic deliveries generally arrive within 3–7 business days depending on your PIN code.',
  },
  {
    question: 'Does the listed Archana price include service charges?',
    answer:
      'Yes. As noted in our Disclaimer, the Archana cost displayed on our pages includes temple offerings as well as E-Prarthana coordination and service charges.',
  },
  {
    question: 'How can I check my booking or courier status?',
    answer:
      'Open About You -> Order Status from the top menu and enter your Order Reference ID (for example EP-2026-10842) or reach out via our Contact Us page.',
  },
];

export default function FaqsPage() {
  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Frequently Asked Questions (FAQ&apos;s)</h1>
          <p className="ep-page-banner-desc">
            Quick answers regarding online temple pooja bookings, Sankalpam details, Prasadam shipping, and Panjangam guidance.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-grid-2">
            {FAQS_LIST.map((item) => (
              <article key={item.question} className="ep-review-card">
                <h2 className="ep-contact-card-title">{item.question}</h2>
                <p className="ep-contact-card-text">{item.answer}</p>
              </article>
            ))}
          </div>

          <div className="ep-section-compact ep-section-header-center">
            <Link href="/contact" className="ep-btn ep-btn-primary">
              Still Have a Question? Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
