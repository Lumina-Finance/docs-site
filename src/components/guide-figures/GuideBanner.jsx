import React from 'react';
import {BannerArt} from './BannerArt';
import styles from './banner.module.css';

/** Open a section's own page with the brand's plaster wall, the page's title and a drawing of what
the section is about

The page carrying one sets `hide_title: true`, so this heading is the page's only first-level
heading. `art` names one of the drawings in BannerArt.jsx
*/
export function GuideBanner({eyebrow, title, subtitle, art}) {
  return (
    <section className={styles.banner}>
      <div className={styles.frame}>
        <div className={styles.words}>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        <BannerArt name={art} />
      </div>
    </section>
  );
}
