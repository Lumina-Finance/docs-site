import React from 'react';
import styles from './art.module.css';

/* The drawings a section's banner shows beside its title, in the banner's own bronze, so each
   follows the light and dark themes. They repeat what the title says, so a screen reader skips them

   Each is drawn on the same grid: centred on x = 180, its middle on y = 132, and shapes that stand
   side by side share their top and bottom edges */

/** The user guide: an open book, a page of text beside a page of ticked steps, and a ribbon */
function Guide() {
  const left = 'M180 88 C156 78 116 78 88 86 V180 C116 172 156 172 180 182 Z';
  const right = 'M180 88 C204 78 244 78 272 86 V180 C244 172 204 172 180 182 Z';
  return (
    <>
      <path className={styles.wash} d={left} />
      <path className={styles.wash} d={right} />
      <path className={styles.line} d={left} />
      <path className={styles.line} d={right} />
      <path className={styles.line} d="M88 180 V186 C116 178 156 178 180 188 C204 178 244 178 272 186 V180" />

      <path className={styles.faint} d="M104 106 H164 M104 118 H164 M104 130 H164 M104 142 H164 M104 154 H140" />

      {[106, 130, 154].map((y) => (
        <g key={y}>
          <rect className={styles.line} x="196" y={y - 6} width="12" height="12" rx="2" />
          <path className={styles.good} d={`M198.5 ${y} L201 ${y + 2.5} L205.5 ${y - 2.5}`} />
          <path className={styles.faint} d={`M216 ${y} H256`} />
        </g>
      ))}

      <path className={styles.ribbon} d="M246 81 V122 L252 116 L258 122 V80" />
    </>
  );
}

/** Bank sync: the bank, a stop for review, and your ledger, standing on one line */
function BankSync() {
  return (
    <>
      <path className={styles.faint} d="M24 180 H336" />

      {/* The bank, centred on x = 84 */}
      <path className={styles.wash} d="M40 108 L84 84 L128 108 Z" />
      <path className={styles.line} d="M40 108 L84 84 L128 108 Z" />
      <rect className={styles.line} x="40" y="108" width="88" height="8" />
      <path className={styles.line} d="M52 122 V164 M68 122 V164 M84 122 V164 M100 122 V164 M116 122 V164" />
      <rect className={styles.line} x="36" y="164" width="96" height="8" />
      <rect className={styles.line} x="30" y="172" width="108" height="8" />

      {/* The way across, stopping for your review halfway */}
      <path className={styles.dashed} d="M142 132 H164 M196 132 H222" />
      <path className={styles.line} d="M217 127 L222 132 L217 137" />
      <circle className={styles.wash} cx="180" cy="132" r="14" />
      <circle className={styles.line} cx="180" cy="132" r="14" />
      <path className={styles.good} d="M174 132 L178 136 L186 127" />

      {/* The ledger, centred on x = 276 */}
      <rect className={styles.wash} x="236" y="84" width="80" height="96" rx="4" />
      <rect className={styles.line} x="236" y="84" width="80" height="96" rx="4" />
      <path className={styles.line} d="M248 84 V180" />
      <rect className={styles.line} x="260" y="102" width="44" height="14" rx="2" />
      <path className={styles.faint} d="M260 134 H304 M260 146 H304 M260 158 H290" />
    </>
  );
}

/** Importing and exporting: a file goes through a rule and comes out tagged, and all of it can go
back out again */
function Importing() {
  return (
    <>
      {/* The file, centred on x = 76 */}
      <path className={styles.wash} d="M40 80 H96 L112 96 V168 H40 Z" />
      <path className={styles.line} d="M40 80 H96 L112 96 V168 H40 Z" />
      <path className={styles.line} d="M96 80 V96 H112" />
      <path className={styles.faint} d="M52 112 H100 M52 124 H96 M52 136 H100 M52 148 H88" />

      <path className={styles.line} d="M122 124 H144 M139 119 L144 124 L139 129" />

      {/* The rule, a funnel on its side, centred on x = 180 */}
      <path className={styles.wash} d="M152 96 V152 L180 134 H208 V114 H180 Z" />
      <path className={styles.line} d="M152 96 V152 L180 134 H208 V114 H180 Z" />

      <path className={styles.line} d="M216 124 H238 M233 119 L238 124 L233 129" />

      {/* The tag the rule gave it, centred on x = 284 */}
      <path className={styles.wash} d="M320 100 H272 L248 124 L272 148 H320 Z" />
      <path className={styles.line} d="M320 100 H272 L248 124 L272 148 H320 Z" />
      <circle className={styles.line} cx="264" cy="124" r="4" />
      <path className={styles.faint} d="M282 118 H306 M282 130 H300" />

      {/* And back out again */}
      <path className={styles.dashed} d="M284 156 V184 H76 V176" />
      <path className={styles.line} d="M71 181 L76 176 L81 181" />
    </>
  );
}

const ART = {guide: Guide, 'bank-sync': BankSync, importing: Importing};

/** One of the drawings above, by name */
export function BannerArt({name}) {
  const Drawing = ART[name];
  if (!Drawing) {
    throw new Error(`No banner drawing is called ${name}`);
  }
  return (
    <svg className={styles.art} viewBox="0 60 360 144" aria-hidden="true" focusable="false">
      <Drawing />
    </svg>
  );
}
