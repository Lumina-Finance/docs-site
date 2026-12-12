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

Bank sync brings in your bank transactions through a provider, a service that connects to your bank and shares your transactions with Lumina Finance.

## Providers

- [SimpleFIN](providers.md#simplefin)
- [Lunch Flow](providers.md#lunch-flow)
- [Akahu](providers.md#akahu)
- [Pluggy](providers.md#pluggy), for Brazilian banks
- [Enable Banking](providers.md#enable-banking), for European banks

## What you need

- An account with a provider, with your banks added there.
- A personal <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> or <UiElement>Credit card</UiElement> account in Lumina Finance for each bank account you want to sync.
- An authenticator app or a passkey on your Lumina Finance account, for [two-factor sign-in](connecting-and-linking.md#two-factor-sign-in).

## Getting started

1. Please [connect your provider](connecting-and-linking.md#adding-the-connection) under <UiPath>Settings → Bank connections</UiPath>.
2. [Link each account](connecting-and-linking.md#linking-an-account) to its bank account, and choose how far back to import.
3. [Review](reviewing-transactions.md) what comes in, and add each transaction to your ledger.
4. When the import is done, [match the bank's balance](sync-status-and-balances.md#matching-the-banks-balance) if yours is different.

From the day a linked account's import starts, its transactions come from the bank, so you can't [add your own](linked-accounts.md#adding-your-own-transactions) for those days.
