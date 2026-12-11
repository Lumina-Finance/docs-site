---
title: Importing and exporting
hide_title: true
description: Bring transactions into Lumina Finance, file them with rules you write once, and take your data out again.
---

<GuideBanner
  eyebrow="User guide"
  title="Importing and exporting"
  subtitle="Bring a file in, file it by rule, and take it all out again."
  shot="transaction-import"
  alt="The CSV import screen, with each column of the file matched to a field in the app"
/>

Transactions reach your ledger from a file you import and from a linked bank account. Import rules file both for you, and an export hands everything back in files you can open anywhere.

<GuideCards cards={[
  {
    to: '/user-guide/importing/import-rules/',
    icon: 'funnel',
    title: 'Import rules',
    note: "A rule sets a transaction's merchant, category and tags as it arrives, so the same shop is filed the same way every time. Auto-match fills in what no rule covers.",
  },
  {
    to: '/user-guide/importing/exporting-data/',
    icon: 'file',
    title: 'Exporting your data',
    note: 'Every account, transaction, budget and merchant you own, as CSV files in one archive, for everything or for the dates you choose.',
  },
]} />
