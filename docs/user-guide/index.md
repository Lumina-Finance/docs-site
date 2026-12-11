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
  shot="dashboard"
  alt="The app's dashboard, with this month's spending and the accounts beside it"
/>

These guides cover the parts of Lumina Finance that take a little setting up, or that have more to them than the screen shows. Each topic has its own section in the sidebar.

<GuideCards cards={[
  {
    to: '/user-guide/bank-sync/',
    icon: 'bank',
    title: 'Bank sync',
    note: "Connect a bank through a provider, link each account to the bank account it follows, and review what the bank sends before it reaches your ledger.",
    items: [
      'Connecting and linking accounts',
      'Reviewing bank transactions',
      'Sync status and balances',
      'Linked accounts',
      'A page for each of the five providers',
    ],
  },
  {
    to: '/user-guide/importing/',
    icon: 'funnel',
    title: 'Importing and exporting',
    note: "Write a rule once and it fills in a transaction's merchant, category and tags as it arrives. Take your data out again whenever you want it.",
    items: [
      'Import rules and auto-match',
      'Exporting your data',
    ],
  },
]} />
