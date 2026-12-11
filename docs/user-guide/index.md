---
title: User guide
hide_title: true
sidebar_position: 1
description: Guides to using Lumina Finance, grouped by topic.
---

<GuideBanner
  eyebrow="Lumina Finance"
  title="User guide"
  subtitle="The parts of the app worth a walk through, in plain steps."
  art="guide"
/>

These guides cover the parts of Lumina Finance that take a little setting up, or that have more to them than the screen shows.

<GuideCards cards={[
  {
    to: '/user-guide/bank-sync/',
    title: 'Bank sync',
    note: 'Connect your bank through a provider, and review what it sends before it reaches your ledger.',
    pages: [
      {title: 'Connecting and linking accounts', to: '/user-guide/bank-sync/connecting-and-linking/'},
      {title: 'Reviewing bank transactions', to: '/user-guide/bank-sync/reviewing-transactions/'},
      {title: 'Sync status and balances', to: '/user-guide/bank-sync/sync-status-and-balances/'},
      {title: 'Linked accounts', to: '/user-guide/bank-sync/linked-accounts/'},
    ],
  },
  {
    to: '/user-guide/importing/',
    title: 'Importing and exporting',
    note: 'File transactions by rule as they arrive, and take your data out whenever you want it.',
    pages: [
      {title: 'Import rules', to: '/user-guide/importing/import-rules/'},
      {title: 'Exporting your data', to: '/user-guide/importing/exporting-data/'},
    ],
  },
]} />
