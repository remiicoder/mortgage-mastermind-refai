import { LANDING } from '../content/landing.js';
import { SiteFooter, SiteHeader } from '../components/SiteChrome.jsx';
import styles from './LegalPage.module.css';

export default function LegalPage({ page }) {
  const content = LANDING[page];

  return (
    <div className="page">
      <title>{content.title}</title>
      <meta name="description" content={content.description} />
      <meta name="robots" content="noindex" />
      <SiteHeader />
      <main id="main" className={`shell ${styles.main}`}>
        <h1>{content.heading}</h1>
        {content.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </main>
      <SiteFooter />
    </div>
  );
}
