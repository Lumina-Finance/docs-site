---
title: Connecting and linking accounts
sidebar_position: 1
description: Connect a provider, link each account to its bank account, see what changes while it's linked, and unlink or disconnect when you're done.
---

Once two-factor sign-in is on, bank sync takes two steps to set up. First, connect your provider in Settings so the app can see your bank accounts at that provider, then link each of your accounts to its bank account. Only linked accounts sync, since a connection alone imports no transactions.

<GuideSteps
  steps={[
    {title: 'Add two-factor sign-in', note: 'An authenticator app or a passkey, under Settings → Security.'},
    {title: 'Connect a provider', note: 'Paste its credential under Settings → Bank connections.'},
    {title: 'Link an account', note: 'Pick its bank account and how far back to import.'},
  ]}
/>

## Two-factor sign-in {#two-factor-sign-in}

A bank connection can read your bank accounts, so a password alone isn't enough protection.

:::warning[Add two-factor sign-in before connecting a provider]
Bank sync only works once your account has an authenticator app or a passkey, and you can add either under <UiPath>Settings → Security</UiPath>. You don't need to do this if you are signed in through SSO.

If the last authenticator app or passkey is removed later, bank sync will pause until a new authenticator app or passkey is in place. Transactions that already synced will still stay in your ledger.
:::

## Connecting a provider {#adding-the-connection}

Each provider hands out a credential on its own site, such as a setup token or an API key, and the app uses that credential to obtain data from the data provider.

Generally, to connect a provider:

1. Get an API key/token from your provider, following [its steps on the Providers page](providers.md).
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick your provider.
3. Paste the credential and choose <UiElement>Connect</UiElement>.

Once connected, the app lists your bank accounts from that provider. With most providers, that one connection covers every bank added to the provider, including any banks connected in the future.

## Linking an account {#linking-an-account}

Currently, bank sync supports <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement>, and <UiElement>Credit Card</UiElement> account types.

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

Each imported transaction waits for [review](reviewing-transactions.md) before going into your ledger.

:::tip[Link several accounts in a row to import them together]
The import will start shortly after the last account is linked, so every account linked in a row will join one import and use a single request from the provider's [daily limit](#managing-connections). To import straight away instead, click on <UiElement>Sync now</UiElement>.
:::

### Choosing how far back to import {#choosing-where-history-starts}

The import brings in every transaction from the chosen day up to today, and how far back it can go depends on your [provider](providers.md). For an account that already has transactions, <UiElement>After the latest transaction</UiElement> starts the import the day after your newest transaction, so nothing comes in twice. An earlier day brings in the overlapping days as well, and any duplicates from those days can be [dismissed](reviewing-transactions.md#dismissing-a-transaction) in review.

:::example[Example: linking a card with existing transactions]
For example, a Visa card might already have transactions up to May 15, 2026. When the card is linked with <UiElement>After the latest transaction</UiElement>, the import starts on May 16.
:::

## Choosing when accounts sync {#choosing-when-accounts-sync}

By default, linked accounts sync once a day at 6:00 PM in your local timezone. However, you can change this by editing the <UiElement>Daily sync time</UiElement> in <UiPath>Settings → Bank connections</UiPath>. Changes to <UiElement>Daily sync time</UiElement> will take effect at the next available opportunity.

:::note[Bank sync may sync slightly earlier or later than specified]
This is an expected behaviour. Some data providers require us to space out requests to ensure that syncing stays reliable for everyone, so your daily sync may happen slightly earlier or later than the time you specified. If you must have your data ready by a specific time, we recommend setting the sync time 30 minutes early to ensure any new data will be available to you by the time you review them.
:::

## While an account is linked {#while-an-account-is-linked}

A few things work differently once an account is linked, so that the same transaction never counts twice.

### Adding transactions manually {#adding-your-own-transactions}

Once an account is linked, you will no longer be able to create transactiosn manually. All future transactions will come from your bank for [every day from its import's start date onward](connecting-and-linking.md#adding-your-own-transactions), future days included. The app refuses manually created transactions on those days so that nothing is counted twice. Days before that date will still accept manually created transactions, and this restriction will be removed once [bank sync is disabled](connecting-and-linking.md#unlinking-an-account).

### Changing bank transactions and accounts {#editing-moving-and-deleting-bank-transactions}

Bank transactions can be edited like any other transaction, but while the account is linked, the app doesn't allow:

- moving a bank transaction to another account
- deleting a bank transaction
- archiving the account

All of these will work again once the account is unlinked.

### Matching your bank's balance {#matching-the-banks-balance}

After an account syncs, its <UiElement>Bank link</UiElement> section shows your bank's balance next to your ledger's, with the difference between them. That difference usually comes from items still [waiting for review](reviewing-transactions.md) or [pending transactions](reviewing-transactions.md#pending-transactions).

<GuideShot
  name="bank-link"
  width={2200}
  height={1322}
  alt="An account's Bank link section, with its status, the bank's balance beside the ledger's, and the buttons under them"
  caption="An account's Bank link section shows your bank's balance next to your ledger's."
/>

Because the import starts on [the chosen day](#choosing-where-history-starts), your ledger's balance is missing whatever the account held before then. <UiElement>Record adjustment</UiElement> makes up the missing amount by adding one balance adjustment on the day before the import started, so the two balances match.

Credit cards need one more check. Lumina Finance shows what's owed on a card as a negative balance, but some banks send it as a positive number. If your bank's balance has the opposite sign, please turn on <UiElement>Owed shown as positive</UiElement> next to the bank's balance.

:::example[Example: matching a checking account]
For example, a checking account might be linked starting from Jul 1, 2026, with every imported transaction reviewed. If the bank says $2,480.15 and the ledger says $1,630.40, <UiElement>Record adjustment</UiElement> adds $849.75 on Jun 30, and the difference changes to <UiElement>None</UiElement>.
:::

## Managing connections {#managing-connections}

All connections sit under <UiPath>Settings → Bank connections</UiPath>, and opening a connection shows its status, how many requests it has left today, and its bank accounts.

<GuideShot
  name="bank-connections"
  width={2200}
  height={1322}
  alt="A bank connection's details, with its status and requests on the left and its bank accounts on the right"
  caption="Each bank account on the right shows which account in Lumina Finance it's linked to."
/>

### Unlinking an account {#unlinking-an-account}

To stop an account from syncing, please open its <UiElement>Bank link</UiElement> section, choose <UiElement>Unlink</UiElement> and confirm. 

To start syncing again later, choose <UiElement>Reconnect bank account</UiElement> in the same section, and transactions already in the account won't come in a second time.

### Disconnecting a connection {#disconnecting-a-connection}

To remove a connection, please open it under <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Disconnect</UiElement> and confirm. Every account on it will be unlinked but will still keep its transactions, and connecting again later will need a new credential.

:::danger[Bank connections at the data provider is not automatically unlinked]
If you wish to completely stop data from being exported from your bank, in addition to removing the connection in Lumina Finance, you must also remove the actual bank connection at your chosen data provider. Please consult the relevant documentation at the data provider for details.
:::
