---
title: Bank sync
hide_title: true
description: Sync transactions from your bank automatically, and review each one before it's added to your ledger.
---

<GuideBanner
  eyebrow="User guide"
  title="Bank sync"
  subtitle="Sync transactions from your bank automatically, and review each one before it's added to your ledger."
/>

Bank sync brings transactions from your bank into Lumina Finance automatically, so there's no need to type them in or import a file. It works through a [provider](providers.md), a service that connects to your bank and shares its transactions with Lumina Finance.

:::info[You can't add transactions manually once an account is linked]
Once an account is linked, its transactions come from your bank for [every day from its import's start date onward](connecting-and-linking.md#adding-your-own-transactions), future days included. The app refuses manually created transactions on those days so that nothing is counted twice. Days before that date will still accept manually created transactions, and every day will accept them again once you [disable bank sync](connecting-and-linking.md#unlinking-an-account) for that account.
:::

<DocCardList className="docs-category-cards" />
