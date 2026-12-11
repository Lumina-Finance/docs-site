import React from 'react';
import styles from './art.module.css';

/* The drawings a section's banner shows beside its title: bronze lines with a light wash, in the
   banner's own colours, so each follows the light and dark themes. They repeat what the title
   says, so a screen reader skips them */

function Sparkle({x, y, size = 1}) {
  const s = 8 * size;
  const t = 2 * size;
  return (
    <path
      className={styles.mark}
      d={`M${x} ${y - s} L${x + t} ${y - t} L${x + s} ${y} L${x + t} ${y + t} L${x} ${y + s} L${x - t} ${y + t} L${x - s} ${y} L${x - t} ${y - t} Z`}
    />
  );
}

/** The user guide: an open book, one page of text and one of ticked steps, with a ribbon */
function Guide() {
  return (
    <>
      <path className={styles.wash} d="M180 70 C150 58 112 58 84 66 L84 176 C112 168 150 168 180 180 Z" />
      <path className={styles.wash} d="M180 70 C210 58 248 58 276 66 L276 176 C248 168 210 168 180 180 Z" />
      <path className={styles.line} d="M180 70 C150 58 112 58 84 66 L84 176 C112 168 150 168 180 180" />
      <path className={styles.line} d="M180 70 C210 58 248 58 276 66 L276 176 C248 168 210 168 180 180" />
      <path className={styles.line} d="M180 70 L180 180" />
      <path className={styles.line} d="M84 176 L84 183 C112 175 150 175 180 187 C210 175 248 175 276 183 L276 176" />

      {/* A page of text */}
      <path className={styles.faint} d="M102 88 L164 92 M102 102 L164 105 M102 116 L150 118 M102 134 L164 136 M102 148 L140 149" />

      {/* A page of steps, each ticked off */}
      {[96, 120, 144].map((y) => (
        <g key={y}>
          <rect className={styles.line} x="198" y={y - 7} width="13" height="13" rx="3" />
          <path className={styles.good} d={`M201 ${y} L204 ${y + 3} L209 ${y - 3}`} />
          <path className={styles.faint} d={`M220 ${y} L${y === 120 ? 246 : 258} ${y - 1}`} />
        </g>
      ))}

      {/* The ribbon marking a place */}
      <path className={styles.ribbon} d="M246 60 L246 98 L253 91 L260 98 L260 59" />

      <Sparkle x={306} y={60} />
      <Sparkle x={62} y={98} size={0.7} />
    </>
  );
}

/** Bank sync: transactions leave the bank, stop for a look, and reach the ledger */
function BankSync() {
  return (
    <>
      {/* The bank */}
      <path className={styles.wash} d="M44 92 L80 70 L116 92 Z" />
      <path className={styles.line} d="M44 92 L80 70 L116 92 Z" />
      <rect className={styles.line} x="44" y="92" width="72" height="8" rx="1" />
      <path className={styles.line} d="M52 106 V146 M66 106 V146 M80 106 V146 M94 106 V146 M108 106 V146" />
      <rect className={styles.line} x="40" y="150" width="80" height="8" rx="1" />
      <rect className={styles.line} x="34" y="158" width="92" height="8" rx="1" />

      {/* The way across, with a stop for review at the top */}
      <path className={styles.dashed} d="M128 112 C158 64 214 64 244 112" />
      <circle className={styles.dot} cx="142" cy="92" r="3.5" />
      <circle className={styles.dot} cx="157" cy="80" r="3.5" />
      <circle className={styles.wash} cx="186" cy="74" r="17" />
      <circle className={styles.line} cx="186" cy="74" r="17" />
      <path className={styles.good} d="M178 74 L184 80 L194 68" />
      <circle className={styles.dot} cx="226" cy="90" r="3.5" />

      {/* The ledger, its last row just added */}
      <rect className={styles.wash} x="252" y="78" width="70" height="90" rx="6" />
      <rect className={styles.line} x="252" y="78" width="70" height="90" rx="6" />
      <path className={styles.line} d="M264 78 V168" />
      <path className={styles.faint} d="M274 98 H310 M274 112 H304 M274 126 H310" />
      <path className={styles.mark} d="M274 140 H300 V146 H274 Z" />
      <path className={styles.good} d="M304 143 L307 146 L313 139" />

      <Sparkle x={312} y={56} size={0.8} />
    </>
  );
}

/** Importing and exporting: a file goes in, a rule sorts each line, and everything can go back out */
function Importing() {
  return (
    <>
      {/* The file coming in */}
      <path className={styles.wash} d="M36 66 H82 L102 86 V170 H36 Z" />
      <path className={styles.line} d="M36 66 H82 L102 86 V170 H36 Z" />
      <path className={styles.line} d="M82 66 V86 H102" />
      <path className={styles.faint} d="M48 104 H90 M48 118 H84 M48 132 H90 M48 146 H78" />

      <path className={styles.line} d="M112 118 H138 M132 112 L138 118 L132 124" />

      {/* The rule, sorting what passes through */}
      <path className={styles.wash} d="M148 84 L148 152 L184 130 L206 130 L206 106 L184 106 Z" />
      <path className={styles.line} d="M148 84 L148 152 L184 130 L206 130 L206 106 L184 106 Z" />

      <path className={styles.line} d="M214 118 H234 M228 112 L234 118 L228 124" />

      {/* Each line, filed */}
      {[
        {y: 90, tone: styles.dot},
        {y: 118, tone: styles.dotGood},
        {y: 146, tone: styles.dotQuiet},
      ].map(({y, tone}) => (
        <g key={y}>
          <rect className={styles.wash} x="244" y={y - 10} width="84" height="20" rx="10" />
          <rect className={styles.line} x="244" y={y - 10} width="84" height="20" rx="10" />
          <circle className={tone} cx="256" cy={y} r="4" />
          <path className={styles.faint} d={`M268 ${y} H${y === 118 ? 304 : 314}`} />
        </g>
      ))}

      {/* And all of it back out again */}
      <path className={styles.dashed} d="M286 166 C258 204 112 204 74 182" />
      <path className={styles.line} d="M83 177 L74 182 L82 189" />

      <Sparkle x={318} y={54} size={0.8} />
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
    <svg className={styles.art} viewBox="0 0 360 240" aria-hidden="true" focusable="false">
      <Drawing />
    </svg>
  );
}
