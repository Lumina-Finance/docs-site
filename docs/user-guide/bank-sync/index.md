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

Bank sync brings transactions from your bank into Lumina Finance automatically, so there's no need to type them in or import a file. It works through a provider, a service that connects to your bank and shares its transactions with Lumina Finance.

:::info[You can't add transactions manually once an account is linked]
Once an account is linked, its transactions come from your bank for [every day from its import's start date onward](connecting-and-linking.md#adding-your-own-transactions), future days included. The app refuses manually created transactions on those days, so the same purchase never counts twice, once as your entry and once from your bank. Days before that date will still accept manually created transactions, and every day will accept them again once you [disable bank sync](connecting-and-linking.md#unlinking-an-account) for that account.
:::

Bank sync works through any of these providers:

- [SimpleFIN](providers.md#simplefin)
- [Lunch Flow](providers.md#lunch-flow)
- [Akahu](providers.md#akahu)
- [Pluggy](providers.md#pluggy)
- [Enable Banking](providers.md#enable-banking)

To get started, please set up:

- An account with a provider, with your banks added to it.
- A personal <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> or <UiElement>Credit card</UiElement> account in Lumina Finance for each bank account to sync.

:::warning[Add two-factor sign-in before connecting a provider]
Bank sync only works once your account has [an authenticator app or a passkey](connecting-and-linking.md#two-factor-sign-in), and you can add either under <UiPath>Settings → Security</UiPath>. You don't need to do this if you are signed in through SSO.
:::

With those in place and two-factor sign-in on, the next step is to [connect your provider and link your accounts](connecting-and-linking.md).
