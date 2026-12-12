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

:::warning[You can't add your own transactions on days the bank covers]
Once an account is linked, its transactions come from the bank for [every day from its import's start date onward](linked-accounts.md#adding-your-own-transactions), future days included. You can still add your own before that date.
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

:::warning[Bank sync needs two-factor sign-in]
Before you connect a provider, please [add an authenticator app or a passkey](connecting-and-linking.md#two-factor-sign-in) under <UiPath>Settings → Security</UiPath>. You don't need either if you only sign in with single sign-on.
:::

With those in place and two-factor sign-in on, you're ready to [connect your provider and link your accounts](connecting-and-linking.md).
