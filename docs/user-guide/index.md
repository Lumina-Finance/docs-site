---
title: User guide
hide_title: true
sidebar_position: 1
description: Step-by-step help with the parts of Lumina Finance that need some setting up.
---

<GuideBanner
  eyebrow="Lumina Finance"
  title="User guide"
  subtitle="Step-by-step help with the parts of the app that need some setting up."
/>

Most of Lumina Finance explains itself on screen. These guides cover the rest: features you set up once, and the ones that work differently from what you might expect.

<GuideCards cards={[
  {
    to: '/user-guide/bank-sync/',
    title: 'Bank sync',
    note: 'Bring in your bank transactions automatically, and check each one before it counts.',
    pages: [
      {title: 'Connecting and linking accounts', to: '/user-guide/bank-sync/connecting-and-linking/'},
      {title: 'Reviewing bank transactions', to: '/user-guide/bank-sync/reviewing-transactions/'},
      {title: 'Sync status and balances', to: '/user-guide/bank-sync/sync-status-and-balances/'},
      {title: 'Linked accounts', to: '/user-guide/bank-sync/linked-accounts/'},
      {title: 'Providers', to: '/user-guide/bank-sync/providers/'},
    ],
  },
  {
    to: '/user-guide/importing/',
    title: 'Importing and exporting',
    note: 'Fill in new transactions with rules, and download all your data.',
    pages: [
      {title: 'Import rules', to: '/user-guide/importing/import-rules/'},
      {title: 'Exporting your data', to: '/user-guide/importing/exporting-data/'},
    ],
  },
  {
    to: '/user-guide/splits-and-refunds/',
    title: 'Splits and refunds',
    note: 'Divide one purchase across categories, and tie a refund to what it paid back.',
  },
]} />
