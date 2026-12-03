import { useCallback, useEffect, useRef, useState } from 'react';
import styles from './HeadshotCarousel.module.css';

const AUTOPLAY_MS = 3500;
const SWIPE_PX = 30;

function Chevron({ direction }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function offsetFrom(index, active, count) {
  let offset = (index - active) % count;
  if (offset > count / 2) offset -= count;
  if (offset < -count / 2) offset += count;
  return offset;
}

export default function HeadshotCarousel({ photos, label }) {
  const count = photos.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const pointerStart = useRef(null);

  const go = useCallback((step) => setActive((current) => (current + step + count) % count), [count]);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion || count < 2) return undefined;
    const timer = setInterval(() => go(1), AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [paused, reduceMotion, count, go]);

  function onKeyDown(event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      go(-1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      go(1);
    }
  }

  function onPointerDown(event) {
    pointerStart.current = event.clientX;
  }

  function onPointerUp(event) {
    if (pointerStart.current === null) return;
    const delta = event.clientX - pointerStart.current;
    pointerStart.current = null;
    if (Math.abs(delta) >= SWIPE_PX) go(delta < 0 ? 1 : -1);
  }

  if (count === 0) return null;

  return (
    <div
      className={styles.carousel}
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      onKeyDown={onKeyDown}
    >
      <div
        className={styles.viewport}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          pointerStart.current = null;
        }}
        aria-live={paused ? 'polite' : 'off'}
      >
        {photos.map((photo, index) => {
          const offset = offsetFrom(index, active, count);
          const current = offset === 0;
          return (
            <div
              key={photo.src}
              className={styles.slide}
              data-offset={Math.max(-2, Math.min(2, offset))}
              style={{ '--offset': offset }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}`}
              aria-hidden={current ? undefined : 'true'}
            >
              <img
                src={photo.src}
                alt={current ? photo.alt : ''}
                width="132"
                height="132"
                loading="lazy"
                decoding="async"
                draggable="false"
              />
            </div>
          );
        })}
      </div>
      <div className={styles.controls}>
        <button type="button" className={styles.arrow} onClick={() => go(-1)} aria-label="Previous photo">
          <Chevron direction="left" />
        </button>
        <div className={styles.dots}>
          {photos.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              className={styles.dot}
              aria-label={`Show photo ${index + 1} of ${count}`}
              aria-current={index === active ? 'true' : undefined}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
        <button type="button" className={styles.arrow} onClick={() => go(1)} aria-label="Next photo">
          <Chevron direction="right" />
        </button>
      </div>
    </div>
  );
}
