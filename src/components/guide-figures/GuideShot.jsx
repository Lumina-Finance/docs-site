import React, {useRef} from 'react';
import ThemedImage from '@theme/ThemedImage';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {useColorMode} from '@docusaurus/theme-common';
import styles from './shot.module.css';

/** Show a screen of the app at the top of a guide, in the theme the reader is using

`name` is the screenshot's file name without its theme or extension, such as
`bank-connections`, and the files sit in static/img/user-guide/ as <name>-light.png and
<name>-dark.png. Clicking the screenshot grows it to full size in a dialogue, which the ✕ button,
a click anywhere or Escape shrinks away again
*/
export function GuideShot({name, alt, caption, width = 2200, height = 1320}) {
  const sources = {
    light: useBaseUrl(`/img/user-guide/${name}-light.png`),
    dark: useBaseUrl(`/img/user-guide/${name}-dark.png`),
  };
  const {colorMode} = useColorMode();
  const dialogue = useRef(null);

  // Plays the closing animation before the dialogue leaves, or closes at once when the reader asks
  // for less motion, since no animation will end then
  const close = () => {
    const element = dialogue.current;
    if (!element?.open || element.classList.contains(styles.closing)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      element.close();
      return;
    }
    element.classList.add(styles.closing);
    element.addEventListener(
      'animationend',
      () => {
        element.classList.remove(styles.closing);
        element.close();
      },
      {once: true},
    );
  };

  return (
    <figure className={styles.figure}>
      <button
        type="button"
        className={`${styles.frame} ${styles.enlargeable}`}
        style={{aspectRatio: `${width} / ${height}`}}
        aria-label={`Enlarge screenshot: ${alt}`}
        onClick={() => dialogue.current?.showModal()}>
        <ThemedImage sources={sources} alt={alt} width={width} height={height} className={styles.image} loading="lazy" />
      </button>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
      <dialog
        ref={dialogue}
        className={styles.dialogue}
        aria-label={alt}
        onClick={close}
        onCancel={(event) => {
          event.preventDefault();
          close();
        }}>
        <img src={sources[colorMode] ?? sources.light} alt={alt} width={width} height={height} className={styles.enlarged} />
        <button type="button" className={styles.dismiss} aria-label="Close" onClick={close}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </dialog>
    </figure>
  );
}
