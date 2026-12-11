import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './banner.module.css';

/** Place the leaf shade and the sunlight from the page's title, so each page's light falls its
own way and one page always draws the same light

This follows brand.js in the internal repository's release media, with the release image's
pixels on a 1200 wide wall turned into parts of this banner's own width, which varies
*/
function placeLight(title) {
  // FNV-1a, so one title always gives the same seed
  let seed = 2166136261;
  for (const character of title) {
    seed = Math.imul(seed ^ character.charCodeAt(0), 16777619) >>> 0;
  }

  // Mulberry32, a small seeded generator with an even spread
  const random = () => {
    seed = (seed + 0x6d2b79f5) >>> 0;
    let t = seed;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const between = (low, high) => low + random() * (high - low);

  // The shade comes in from a top corner and the sun sits across from it, so the words stay lit
  const fromLeft = random() < 0.5;
  const size = between(75, 96);

  return {
    '--canopy-size': `${size}cqw`,
    '--canopy-x': `${fromLeft ? between(-0.4, -0.2) * size : 100 - between(0.6, 0.8) * size}cqw`,
    '--canopy-y': `${between(-0.38, -0.18) * size}cqw`,
    '--canopy-turn': `${between(-28, 28)}deg`,
    '--canopy-flip': String(fromLeft ? 1 : -1),
    '--sun-x': `${fromLeft ? between(62, 85) : between(15, 38)}%`,
    '--sun-y': `${between(20, 55)}%`,
    '--sun-angle': `${fromLeft ? between(110, 160) : between(200, 250)}deg`,
  };
}

/** Open a section's own page with the brand's wall, the page's title and a picture of the app

The page carrying one sets `hide_title: true`, so this heading is the page's only first-level
heading. `shot` names the pictures in static/img/user-guide/ without their theme or extension
*/
export function GuideBanner({eyebrow, title, subtitle, shot, alt}) {
  const sources = {
    light: useBaseUrl(`/img/user-guide/${shot}-light.png`),
    dark: useBaseUrl(`/img/user-guide/${shot}-dark.png`),
  };

  return (
    <section className={styles.banner} style={placeLight(title)}>
      <div className={styles.wall} aria-hidden="true" />
      <div className={styles.canopy} aria-hidden="true" />
      <div className={styles.frame}>
        <div className={styles.words}>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        <div className={styles.shot}>
          <ThemedImage sources={sources} alt={alt} className={styles.image} width={2200} height={1322} />
        </div>
      </div>
    </section>
  );
}
