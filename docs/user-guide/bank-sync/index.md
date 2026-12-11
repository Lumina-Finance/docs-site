---
title: Bank sync
hide_title: true
description: Bring your bank's transactions into Lumina Finance through a provider, and review each one before it reaches your balances.
---

<GuideBanner
  eyebrow="User guide"
  title="Bank sync"
  subtitle="Your bank's transactions, in your ledger once you have seen them."
  art="bank-sync"
/>

Bank sync brings your bank's transactions into Lumina Finance, so you don't have to type them in or import a file each week. A provider connects to your banks and shares their transactions with apps you allow. You connect once, choose which bank account feeds each of your accounts, and the app checks for new transactions once a day.

<GuideFlow
  steps={[
    {title: 'Your bank', note: 'Holds the transactions.'},
    {title: 'Your provider', note: 'Shares them with the app.'},
    {title: 'Waiting for review', note: 'Each waits for you to look.'},
    {title: 'Your ledger', note: 'What you add counts.'},
  ]}
/>

Nothing your bank sends affects your balances until you review it and add it to your ledger. [Import rules](../importing/import-rules.md) and auto-match fill in the merchant and category for you, and if you like, transactions your rules fully fill in can skip review.

## Providers

Bank sync works with these providers. Each page covers what to get from the provider and what differs about it.

- [SimpleFIN](providers/simplefin.md)
- [Lunch Flow](providers/lunch-flow.md)
- [Akahu](providers/akahu.md)
- [Pluggy](providers/pluggy.md), for Brazilian banks
- [Enable Banking](providers/enable-banking.md), for European banks

The app marks every provider as <UiElement>Beta</UiElement>. Whoever runs your server decides which providers you see.

## What you need

- An account with a provider, with your banks added on the provider's site.
- A personal <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> or <UiElement>Credit card</UiElement> account in Lumina Finance for each bank account you want to sync.
- An authenticator app or a passkey on your Lumina Finance account, as [Two-factor sign-in](connecting-and-linking.md#two-factor-sign-in) explains.
- A server with bank sync turned on. If you don't see <UiElement>Bank connections</UiElement> in Settings, please ask whoever runs your server, or read [Bank sync](../../self-hosting/bank-sync.md) in the self-hosting guide if that is you.

## Getting started

1. Please [connect your provider](connecting-and-linking.md#adding-the-connection) under <UiPath>Settings → Bank connections</UiPath>.
2. [Link each account](connecting-and-linking.md#linking-an-account) to its bank account and choose where its history starts.
3. [Review](reviewing-transactions.md) what arrives, and add each transaction to your ledger.
4. Once the import is done, [match the bank's balance](sync-status-and-balances.md#matching-the-banks-balance) if the two differ.

## Linked days belong to the bank

The app doesn't match bank transactions against ones you typed by hand. Instead, from the day an import starts, the bank supplies the account's transactions, and the app won't take entries by hand on those days. [Linked accounts](linked-accounts.md) explains what that means day to day.
