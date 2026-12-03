import { useState } from 'react';
import { SITE } from '../config/site.js';
import { LANDING } from '../content/landing.js';
import styles from './WelcomeVisual.module.css';

function videoSrc(video) {
  if (video.provider === 'youtube') {
    return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(video.id)}?autoplay=1&rel=0`;
  }
  if (video.provider === 'vimeo') {
    const hash = video.hash ? `&h=${encodeURIComponent(video.hash)}` : '';
    return `https://player.vimeo.com/video/${encodeURIComponent(video.id)}?autoplay=1&title=0&byline=0&portrait=0&dnt=1${hash}`;
  }
  return '';
}

export default function WelcomeVisual() {
  const video = SITE.welcomeVideo;
  const ready = Boolean(video?.id && (video.provider === 'youtube' || video.provider === 'vimeo'));
  const [playing, setPlaying] = useState(false);
  const portal = LANDING.assets.portal;

  return (
    <div className={styles.visual}>
      <div className={`${styles.glow} ${styles.glowCyan}`} aria-hidden="true" />
      <div className={`${styles.glow} ${styles.glowRed}`} aria-hidden="true" />
      {ready ? (
        <div className={styles.frame}>
          {playing ? (
            <iframe
              className={styles.video}
              src={videoSrc(video)}
              title={video.title}
              allow="autoplay; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button type="button" className={styles.play} onClick={() => setPlaying(true)}>
              <img src={portal.src} alt="" width={portal.width} height={portal.height} />
              <span>Play welcome video</span>
            </button>
          )}
        </div>
      ) : (
        <img
          className={styles.portal}
          src={portal.src}
          srcSet={portal.srcSet}
          sizes={portal.sizes}
          alt={portal.alt}
          width={portal.width}
          height={portal.height}
          loading="lazy"
          decoding="async"
        />
      )}
    </div>
  );
}
