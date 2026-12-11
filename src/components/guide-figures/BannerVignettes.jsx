import React from 'react';
import styles from './vignette.module.css';

/* The small pieces of the app a section's banner shows, rebuilt at full size in the app's own
   colours and type, as the release image's spotlight card is

   Each follows the card of the same name in the internal repository's
   marketing/release-media/releases/v0.15.0.js. Labels come from the app's screens, and merchants,
   dates and amounts are made up. Icons are the app's lucide icons, copied path for path */

function Icon({children}) {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

const Landmark = () => (
  <Icon>
    <path d="M10 18v-7" />
    <path d="M11.119 2.205a2 2 0 0 1 1.762 0l7.84 3.846A.5.5 0 0 1 20.5 7h-17a.5.5 0 0 1-.22-.949z" />
    <path d="M14 18v-7" />
    <path d="M18 18v-7" />
    <path d="M3 22h18" />
    <path d="M6 18v-7" />
  </Icon>
);

const Wand = () => (
  <Icon>
    <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72" />
    <path d="m14 7 3 3" />
    <path d="M5 6v4" />
    <path d="M19 14v4" />
    <path d="M10 2v2" />
    <path d="M7 8H3" />
    <path d="M21 16h-4" />
    <path d="M11 3H9" />
  </Icon>
);

function Row({icon, name, raw, meta, amount, moneyIn}) {
  return (
    <div className={styles.row}>
      <span className={styles.rowIcon}>{icon}</span>
      <div className={styles.rowText}>
        {raw ? <div className={styles.rowRaw}>{raw}</div> : <div className={styles.rowName}>{name}</div>}
        <div className={styles.rowMeta}>{meta}</div>
      </div>
      <span className={moneyIn ? `${styles.amount} ${styles.amountIn}` : styles.amount}>{amount}</span>
    </div>
  );
}

/** Bank sync: three items from the bank, waiting for you to add them */
function BankReview() {
  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <span className={styles.tile}>
          <Landmark />
        </span>
        <span className={styles.title}>Waiting for review</span>
        <span className={styles.button}>Approve all</span>
      </div>
      <Row icon="🛒" name="Northwind Market" meta="Groceries · Dec 2" amount="−$84.20" />
      <Row icon="🚆" name="Harbour Transit" meta="Transport · Dec 2" amount="−$3.35" />
      <Row icon="💼" name="Payroll" meta="Income · Dec 1" amount="+$2,450.00" moneyIn />
    </div>
  );
}

/** Importing and exporting: one rule, and the transaction it filed */
function ImportRule() {
  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <span className={styles.tile}>
          <Wand />
        </span>
        <span className={styles.title}>Import rules</span>
      </div>
      <div className={styles.field}>
        Description contains <code className={styles.code}>NORTHWIND MKT</code>
      </div>
      <div className={styles.field}>
        Merchant <span className={styles.fieldValue}>Northwind Market</span>
      </div>
      <div className={styles.field}>
        Category <span className={styles.fieldValue}>🛒 Groceries</span>
      </div>
      <div className={styles.field}>
        Tags <span className={styles.chip}>household</span>
      </div>
      <div className={styles.divider} />
      <Row icon="🛒" name="Northwind Market" meta="Groceries · Dec 2" amount="−$84.20" />
    </div>
  );
}

/** The user guide as a whole: the bank's own line for a purchase, and the same purchase once a rule
has filed it */
function FromBank() {
  return (
    <div className={styles.card}>
      {/* The tag the app's transaction list shows for a row with no category */}
      <Row icon="🏷️" raw="NORTHWIND MKT 0442" meta="Uncategorized · Dec 2" amount="−$84.20" />
      <div className={styles.link}>
        <span className={styles.chip}>
          <Wand />
          Import rules
        </span>
      </div>
      <Row icon="🛒" name="Northwind Market" meta="Groceries · Dec 2" amount="−$84.20" />
    </div>
  );
}

const VIGNETTES = {
  'bank-review': {
    Card: BankReview,
    label: 'Three bank transactions waiting for review, with an Approve all button',
  },
  'import-rule': {
    Card: ImportRule,
    label: 'An import rule that names the merchant, category and tag for a line from the bank',
  },
  'from-bank': {
    Card: FromBank,
    label: "A line from the bank, filed by an import rule as a grocery purchase",
  },
};

/** One of the vignettes above, by name, read out as a single picture with a description */
export function BannerVignette({name}) {
  const vignette = VIGNETTES[name];
  if (!vignette) {
    throw new Error(`No banner vignette is called ${name}`);
  }
  const {Card, label} = vignette;
  return (
    <div className={styles.vignette} role="img" aria-label={label}>
      <Card />
    </div>
  );
}
