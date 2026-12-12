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

Bank sync brings your bank transactions into Lumina Finance, so you don't have to type them in or import a file. It works through a provider, a service that connects to your bank and shares your transactions with apps you allow. You connect the provider once, link each account to its bank account, and the app checks for new transactions every day.

<GuideFlow
  steps={[
    {title: 'Your bank', note: 'Holds the transactions.'},
    {title: 'Your provider', note: 'Shares them with the app.'},
    {title: 'Waiting for review', note: 'You check each one before adding it.'},
    {title: 'Your ledger', note: 'Added transactions count toward your balances.'},
  ]}
/>

New transactions don't change your balances until you review them and add them to your ledger. To make that quicker, [import rules](../importing/import-rules.md) and [auto-match](../importing/import-rules.md#matching-from-your-past-transactions) fill in the merchant and category for you, and if you like, transactions your rules fill in completely can [skip review](../importing/import-rules.md#when-rules-apply).

## Providers

Bank sync works with SimpleFIN, Lunch Flow, Akahu, Pluggy for Brazilian banks and Enable Banking for European banks, and [Providers](providers.md) shows how to set up each one. They're all still marked <UiElement>Beta</UiElement> in the app, and whoever runs your server decides which ones you can use.

## What you need

- An account with a provider, with your banks added there.
- A personal <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> or <UiElement>Credit card</UiElement> account in Lumina Finance for each bank account you want to sync.
- An authenticator app or a passkey on your Lumina Finance account. See [Two-factor sign-in](connecting-and-linking.md#two-factor-sign-in).
- Bank sync turned on for your server. If you don't see <UiElement>Bank connections</UiElement> in Settings, please ask whoever runs your server. If that's you, see [Bank sync](../../self-hosting/bank-sync.md) in the self-hosting guide.

## Getting started

1. Please [connect your provider](connecting-and-linking.md#adding-the-connection) under <UiPath>Settings → Bank connections</UiPath>.
2. [Link each account](connecting-and-linking.md#linking-an-account) to its bank account, and choose how far back to import.
3. [Review](reviewing-transactions.md) what comes in, and add each transaction to your ledger.
4. When the import is done, [match the bank's balance](sync-status-and-balances.md#matching-the-banks-balance) if yours is different.

## Your bank keeps the record

Lumina Finance doesn't try to match bank transactions to ones you entered yourself. Instead, from the day a linked account's import starts, its transactions come from the bank, and you can't add your own for those days. [Linked accounts](linked-accounts.md) explains what this means day to day.
