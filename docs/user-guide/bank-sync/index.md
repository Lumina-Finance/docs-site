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

Bank sync brings your bank transactions into Lumina Finance automatically, so you don't have to type them in or import a file. It works through a provider, a service that connects to your bank and shares your transactions with Lumina Finance.

:::warning[Bank sync needs two-factor sign-in]
Before you connect a provider, please [add an authenticator app or a passkey](connecting-and-linking.md#two-factor-sign-in) under <UiPath>Settings → Security</UiPath>. You don't need either if you only sign in with single sign-on.
:::

You can sync your banks through any of these providers:

- [SimpleFIN](providers.md#simplefin)
- [Lunch Flow](providers.md#lunch-flow)
- [Akahu](providers.md#akahu)
- [Pluggy](providers.md#pluggy), for Brazilian banks
- [Enable Banking](providers.md#enable-banking), for European banks

Before you start, please make sure you have:

- An account with a provider, with your banks added there.
- A personal <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> or <UiElement>Credit card</UiElement> account in Lumina Finance for each bank account you want to sync.

Once you have those, getting your first account syncing takes four steps:

1. Please [connect your provider](connecting-and-linking.md#adding-the-connection) under <UiPath>Settings → Bank connections</UiPath>.
2. [Link each account](connecting-and-linking.md#linking-an-account) to its bank account, and choose how far back to import.
3. [Review](reviewing-transactions.md) what comes in, and add each transaction to your ledger.
4. When the import is done, [match the bank's balance](sync-status-and-balances.md#matching-the-banks-balance) if yours is different.

:::note[The bank keeps the record for a linked account]
From the day a linked account's import starts, its transactions come from the bank, so you can't [add your own](linked-accounts.md#adding-your-own-transactions) for those days.
:::
