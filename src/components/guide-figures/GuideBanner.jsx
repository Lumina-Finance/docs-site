import React from 'react';
import styles from './banner.module.css';

/** Open a section's own page with the brand's plaster wall, the page's title and the app's mark

The page carrying one sets `hide_title: true`, so this heading is the page's only first-level
heading. The mark's two paths are the website's BrandMark, as its favicon.svg copies them
*/
export function GuideBanner({eyebrow, title, subtitle}) {
  return (
    <section className={styles.banner}>
      <svg className={styles.mark} viewBox="214 165 734 734" aria-hidden="true" focusable="false">
        <path className={styles.stem} d="M290 186 H334 C426 186 499 259 499 351 V486 C499 700 418 878 300 878 H290 Z" />
        <path className={styles.leaf} d="M872 600 C714 606 542 690 396 878 H628 C762 878 872 772 872 646 Z" />
      </svg>
      <div className={styles.words}>
        {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
        <h1 className={styles.title}>{title}</h1>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
    </section>
  );
}
