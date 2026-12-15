import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { SubmenuPageContent } from '@/data/submenus';

interface TopicShowcasePageProps {
  content: SubmenuPageContent;
}

export default function TopicShowcasePage({ content }: TopicShowcasePageProps) {
  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <span className="ep-section-eyebrow ep-section-eyebrow-light">
            {content.section}
          </span>
          <h1 className="ep-page-banner-title">{content.title}</h1>
          <p className="ep-page-banner-desc">{content.subtitle}</p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          {content.imageSrc && (
            <div className="ep-submenu-hero-card">
              <img
                src={content.imageSrc}
                alt={content.imageAlt || content.title}
                className="ep-submenu-hero-img"
              />
            </div>
          )}

          <div className="ep-grid-3">
            {content.items.map((item) => (
              <article key={item.title} className="ep-review-card ep-submenu-item-card">
                <div>
                  {item.badge && (
                    <span className="ep-tag-chip">
                      <Sparkles size={12} /> {item.badge}
                    </span>
                  )}
                  <h2 className="ep-card-section-title ep-submenu-item-title">
                    {item.title}
                  </h2>
                  <p className="ep-pooja-temple-tag">{item.subtitle}</p>
                  <p className="ep-contact-card-text">{item.description}</p>
                </div>

                {item.href && item.actionLabel && (
                  <div className="ep-submenu-card-action">
                    <Link href={item.href} className="ep-btn ep-btn-outline ep-btn-sm">
                      {item.actionLabel}
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>

          <div className="ep-section-compact ep-section-header-center">
            <Link href={content.ctaHref} className="ep-btn ep-btn-primary">
              {content.ctaLabel}
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
