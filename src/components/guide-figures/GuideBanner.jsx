import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './banner.module.css';

/** Open a section's own page with the brand's plaster wall, the page's title and a picture of
the app, which runs to the banner's edge

The page carrying one sets `hide_title: true`, so this heading is the page's only first-level
heading. `shot` names the pictures in static/img/user-guide/ without their theme or extension
*/
export function GuideBanner({eyebrow, title, subtitle, shot, alt}) {
  const sources = {
    light: useBaseUrl(`/img/user-guide/${shot}-light.png`),
    dark: useBaseUrl(`/img/user-guide/${shot}-dark.png`),
  };

  return (
    <section className={styles.banner}>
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
