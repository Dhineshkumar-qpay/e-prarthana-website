import Link from 'next/link';

const ORDER_FAQS = [
  {
    question: 'How do I order for Archanas / Poojas online?',
    answer: (
      <>
        <p>We&apos;ve made ordering online as simple as possible for you.</p>
        <ol>
          <li>
            Click the &quot;Add to Archana&quot; button for the temple where you
            would like an Archana performed.
          </li>
          <li>
            On the page showing your selected temples, provide the necessary
            shipping information. Registered users can log in to retrieve their
            saved information. Enter the recipient and sender details, add a
            card message, and include any special delivery instructions.
          </li>
          <li>
            Complete any missing shipping information when prompted, then
            carefully check the dates, names, and Nakshatras before placing your
            order.
          </li>
        </ol>
      </>
    ),
  },
  {
    question: 'Why perform Archanas / Poojas?',
    answer: (
      <p>
        An Archana or Pooja is performed to thank a particular God or Goddess
        for their blessings, and to seek divine help and guidance in our future
        endeavors.
      </p>
    ),
  },
  {
    question: 'When will you send the blessings?',
    answer: (
      <p>
        If you choose direct delivery by FedEx or domestic courier, your
        Prasadam and gifts will be shipped after they are received from the
        respective business associates or E-Prarthana staff.
      </p>
    ),
  },
  {
    question:
      'How do I perform Archana to deities other than the main deity in a particular temple?',
    answer: (
      <p>
        Add the temple to your Archana first, then mention the deity you would
        like the Archana performed for in the comments box while entering your
        details.
      </p>
    ),
  },
  {
    question: 'Can I perform Archanas to different temples on different dates?',
    answer: (
      <p>
        Yes. Add all the temples you want to your Archana Basket, then select
        different dates for each temple on the Checkout page.
      </p>
    ),
  },
  {
    question:
      'If I perform Archana to different temples, will I get separate blessings for each?',
    answer: (
      <p>
        Yes. You will receive blessings from each temple in separate covers
        marked with the temple and deity names.
      </p>
    ),
  },
  {
    question: 'Who does the Archana?',
    answer: (
      <p>
        The respective temple priests perform the Archanas. E-Prarthana staff
        or representatives arrange the Archana items and receive the blessings
        and Prasadam after the ritual.
      </p>
    ),
  },
  {
    question: 'I cannot find the temple I am looking for. What do I do?',
    answer: (
      <p>
        We have made every effort to include major temples. If you cannot find
        yours, email us at{' '}
        <a href="mailto:support@eprarthana.com">support@eprarthana.com</a> and
        we will be happy to consider adding it. Search without prefixes such
        as &quot;Sree&quot; or &quot;Arulmigu&quot;; for example, search for
        Kapaleeswarar under &quot;K&quot;.
      </p>
    ),
  },
  {
    question: 'What happens after I place an order?',
    answer: (
      <p>
        You will see a confirmation page after placing your order. It is sent
        securely to our office for processing. After the Archana is performed
        and the blessings are delivered, we will notify you by email.
      </p>
    ),
  },
  {
    question: 'Can I change my order after I have placed it?',
    answer: (
      <p>
        We can help change the delivery address or date as long as your order
        has not started delivery. Email us with your order details and the
        requested change. Once an order is placed, it cannot be cancelled.
      </p>
    ),
  },
];

export default function HowToOrderPage() {
  return (
    <div className="ep-shopping-info-page">
      <section className="ep-page-banner">
        <div className="ep-container">
          <span className="ep-section-eyebrow ep-section-eyebrow-light">
            Shopping
          </span>
          <h1 className="ep-page-banner-title">
            How to Order Poojas | Archana / Pooja FAQ
          </h1>
          <p className="ep-page-banner-desc">
            Guidance for booking temple Archanas, entering order details, and
            receiving blessings.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <article className="ep-legal-card">
            <div className="ep-legal-stack">
              {ORDER_FAQS.map((item) => (
                <section className="ep-order-faq-section" key={item.question}>
                  <h2 className="ep-card-section-title">{item.question}</h2>
                  <div className="ep-legal-paragraph ep-order-faq-answer">
                    {item.answer}
                  </div>
                </section>
              ))}

              <div className="ep-hero-cta-row">
                <Link href="/temples" className="ep-btn ep-btn-maroon ep-btn-sm">
                  Browse Temples
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
