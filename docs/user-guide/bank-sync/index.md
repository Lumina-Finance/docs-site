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

Bank sync brings transactions from the bank into Lumina Finance automatically, so there's no need to type transactions in or import a file. It works through a provider, a service that connects to the bank and shares its transactions with Lumina Finance.

:::info[You can't add your own transactions on days the bank covers]
Once an account is linked, its transactions come from the bank for [every day from its import's start date onward](linked-accounts.md#adding-your-own-transactions), future days included, while days before that date still accept transactions added in the app.
:::

Bank sync works through any of these providers:

- [SimpleFIN](providers.md#simplefin)
- [Lunch Flow](providers.md#lunch-flow)
- [Akahu](providers.md#akahu)
- [Pluggy](providers.md#pluggy)
- [Enable Banking](providers.md#enable-banking)

To get started, please set up:

- An account with a provider, with the banks added there.
- A personal <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> or <UiElement>Credit card</UiElement> account in Lumina Finance for each bank account to sync.

:::warning[Bank sync needs two-factor sign-in]
Before connecting a provider, please [add an authenticator app or a passkey](connecting-and-linking.md#two-factor-sign-in) under <UiPath>Settings → Security</UiPath>. You don't need to do this if you are signed in through SSO.
:::

With those in place and two-factor sign-in on, the next step is to [connect the provider and link the accounts](connecting-and-linking.md).
