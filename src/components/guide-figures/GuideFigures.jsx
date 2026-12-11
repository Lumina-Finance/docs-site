import React from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

/* Line icons drawn on a 24 by 24 grid, in the current text colour */
const ICONS = {
  bank: <><path d="M3 10.5 12 4.5l9 6" /><path d="M5.5 10.5v7.5M10 10.5v7.5M14 10.5v7.5M18.5 10.5v7.5" /><path d="M3.5 18.5h17" /></>,
  provider: <><path d="M10.5 13.8a3.5 3.5 0 0 0 5 0l2.3-2.3a3.5 3.5 0 0 0-5-5l-1 1" /><path d="M13.5 10.2a3.5 3.5 0 0 0-5 0l-2.3 2.3a3.5 3.5 0 0 0 5 5l1-1" /></>,
  review: <><path d="M4 13.5h4l1.5 2.5h5l1.5-2.5h4" /><path d="M6 5.5h12l2 8v4.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18v-4.5z" /></>,
  ledger: <><path d="M5.5 4.5h11a2 2 0 0 1 2 2v13h-11a2 2 0 0 1-2-2z" /><path d="M9 9h6M9 12.5h4" /></>,
  card: <><path d="M3.5 6.5h17v11h-17z" /><path d="M3.5 10.5h17" /></>,
  clock: <><circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" /></>,
  scale: <><path d="M12 5v14" /><path d="M5 19h14" /><path d="M4.5 8.5h15" /><path d="M2.5 13a3.5 3.5 0 0 0 7 0M14.5 13a3.5 3.5 0 0 0 7 0" /></>,
  funnel: <><path d="M4 5.5h16l-6 7v6.5l-4 1.5v-8z" /></>,
  tag: <><path d="M11.5 4.5H6A1.5 1.5 0 0 0 4.5 6v5.5l8 8a1.5 1.5 0 0 0 2.1 0l5-5a1.5 1.5 0 0 0 0-2.1z" /><path d="M8.2 8.2h.01" /></>,
  sparkle: <><path d="M12 4.5l1.9 4.4 4.4 1.9-4.4 1.9-1.9 4.4-1.9-4.4-4.4-1.9 4.4-1.9z" /><path d="M18 16.5l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" /></>,
  split: <><path d="M3.5 12h4.5" /><path d="M8 12 11.5 7h9M8 12l3.5 5h9" /><path d="m18 4.5 2.5 2.5-2.5 2.5M18 14.5l2.5 2.5-2.5 2.5" /></>,
  file: <><path d="M7 3.5h7l4 4v13H7z" /><path d="M14 3.5v4h4" /><path d="M9.5 12.5h5M9.5 16h3" /></>,
  unlink: <><path d="M9.5 14.5 7 17a3.5 3.5 0 0 1-5-5l2.5-2.5" /><path d="M14.5 9.5 17 7a3.5 3.5 0 0 1 5 5l-2.5 2.5" /><path d="m4 4 16 16" /></>,
  check: <><path d="m5.5 12.5 4.5 4.5L19 7" /></>,
  cross: <><path d="M6.5 6.5 17.5 17.5M17.5 6.5 6.5 17.5" /></>,
};

function Icon({name}) {
  const paths = ICONS[name];
  if (!paths) return null;

  return (
    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths}
    </svg>
  );
}

function Arrow() {
  return (
    <span className={styles.arrow} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 12h14" />
        <path d="m13.5 7 5 5-5 5" />
      </svg>
    </span>
  );
}

function Caption({children}) {
  if (!children) return null;
  return <figcaption className={styles.caption}>{children}</figcaption>;
}

/** Show where something travels, as boxes joined by arrows, or a set of choices with `joined` off */
export function GuideFlow({steps = [], caption, joined = true}) {
  return (
    <figure className={styles.figure}>
      <div className={styles.frame}>
        {steps.map((step, index) => (
          <React.Fragment key={step.title}>
            {joined && index > 0 && <Arrow />}
            <div className={step.muted ? `${styles.node} ${styles.nodeMuted}` : styles.node}>
              {step.icon && (
                <span className={styles.iconBox}>
                  <Icon name={step.icon} />
                </span>
              )}
              <span className={styles.nodeTitle}>{step.title}</span>
              {step.note && <span className={styles.nodeNote}>{step.note}</span>}
            </div>
          </React.Fragment>
        ))}
      </div>
      <Caption>{caption}</Caption>
    </figure>
  );
}

/** Show an order of work, as numbered steps */
export function GuideSteps({steps = [], caption}) {
  return (
    <figure className={styles.figure}>
      <div className={styles.steps}>
        {steps.map((step, index) => (
          <div className={styles.step} key={step.title}>
            <span className={styles.stepNumber} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <span className={styles.nodeTitle}>{step.title}</span>
            {step.note && <span className={styles.nodeNote}>{step.note}</span>}
          </div>
        ))}
      </div>
      <Caption>{caption}</Caption>
    </figure>
  );
}

/** Put the figures a reader looks up most at the top of a page */
export function GuideFacts({items = [], caption}) {
  return (
    <figure className={styles.figure}>
      <div className={styles.facts}>
        {items.map((item) => (
          <div className={styles.fact} key={item.label}>
            <span className={styles.factLabel}>{item.label}</span>
            <span className={styles.factValue}>{item.value}</span>
          </div>
        ))}
      </div>
      <Caption>{caption}</Caption>
    </figure>
  );
}

/** Offer the topics of a section as cards */
export function GuideCards({cards = []}) {
  return (
    <div className={styles.cards}>
      {cards.map((card) => (
        <Link className={styles.card} to={card.to} key={card.to}>
          {card.icon && (
            <span className={styles.iconBox}>
              <Icon name={card.icon} />
            </span>
          )}
          <span className={styles.cardTitle}>{card.title}</span>
          {card.note && <span className={styles.cardNote}>{card.note}</span>}
          {card.items && (
            <ul className={styles.cardItems}>
              {card.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          )}
          <span className={styles.cardAction}>
            {card.action ?? 'Read more'} <span aria-hidden="true">→</span>
          </span>
        </Link>
      ))}
    </div>
  );
}
