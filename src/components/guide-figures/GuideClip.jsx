import React, {useEffect, useState} from 'react';
import {useColorMode} from '@docusaurus/theme-common';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './shot.module.css';

/** Play a short, silent walk-through of a task beside its steps, in the theme the reader is using

`name` is the clip's file name without its theme or extension, such as `link-account`, and
the files sit in static/video/user-guide/ as <name>-light.mp4 and, when `dark` is set,
<name>-dark.mp4. A clip with no dark recording plays its light one in both themes. Readers who
ask for reduced motion get a paused clip with controls
*/
export function GuideClip({name, label, caption, dark = false, width = 1280, height = 800}) {
  const {colorMode} = useColorMode();
  const light = useBaseUrl(`/video/user-guide/${name}-light.mp4`);
  const night = useBaseUrl(`/video/user-guide/${name}-dark.mp4`);
  const src = dark && colorMode === 'dark' ? night : light;
  const [still, setStill] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStill(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <figure className={styles.figure}>
      <div className={styles.frame} style={{aspectRatio: `${width} / ${height}`}}>
        <video
          key={`${src}-${still}`}
          className={styles.image}
          src={src}
          width={width}
          height={height}
          aria-label={label}
          autoPlay={!still}
          controls={still}
          loop
          muted
          playsInline
          preload="metadata"
        />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
