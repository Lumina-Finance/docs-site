---
title: Connecting and linking accounts
sidebar_position: 1
description: Connect a provider, link each account to its bank account, choose how far back to import, and set when accounts sync.
---

Once two-factor sign-in is on, bank sync takes two steps to set up. First, connect the provider in Settings so the app can see the bank accounts there, then link each account to its bank account. Only linked accounts sync, since a connection alone imports no transactions.

<GuideSteps
  steps={[
    {title: 'Add two-factor sign-in', note: 'An authenticator app or a passkey, under Settings → Security.'},
    {title: 'Connect a provider', note: 'Paste its credential under Settings → Bank connections.'},
    {title: 'Link an account', note: 'Pick its bank account and how far back to import.'},
  ]}
/>

## Two-factor sign-in {#two-factor-sign-in}

Because a bank connection can read bank accounts, it needs more than a password to protect it.

:::warning[Bank sync needs two-factor sign-in]
Before connecting a provider, please add an authenticator app or a passkey under <UiPath>Settings → Security</UiPath>. You don't need to do this if you are signed in through SSO.

If the last authenticator app or passkey is removed later, bank sync pauses until a new authenticator app or passkey is in place. Transactions that already synced will still stay in the ledger.
:::

## Connecting a provider {#adding-the-connection}

To connect, the app needs a credential from the provider's site, such as a setup token or an API key.

To connect a provider:

1. Get a credential from the provider, following [its steps on the Providers page](providers.md).
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick the provider.
3. Paste the credential and choose <UiElement>Connect</UiElement>.

Once connected, the app lists the bank accounts the provider shares. With most providers, that one connection covers every bank added there, even banks added later, but [Pluggy](providers.md#pluggy) and [Enable Banking](providers.md#enable-banking) need a separate connection for each bank.

## Linking an account {#linking-an-account}

Currently, bank sync supports Checking, Savings, and Credit Card account types.

<GuideClip
  name="link-account"
  dark
  label="Linking a savings account: opening its bank sync status, choosing Link bank account, picking the bank account, choosing where history starts and choosing Link and import"
  caption="Walkthrough of linking a savings account."
/>

To link an account with a bank sync provider:

1. Open the account, choose the status next to <UiElement>Bank sync</UiElement>, then choose <UiElement>Link bank account</UiElement>.
2. Pick the bank account and choose <UiElement>Continue</UiElement>. If a bank account can't be linked, such as an account in another currency, hover over it or tap it to see why.
3. Choose how far back to import.
4. Choose <UiElement>Link and import</UiElement>.

Each imported transaction waits for [review](reviewing-transactions.md) before going into the ledger.

:::tip[Link several accounts in a row to import them together]
The import starts shortly after the last account is linked, so every account linked in a row joins one import and uses a single request from the provider's [daily limit](sync-status-and-balances.md#when-accounts-sync). To import straight away instead, click on <UiElement>Sync now</UiElement>.
:::

The app also offers to link an account right after creating it, and from the connection in Settings.

### Choosing how far back to import {#choosing-where-history-starts}

The import brings in every transaction from the chosen day up to today, and how far back the import can go depends on the [provider](providers.md).

For an account whose transactions were entered by hand, choose <UiElement>After the latest transaction</UiElement>. The import then starts the day after the newest transaction, so nothing comes in twice. An earlier day instead means [dismissing the duplicates](reviewing-transactions.md#dismissing-a-transaction) in review.

:::example[Picking up after the last entry]
A Visa card's transactions were entered by hand up to May 15, 2026. When the card is linked, <UiElement>After the latest transaction</UiElement> starts the import on May 16.
:::

## Choosing when accounts sync {#choosing-when-accounts-sync}

Linked accounts sync once a day, starting within 30 minutes of the <UiElement>Daily sync time</UiElement>. It's 6:00 PM by default, in the profile's timezone, and the setting sits at the top of <UiPath>Settings → Bank connections</UiPath>. A change to the time doesn't start a sync.

## Managing connections

All connections sit under <UiPath>Settings → Bank connections</UiPath>, and opening a connection shows its status, how many requests it has left today, and its bank accounts.

<GuideShot
  name="bank-connections"
  width={2200}
  height={1322}
  alt="A bank connection's details, with its status and requests on the left and its bank accounts on the right"
  caption="Each bank account on the right shows which account in Lumina Finance it's linked to."
/>

To stop using a connection, [disconnect it](linked-accounts.md#disconnecting-a-connection) from the same place.
