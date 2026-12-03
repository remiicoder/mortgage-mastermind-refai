import { useEffect, useState } from 'react';
import { LANDING } from '../content/landing.js';
import Button from './Button.jsx';
import styles from './StickyCta.module.css';

export default function StickyCta({ onOpen }) {
  const [mobile, setMobile] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 767px)');
    const update = () => setMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const heroCta = document.getElementById('hero-cta');
    if (!heroCta || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), { threshold: 0.2 });
    observer.observe(heroCta);
    return () => observer.disconnect();
  }, []);

  if (!mobile || !visible) return null;

  return (
    <div className={styles.bar}>
      <Button block onClick={onOpen} aria-haspopup="dialog">
        {LANDING.stickyCta}
      </Button>
    </div>
  );
}
