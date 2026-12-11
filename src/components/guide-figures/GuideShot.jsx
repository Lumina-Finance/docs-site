import React from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './shot.module.css';

/** Show a screen of the app at the top of a guide, in the theme the reader is using

`name` is the screenshot's file name without its theme or extension, such as
`bank-connections`, and the files sit in static/img/user-guide/ as <name>-light.png and
<name>-dark.png
*/
export function GuideShot({name, alt, caption, width = 2200, height = 1320}) {
  const sources = {
    light: useBaseUrl(`/img/user-guide/${name}-light.png`),
    dark: useBaseUrl(`/img/user-guide/${name}-dark.png`),
  };

  return (
    <figure className={styles.figure}>
      <div className={styles.frame} style={{aspectRatio: `${width} / ${height}`}}>
        <ThemedImage sources={sources} alt={alt} width={width} height={height} className={styles.image} loading="lazy" />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
