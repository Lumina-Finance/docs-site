import React from 'react';
import {BannerVignette} from './BannerVignettes';
import styles from './banner.module.css';

/** Open a section's own page with the brand's plaster wall, the page's title and one piece of the
app drawn beside it

The page carrying one sets `hide_title: true`, so this heading is the page's only first-level
heading. `vignette` names one of the pieces in BannerVignettes.jsx
*/
export function GuideBanner({eyebrow, title, subtitle, vignette}) {
  return (
    <section className={styles.banner}>
      <div className={styles.frame}>
        <div className={styles.words}>
          {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
          <h1 className={styles.title}>{title}</h1>
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
        </div>
        <BannerVignette name={vignette} />
      </div>
    </section>
  );
}
