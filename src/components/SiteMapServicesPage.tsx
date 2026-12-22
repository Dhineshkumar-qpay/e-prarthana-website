import Link from 'next/link';
import { ArrowUpRight, ChevronDown } from 'lucide-react';

interface SiteMapNode {
  label: string;
  href?: string;
  children?: SiteMapNode[];
}

interface SiteMapSection {
  title: string;
  href?: string;
  children: SiteMapNode[];
}

const SITE_MAP: SiteMapSection[] = [
  {
    title: 'My Account',
    href: '/my-account',
    children: [
      { label: 'Registration', href: '/my-account' },
      { label: 'Login', href: '/my-account' },
      { label: 'Subscription', href: '/monthly-pooja' },
      { label: 'Forgot Password', href: '/my-account' },
    ],
  },
  {
    title: 'Temples',
    href: '/temples',
    children: [
      {
        label: 'Specific Purpose Poojas',
        href: '/specific-purpose',
        children: [
          { label: 'Prosperity, health, wealth, education, and begetting children' },
        ],
      },
      {
        label: 'Pooja Packages',
        href: '/pooja-packages',
        children: [
          { label: 'Pancha Boodha Stala Pooja' },
          { label: 'Navagraha Stala Pooja' },
          { label: 'Aarupadai Veedu Pooja' },
          { label: 'Shakthi Pooja' },
        ],
      },
      {
        label: 'Monthly Poojas',
        href: '/monthly-pooja',
        children: [
          { label: 'Sashti' },
          { label: 'Sadhurthi' },
          { label: 'Pradosham' },
          { label: 'Pournami' },
          { label: 'Krithigai' },
          { label: 'Sivarathri' },
          { label: 'Ekadasi' },
        ],
      },
      {
        label: 'Pooja for Your Star / Raasi',
        href: '/temples',
        children: [
          { label: 'Mesham' },
          { label: 'Rishabam' },
          { label: 'Mithunam' },
          { label: 'Kadakam' },
          { label: 'Simmam' },
          { label: 'Kanya' },
          { label: 'Thulam' },
          { label: 'Viruchigam' },
          { label: 'Dhanusu' },
          { label: 'Magaram' },
          { label: 'Kumbham' },
          { label: 'Meenam' },
        ],
      },
      { label: 'Daily Poojas', href: '/daily-pooja' },
      { label: 'Deity of the Day', href: '/' },
      { label: 'Temple of the Week', href: '/temples' },
      { label: 'Yearly Subscription Pooja Pack - I', href: '/pooja-packages' },
      { label: 'Yearly Subscription Pooja Pack - II', href: '/pooja-packages' },
      { label: 'Sankatahara Chadurthi Pooja', href: '/temples' },
      { label: 'Ashtami Thithi Pooja', href: '/temples' },
      {
        label: 'Gods & Goddesses',
        href: '/temples',
        children: [
          { label: 'Amman', href: '/temples?deity=Amman' },
          { label: 'Ayyappan', href: '/temples?deity=Ayyappan' },
          { label: 'Balaji', href: '/temples?deity=Balaji' },
          { label: 'Ganesh', href: '/temples?deity=Ganesh' },
          { label: 'Hanuman', href: '/temples?deity=Hanuman' },
          { label: 'Krishna', href: '/temples?deity=Krishna' },
          { label: 'Lakshmi', href: '/temples?deity=Lakshmi' },
          { label: 'Murugan', href: '/temples?deity=Murugan' },
          { label: 'Rama', href: '/temples?deity=Rama' },
          { label: 'Sai Baba', href: '/temples?deity=Sai%20Baba' },
          { label: 'Shiva', href: '/temples?deity=Shiva' },
          { label: 'Others', href: '/temples' },
        ],
      },
      {
        label: 'Special Poojas (Festivals & Events)',
        href: '/freebies/festivals',
        children: [
          { label: 'Tamil New Year' },
          { label: 'Chitra Pournami' },
          { label: 'Vaikasi Visakam' },
          { label: 'Mother’s Day Pooja' },
          { label: 'Father’s Day Pooja' },
          { label: 'Akshya Thrithiyai' },
          { label: 'Sani Peyarchi' },
          { label: 'Aadi Krithigai' },
          { label: 'Aadi Velli' },
          { label: 'Narasimha Jayanthi Pooja' },
          { label: 'Guru Peyarchi Pooja' },
          { label: 'Purataasi Saturday Pooja' },
          { label: 'Aaruthra Darisanam' },
          { label: 'Thai Amavasai' },
          { label: 'Ratha Sapthami' },
          { label: 'Dattatreya Jayanthi' },
          { label: 'Aadi Pooram' },
          { label: 'Naga Panchami' },
          { label: 'Aadi Peruku' },
          { label: 'Krishna Jayanthi' },
          { label: 'Aadi Amavasai' },
          { label: 'Aavani Moolam' },
          { label: 'Mahalya Amavasai' },
          { label: 'Saraswati Pooja / Ayudha Pooja' },
          { label: 'Vaikunda Ekadasi' },
          { label: 'Sani Pradosham Pooja' },
          { label: 'Hanuman Jayanthi Pooja' },
          { label: 'Varalakshmi Vratham Pooja' },
          { label: 'Ganesh Chathurthi Pooja' },
          { label: 'Navarathri Pooja' },
          { label: 'Karthigai Deepam Pooja' },
          { label: 'Skanda Sashti Pooja' },
          { label: 'Thai Poosam Pooja' },
          { label: 'Raaghu Peyarchi Pooja' },
          { label: 'Raaghu-Kethu Peyarchi Pooja' },
          { label: 'Vasantha Panchami Pooja' },
          { label: 'Maasi Magham Pooja' },
          { label: 'Maha Sivarathri Pooja' },
          { label: 'Panguni Uttiram Pooja' },
          { label: 'Sri Rama Navami Pooja' },
          { label: 'Nirjala Ekadasi' },
          { label: 'Aparaa Ekadasi Pooja' },
          { label: 'Ugadi Pooja' },
        ],
      },
    ],
  },
  {
    title: 'Temples',
    href: '/temples',
    children: [
      { label: 'Top Temples', href: '/temples' },
      { label: 'Search', href: '/temples' },
      { label: 'Cities', href: '/temples' },
      { label: 'District', href: '/temples' },
      { label: 'Suggest a Temple', href: '/contact' },
    ],
  },
  {
    title: 'Shopping',
    href: '/shopping/solar-lamps',
    children: [{ label: 'Solar Lamps', href: '/shopping/solar-lamps' }],
  },
  {
    title: 'Freebies',
    href: '/freebies/downloads',
    children: [
      { label: 'Downloads', href: '/freebies/downloads' },
      { label: 'eGreetings', href: '/freebies/egreeting' },
      { label: 'Image Gallery', href: '/freebies/image-gallery' },
      { label: 'Mailing List', href: '/contact' },
      { label: 'Panchangam', href: '/panjangam' },
      { label: 'Quotes', href: '/freebies/quotes' },
      { label: 'Reminders', href: '/panjangam' },
      { label: 'Virtual Poojas', href: '/freebies/virtual-pooja' },
      { label: 'Festivals', href: '/freebies/festivals' },
      {
        label: 'RSS Feeds',
        children: [
          { label: 'Image of the Day' },
          { label: 'Religious Trivia' },
          { label: 'Panchangam', href: '/panjangam' },
        ],
      },
      { label: 'Image of the Day', href: '/freebies/image-gallery' },
      { label: 'Google SMS Channel: Free Panchangam SMS Daily' },
    ],
  },
  {
    title: 'About Gods & Goddesses',
    href: '/temples',
    children: [
      { label: 'Amman', href: '/temples?deity=Amman' },
      { label: 'Ayyappan', href: '/temples?deity=Ayyappan' },
      { label: 'Balaji', href: '/temples?deity=Balaji' },
      {
        label: 'Ganesh',
        href: '/temples?deity=Ganesh',
        children: [{ label: '108 Ganesh' }, { label: '32 Ganapathis' }, { label: 'Attributes of Ganesh' }],
      },
      { label: 'Hanuman', href: '/temples?deity=Hanuman' },
      { label: 'Krishna', href: '/temples?deity=Krishna' },
      {
        label: 'Lakshmi',
        href: '/temples?deity=Lakshmi',
        children: [{ label: '108 Lakshmi’s' }],
      },
      { label: 'Murugan', href: '/temples?deity=Murugan' },
      { label: 'Rama', href: '/temples?deity=Rama' },
      { label: 'Sai Baba', href: '/temples?deity=Sai%20Baba' },
      {
        label: 'Shiva',
        href: '/temples?deity=Shiva',
        children: [{ label: '275 Shiva Temples' }, { label: '32 Shiva Lingas' }],
      },
      { label: 'Others', href: '/temples' },
    ],
  },
  {
    title: 'Miscellaneous',
    href: '/contact',
    children: [
      { label: 'Feedback', href: '/contact' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Careers at EPrarthana', href: '/contact' },
      { label: 'About Us', href: '/contact' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Cancellation Policy', href: '/cancellation-return-policy' },
      { label: 'Terms & Conditions', href: '/terms-and-conditions' },
      { label: 'Shipping & Delivery Policy', href: '/shipping-delivery-policy' },
      { label: 'Contact Us', href: '/contact' },
      { label: 'Mobile Zone', href: '/contact' },
      { label: 'Shipping', href: '/shipping-delivery-policy' },
      { label: 'What People Say About EPrarthana.com', href: '/contact' },
      { label: 'What Media Say About EPrarthana.com', href: '/contact' },
    ],
  },
  {
    title: 'Mail Us',
    href: 'mailto:support@eprarthana.com',
    children: [{ label: 'support@eprarthana.com', href: 'mailto:support@eprarthana.com' }],
  },
];

function SiteMapNodeList({ nodes }: { nodes: SiteMapNode[] }) {
  return (
    <ul className="ep-site-map-tree">
      {nodes.map((node) => (
        <li key={node.label}>
          {node.children ? (
            <details className="ep-site-map-node">
              <summary>
                <span>{node.label}</span>
                <ChevronDown size={15} aria-hidden="true" />
              </summary>
              {node.href && (
                <Link className="ep-site-map-node-link" href={node.href}>
                  Open {node.label}
                  <ArrowUpRight size={13} />
                </Link>
              )}
              <SiteMapNodeList nodes={node.children} />
            </details>
          ) : node.href ? (
            <Link className="ep-legal-link" href={node.href}>
              {node.label}
            </Link>
          ) : (
            <span>{node.label}</span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function SiteMapServicesPage() {
  return (
    <div className="ep-shopping-info-page">
      <section className="ep-page-banner">
        <div className="ep-container">
          <span className="ep-section-eyebrow ep-section-eyebrow-light">
            Shopping
          </span>
          <h1 className="ep-page-banner-title">Site Map &amp; Services</h1>
          <p className="ep-page-banner-desc">
            Explore E-Prarthana poojas, temples, shopping, devotional resources,
            account services, and support.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <article className="ep-legal-card">
            <div className="ep-legal-stack ep-site-map-legal-stack">
              <p className="ep-legal-paragraph">
                Use this directory to browse E-Prarthana&apos;s account
                services, poojas, temples, shopping, devotional resources, and
                support information.
              </p>
              {SITE_MAP.map((section, index) => (
                <section className="ep-site-map-section" key={section.title}>
                  <h2 className="ep-card-section-title">
                    <span>{index + 1}. </span>
                    {section.href ? (
                      <Link className="ep-legal-link" href={section.href}>
                        {section.title}
                      </Link>
                    ) : (
                      section.title
                    )}
                  </h2>
                  <SiteMapNodeList nodes={section.children} />
                  {index < SITE_MAP.length - 1 && (
                    <hr className="ep-legal-divider" />
                  )}
                </section>
              ))}
              <div className="ep-hero-cta-row">
                <Link href="/contact" className="ep-btn ep-btn-maroon ep-btn-sm">
                  Contact Support
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
