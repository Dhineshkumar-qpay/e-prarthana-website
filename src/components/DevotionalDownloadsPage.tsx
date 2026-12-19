import { Download, Image as ImageIcon, Sparkles } from 'lucide-react';
import { AMMAN_GALLERY_PHOTOS } from '@/data/ammanGallery';

export default function DevotionalDownloadsPage() {
  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Devotional Downloads</h1>
          <p className="ep-page-banner-desc">
            Browse and download sacred Amman images for your personal devotional use.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <div className="ep-gallery-god-tabs" aria-label="Image category">
            <span className="ep-gallery-god-btn ep-gallery-god-btn-active">
              <ImageIcon size={15} />
              <span>Amman</span>
            </span>
          </div>

          <section className="ep-gallery-board" aria-labelledby="amman-downloads-title">
            <header className="ep-gallery-board-top">
              <h2 className="ep-gallery-board-title" id="amman-downloads-title">
                Amman Images ({AMMAN_GALLERY_PHOTOS.length})
              </h2>
            </header>

            <div className="ep-gallery-board-subbar">
              <p className="ep-gallery-hint-text">
                <Sparkles size={14} />
                <span>Select an image to download it to your device.</span>
              </p>
            </div>

            <div className="ep-gallery-table-grid">
              {AMMAN_GALLERY_PHOTOS.map((photo) => {
                const extension = photo.src.split('.').pop() || 'jpg';
                return (
                  <a
                    key={photo.id}
                    className="ep-gallery-table-cell ep-download-gallery-item"
                    href={photo.src}
                    download={`${photo.id}.${extension}`}
                    aria-label={`Download ${photo.title}`}
                    title={`Download ${photo.title}`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.title}
                      className="ep-gallery-cell-thumb"
                    />
                    <span className="ep-download-gallery-copy">
                      <span className="ep-gallery-cell-link">{photo.title}</span>
                      <span className="ep-download-gallery-caption">{photo.caption}</span>
                      <span className="ep-download-gallery-action">
                        <Download size={14} />
                        Download image
                      </span>
                    </span>
                  </a>
                );
              })}
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
