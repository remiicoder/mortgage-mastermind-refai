import { Link } from 'react-router-dom';
import { LANDING } from '../content/landing.js';

export function SiteHeader() {
  const logo = LANDING.assets.logo;
  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <Link to="/" aria-label={logo.alt}>
          <img className="site-logo" src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer-inner">
        <p className="site-footer-disclaimer">{LANDING.footer.disclaimer}</p>
        <p className="site-footer-meta">
          <Link to="/privacy">{LANDING.footer.privacy}</Link>
          <span aria-hidden="true">·</span>
          <Link to="/terms">{LANDING.footer.terms}</Link>
          <span aria-hidden="true">·</span>
          <span>{LANDING.footer.copyright}</span>
        </p>
      </div>
    </footer>
  );
}
