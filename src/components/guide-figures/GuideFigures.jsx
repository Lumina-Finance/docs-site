import React from 'react';
import styles from './styles.module.css';

/* The user guide's figures, drawn as print would set them: hairlines, type and the brand's bronze,
   with no boxes, icons or arrows */

function Caption({children}) {
  if (!children) return null;
  return <figcaption className={styles.caption}>{children}</figcaption>;
}

/** Show where something travels, as stops along one line. The last stop is filled, as the place
the journey ends */
export function GuideFlow({steps = [], caption}) {
  return (
    <figure className={styles.figure}>
      <ol className={`${styles.track} ${styles.flow}`} style={{'--count': steps.length}}>
        {steps.map((step) => (
          <li className={styles.stop} key={step.title}>
            <span className={styles.dot} aria-hidden="true" />
            <span className={styles.title}>{step.title}</span>
            {step.note && <span className={styles.note}>{step.note}</span>}
          </li>
        ))}
      </ol>
      <Caption>{caption}</Caption>
    </figure>
  );
}

/** Show an order of work, as numbered steps under a rule each */
export function GuideSteps({steps = [], caption}) {
  return (
    <figure className={styles.figure}>
      <ol className={`${styles.track} ${styles.steps}`} style={{'--count': steps.length}}>
        {steps.map((step, index) => (
          <li className={styles.step} key={step.title}>
            <span className={styles.numeral} aria-hidden="true">{index + 1}</span>
            <span className={styles.title}>{step.title}</span>
            {step.note && <span className={styles.note}>{step.note}</span>}
          </li>
        ))}
      </ol>
      <Caption>{caption}</Caption>
    </figure>
  );
}
