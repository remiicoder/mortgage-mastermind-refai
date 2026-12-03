import { Link } from 'react-router-dom';
import { LANDING } from '../content/landing.js';
import { SiteFooter, SiteHeader } from '../components/SiteChrome.jsx';
import styles from './LegalPage.module.css';

export default function ThankYouPage() {
  return (
    <div className="page">
      <title>{LANDING.thankYou.title}</title>
      <meta name="description" content={LANDING.thankYou.description} />
      <meta name="robots" content="noindex" />
      <SiteHeader />
      <main id="main" className={`shell ${styles.main}`}>
        <p className={styles.kicker}>Free membership</p>
        <h1>{LANDING.thankYou.heading}</h1>
        <ol className={styles.steps}>
          {LANDING.thankYou.steps.map((step, index) => (
            <li key={step}>
              <span aria-hidden="true">{index + 1}</span>
              {step}
            </li>
          ))}
        </ol>
        <Link to="/">Back to the Mastermind</Link>
      </main>
      <SiteFooter />
    </div>
  );
}
