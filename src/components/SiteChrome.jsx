import { Link } from 'react-router-dom';
import { LANDING } from '../content/landing.js';
import { PhoneIcon } from './Icons.jsx';

export const OPEN_SIGNUP_STATE = { openSignup: true };

/* Pages without the sign-up dialog send Member login to the landing page, which opens it. */
export function SiteHeader({ onLogin }) {
  const logo = LANDING.assets.logo;
  const copy = LANDING.header;
  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <Link to="/" className="site-logo-link" aria-label={logo.alt}>
          <img className="site-logo" src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} />
        </Link>
        <div className="site-header-actions">
          <a className="site-phone" href={copy.phoneHref} aria-label={copy.phoneLabel}>
            <PhoneIcon />
            <span className="site-phone-number">{copy.phone}</span>
          </a>
          {onLogin ? (
            <button type="button" className="site-login" onClick={onLogin} aria-haspopup="dialog">
              {copy.login}
            </button>
          ) : (
            <Link to="/" state={OPEN_SIGNUP_STATE} className="site-login">
              {copy.login}
            </Link>
          )}
        </div>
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
