---
title: Sync status and balances
sidebar_position: 3
description: Check an account's sync status, sync on demand, get syncing going again, and match your balance to the bank's.
---

Each linked account shows its sync status next to <UiElement>Bank sync</UiElement> on its page. Choose the status to open the account's <UiElement>Bank link</UiElement> section, where the ⓘ explains what the status means and what to do.

<GuideShot
  name="bank-link"
  width={2200}
  height={1322}
  alt="An account's Bank link section, with its status, the bank's balance beside the ledger's, and the buttons under them"
  caption="This is an account's Bank link section after a sync."
/>

## When accounts sync

Each linked account syncs once a day, shortly after your [daily sync time](connecting-and-linking.md#choosing-when-accounts-sync). If you'd like to check for new transactions sooner, please choose <UiElement>Sync now</UiElement> in the <UiElement>Bank link</UiElement> section, and if the account can't sync right now, the button tells you why.

Every account on a connection shares that connection's daily limit on requests to your provider, and you can see how many are left in the connection's details in Settings.

## When syncing stops {#when-syncing-stops}

Each of these three statuses means the account can't sync until you do something, and you'll also get an email when one of them starts.

### Needs bank sign-in {#needs-bank-sign-in}

Your bank wants you to sign in again at your provider. Only the accounts at that bank are affected, and once you've signed in there, please choose <UiElement>Sync now</UiElement> or wait for the next daily sync.

### Needs reconnection {#needs-reconnection}

Your provider no longer accepts the connection, usually because its access was removed on the provider's site. Every account on the connection stops syncing until you reconnect:

1. Please create a new credential on your provider's site.
2. Open <UiPath>Settings → Bank connections</UiPath>, open the connection and choose <UiElement>Reconnect</UiElement>.
3. Paste the new credential and choose <UiElement>Reconnect</UiElement> again.

:::note[Enable Banking needs reconnecting at least every 180 days]
[Enable Banking](providers.md#enable-banking) connections also need reconnecting when your bank sign-in expires, at most 180 days after you signed in. Instead of pasting a credential, you just sign in to your bank again, and your linked accounts carry on from where they stopped.
:::

### Choose bank account {#choose-bank-account}

Your provider now lists a linked bank account differently, so the app needs you to confirm it's the same account. Please choose <UiElement>Choose bank account</UiElement> in the <UiElement>Bank link</UiElement> section, pick the matching bank account and how far back to import, then choose <UiElement>Relink</UiElement>. Once it's relinked, please keep an eye out for duplicates in [review](reviewing-transactions.md).

## Comparing with the bank's balance {#comparing-with-the-banks-balance}

After an account syncs, its <UiElement>Bank link</UiElement> section shows the bank's balance next to yours and the difference between them. If they don't match, it's usually because of items still [waiting for review](reviewing-transactions.md) or [pending transactions](reviewing-transactions.md#pending-transactions).

### Matching the bank's balance {#matching-the-banks-balance}

The import only brings in transactions from [the day you chose](connecting-and-linking.md#choosing-where-history-starts), so your balance is missing whatever the account held before then. To make up for it, choose <UiElement>Record adjustment</UiElement>, and the app adds one balance adjustment on the day before the import started so your balance matches the bank's.

:::example[Matching a checking account]
You linked your checking account starting from Jul 1, 2026, and reviewed everything it brought in. The bank says $2,480.15 and your balance is $1,630.40. <UiElement>Record adjustment</UiElement> adds $849.75 on Jun 30, and the difference changes to <UiElement>None</UiElement>.
:::

### Credit card balances {#credit-card-balances}

Lumina Finance shows what you owe on a credit card as a negative balance, but some banks send it as a positive number. If the bank's balance has the wrong sign, please turn on <UiElement>Owed shown as positive</UiElement> next to it, ideally before you match the card's balance.

## History reminders {#history-reminders}

If your provider sends less history than you asked for, a reminder in the <UiElement>Bank link</UiElement> section shows the day the history actually starts, usually because that's as far back as the bank goes.
