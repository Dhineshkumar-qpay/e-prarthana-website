import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Disclaimer | E-Prarthana',
  description:
    'Read the official terms, shipping notice, Archana scheduling terms, and disclaimer for EPrarthana.com.',
};

export default function DisclaimerPage() {
  return (
    <>
      <section className="ep-page-banner">
        <div className="ep-container">
          <h1 className="ep-page-banner-title">Disclaimer</h1>
          <p className="ep-page-banner-desc">
            Important terms regarding website information, temple Archana scheduling, shipping, and service charges on EPrarthana.com.
          </p>
        </div>
      </section>

      <section className="ep-section">
        <div className="ep-container">
          <article className="ep-legal-card">
            <div className="ep-legal-stack">
              <p className="ep-legal-paragraph">
                EPrarthana.com is not responsible for the material you read from the links provided from its pages. EPrarthana.com is not related in anyway to the advertisers on its pages. EPrarthana.com makes no warranties with respect to this web site or its contents, which are provided for use &apos;AS IS&apos;. EPrarthana.com disclaims all warranties, express or implied, with respect to the web site and any web site with which it is linked is accurate, complete or current.
              </p>

              <p className="ep-legal-paragraph">
                In no event shall EPrarthana.com or its employees, agents, suppliers, or contractors be liable for any damages of any kind or character, including without limitation any compensatory, incidental, direct, indirect, special, punitive, or consequential damages, loss of use, loss of data, loss of income or profit, loss of or damage to property, claims of third parties, or other losses of any kind or character, even if EPrarthana.com has been advised of the possibility of such damages or losses, arising out of or in connection with the use of this Web Site or any Web Site with which it is linked.
              </p>

              <p className="ep-legal-paragraph">
                All information contained on this web site, including information relating to temples and products, is for informational purposes only. It is often presented in summary or aggregate form. While EPrarthana.com uses reasonable efforts to include accurate and up to date information in the Site, EPrarthana.com makes no warranties or representations as to its accuracy. Information on this web site may also contain typographical errors. EPrarthana.com assumes no liability or responsibility for any errors or omissions in the content of the Site.
              </p>

              <p className="ep-legal-paragraph">
                Most of the content at EPrarthana.com was gathered from different books, web sites. If you feel that any of the material is owned or copyrighted by you and should not be posted on the internet, please let us know at{' '}
                <a href="mailto:support@eprarthana.com" className="ep-legal-link">
                  support@eprarthana.com
                </a>
                .
              </p>

              <p className="ep-legal-paragraph">
                Utmost care will be taken to make sure that all items are packed well before they are shipped. However EPrarthana.com is not responsible for lost packages and damages while Shipping.
              </p>

              <p className="ep-legal-paragraph">
                Utmost care will be taken to perform the Archana to the temple you have specified and the date you have mentioned. If for any reason the temple is closed on the date of your choice you will be notified by email. There may be occasions when pooja cannot be performed at certain temples due to non availability of agents or any other reason. In such cases you will be sent a mail asking for an alternate temple or arrangements will be made to refund your invoice amount.
              </p>

              <hr className="ep-legal-divider" />

              <div className="ep-legal-notice-box">
                <p className="ep-legal-paragraph">
                  The Archana Cost indicated on our temple pages is not the actual cost for the Archana. It includes our service charges too.
                </p>
                <p className="ep-legal-paragraph">
                  If you disagree with the Privacy policy, please do not read the material on any of our pages.
                </p>
              </div>

              <div className="ep-hero-cta-row">
                <Link href="/contact" className="ep-btn ep-btn-maroon ep-btn-sm">
                  Contact Support
                </Link>
                <Link href="/poojas" className="ep-btn ep-btn-outline ep-btn-sm">
                  Back to Pooja Booking
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
