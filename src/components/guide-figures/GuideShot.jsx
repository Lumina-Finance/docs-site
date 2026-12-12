import React, {useRef} from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useColorMode} from '@docusaurus/theme-common';
import styles from './shot.module.css';

/** Show a screen of the app at the top of a guide, in the theme the reader is using

`name` is the screenshot's file name without its theme or extension, such as
`bank-connections`, and the files sit in static/img/user-guide/ as <name>-light.png and
<name>-dark.png. Clicking the screenshot opens it at full size in a dialogue, which a click
anywhere or Escape closes
*/
export function GuideShot({name, alt, caption, width = 2200, height = 1320}) {
  const sources = {
    light: useBaseUrl(`/img/user-guide/${name}-light.png`),
    dark: useBaseUrl(`/img/user-guide/${name}-dark.png`),
  };
  const {colorMode} = useColorMode();
  const dialogue = useRef(null);

  return (
    <figure className={styles.figure}>
      <button
        type="button"
        className={styles.frame}
        style={{aspectRatio: `${width} / ${height}`}}
        aria-label={`Enlarge screenshot: ${alt}`}
        onClick={() => dialogue.current?.showModal()}>
        <ThemedImage sources={sources} alt={alt} width={width} height={height} className={styles.image} loading="lazy" />
      </button>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
      <dialog ref={dialogue} className={styles.dialogue} aria-label={alt} onClick={() => dialogue.current?.close()}>
        <img src={sources[colorMode] ?? sources.light} alt={alt} width={width} height={height} className={styles.enlarged} />
      </dialog>
    </figure>
  );
}
