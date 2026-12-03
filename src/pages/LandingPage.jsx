import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { LANDING } from '../content/landing.js';
import { publishedTestimonials, testimonials } from '../content/testimonials.js';
import Button from '../components/Button.jsx';
import FaqList from '../components/FaqList.jsx';
import FeatureIcon, { LockIcon } from '../components/Icons.jsx';
import HeadshotCarousel from '../components/HeadshotCarousel.jsx';
import Highlight from '../components/Highlight.jsx';
import LeadModal from '../components/LeadModal.jsx';
import StickyCta from '../components/StickyCta.jsx';
import WelcomeVisual from '../components/WelcomeVisual.jsx';
import { SiteFooter, SiteHeader } from '../components/SiteChrome.jsx';
import styles from './LandingPage.module.css';

function FormCta({ onClick, children }) {
  return (
    <Button onClick={onClick} aria-haspopup="dialog">
      {children}
    </Button>
  );
}

export default function LandingPage() {
  const quotes = publishedTestimonials(testimonials);
  const modalRef = useRef(null);
  const openForm = () => modalRef.current?.open();
  const location = useLocation();
  const navigate = useNavigate();
  const openSignup = Boolean(location.state?.openSignup);

  useEffect(() => {
    if (!openSignup) return;
    modalRef.current?.open();
    navigate(location.pathname + location.search, { replace: true, state: null });
  }, [openSignup, navigate, location.pathname, location.search]);

  return (
    <div className={`page ${styles.page}`}>
      <title>{LANDING.meta.title}</title>
      <meta name="description" content={LANDING.meta.description} />
      <SiteHeader onLogin={openForm} />
      <main id="main">
        <section className={`shell ${styles.hero}`} aria-labelledby="hero-heading">
          <div className={styles.badgeRow}>
            <p className={`badge ${styles.scarcity}`}>
              <span className={styles.pulse} aria-hidden="true" />
              {LANDING.hero.scarcity}
            </p>
            <p className={`badge ${styles.eyebrow}`}>{LANDING.hero.eyebrow}</p>
          </div>
          <h1 id="hero-heading" className={styles.headline}>
            <Highlight text={LANDING.hero.headline} phrase={LANDING.hero.headlineHighlight} />
          </h1>
          <p className={styles.sub}>{LANDING.hero.subheadline}</p>
          <div id="hero-cta" className={styles.ctaBlock}>
            <FormCta onClick={openForm}>{LANDING.hero.cta}</FormCta>
            <p className={styles.micro}>
              <LockIcon />
              <span>{LANDING.form.micro}</span>
            </p>
            <p className={styles.trust}>{LANDING.hero.trust}</p>
          </div>
          <WelcomeVisual />
        </section>

        <section className={`shell ${styles.section}`} aria-labelledby="problem-heading">
          <div className={styles.copy}>
            <h2 id="problem-heading">{LANDING.problem.heading}</h2>
            <ul className={styles.pains}>
              {LANDING.problem.items.map((item) => (
                <li key={item.text || item.before}>
                  <span>
                    {item.emphasis ? (
                      <>
                        {item.before}
                        <em>{item.emphasis}</em>
                        {item.after}
                      </>
                    ) : (
                      item.text
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p>{LANDING.problem.paragraph}</p>
            <p className={styles.goodNews}>
              <strong>{LANDING.problem.goodNewsLead}</strong>
              {LANDING.problem.goodNews}
            </p>
          </div>
        </section>

        <section className={`shell ${styles.section}`} aria-labelledby="features-heading">
          <div className={styles.sectionHead}>
            <h2 id="features-heading">{LANDING.features.heading}</h2>
            <p>{LANDING.features.subheading}</p>
          </div>
          <ul className={styles.grid}>
            {LANDING.features.items.map((feature) => (
              <li key={feature.title} className={styles.card} data-tone={feature.tone}>
                {feature.image ? (
                  <img
                    className={styles.cardImage}
                    src={feature.image}
                    alt=""
                    width="298"
                    height="149"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <span className={styles.iconWrap} aria-hidden="true">
                    <FeatureIcon name={feature.icon} className={styles.icon} />
                  </span>
                )}
                <h3>{feature.title}</h3>
                <p>{feature.text}</p>
              </li>
            ))}
          </ul>
          <div className={styles.centerCta}>
            <FormCta onClick={openForm}>{LANDING.features.cta}</FormCta>
          </div>
        </section>

        <section className={`shell ${styles.section}`} aria-labelledby="steps-heading">
          <div className={styles.sectionHead}>
            <h2 id="steps-heading">{LANDING.steps.heading}</h2>
          </div>
          <ol className={styles.steps}>
            {LANDING.steps.items.map((step, index) => (
              <li key={step.title}>
                <span className={styles.stepNum} aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className={`shell ${styles.section}`} aria-labelledby="audience-heading">
          <div className={styles.panel}>
            <h2 id="audience-heading">{LANDING.audience.heading}</h2>
            <ul className={styles.checks}>
              {LANDING.audience.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className={`shell ${styles.section}`} aria-labelledby="host-heading">
          <div className={styles.host}>
            <HeadshotCarousel photos={LANDING.host.photos} label={LANDING.host.carouselLabel} />
            <div>
              <h2 id="host-heading">{LANDING.host.heading}</h2>
              {LANDING.host.paragraphs.map((paragraph) => (
                <p key={paragraph} className={styles.hostText}>
                  {paragraph}
                </p>
              ))}
              <ul className={styles.badges}>
                {LANDING.host.badges.map((badge) => (
                  <li key={badge} className="badge">
                    {badge}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {quotes.length > 0 ? (
          <section className={`shell ${styles.section}`} aria-labelledby="stories-heading">
            <div className={styles.sectionHead}>
              <h2 id="stories-heading">{LANDING.testimonials.heading}</h2>
            </div>
            <ul className={styles.grid}>
              {quotes.map((item) => (
                <li key={`${item.name}-${item.suburb}`} className={styles.quote}>
                  <blockquote>
                    <p>{item.quote}</p>
                  </blockquote>
                  <footer>
                    {item.photo ? (
                      <img src={item.photo} alt="" width="48" height="48" loading="lazy" decoding="async" />
                    ) : null}
                    <span>
                      <strong>{item.name}</strong>
                      <span>{item.suburb}</span>
                    </span>
                  </footer>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className={`shell ${styles.section}`} aria-labelledby="faq-heading">
          <div className={styles.sectionHead}>
            <h2 id="faq-heading">{LANDING.faq.heading}</h2>
          </div>
          <FaqList items={LANDING.faq.items} />
        </section>

        <section className={`shell ${styles.section}`} aria-labelledby="close-heading">
          <div className={styles.close}>
            <h2 id="close-heading">
              <Highlight text={LANDING.finalCta.heading} phrase={LANDING.finalCta.headingHighlight} />
            </h2>
            <p>{LANDING.finalCta.text}</p>
            <FormCta onClick={openForm}>{LANDING.finalCta.cta}</FormCta>
            <p className={styles.ps}>
              <strong>{LANDING.finalCta.psLead}</strong> {LANDING.finalCta.ps}
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
      <StickyCta onOpen={openForm} />
      <LeadModal ref={modalRef} />
    </div>
  );
}
