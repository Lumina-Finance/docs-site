---
title: Sync status and balances
sidebar_position: 3
description: Check an account's sync status, sync on demand, get syncing going again, and match your balance to the bank's.
---

Each linked account shows its sync status next to <UiElement>Bank sync</UiElement> on its page, with a coloured dot. Green means it's up to date, and teal means the app is working on it. Yellow means it's waiting on you or the bank, and red means syncing has stopped until you fix something. Choose the status to open the account's <UiElement>Bank link</UiElement> section, where the ⓘ explains what the status means and what to do.

<GuideShot
  name="bank-link"
  width={2200}
  height={1322}
  alt="An account's Bank link section, with its status, the bank's balance beside the ledger's, and the buttons under them"
  caption="An account's bank link, with the bank's balance next to yours and the difference between them."
/>

## When accounts sync

Each linked account syncs once a day, shortly after your [daily sync time](connecting-and-linking.md#choosing-when-accounts-sync). To check for new transactions sooner, please choose <UiElement>Sync now</UiElement> in the <UiElement>Bank link</UiElement> section. If it can't sync right now, the button tells you why.

Each connection has a daily limit on requests to your provider, shared by every account on it. The connection's details in Settings show how many are left.

## When syncing stops {#when-syncing-stops}

These three statuses mean the account can't sync until you do something. You'll also get an email when one of them starts.

### Needs bank sign-in {#needs-bank-sign-in}

Your bank wants you to sign in again at your provider. Please sign in there, then choose <UiElement>Sync now</UiElement> or wait for the next daily sync. Only the accounts at that bank are affected.

### Needs reconnection {#needs-reconnection}

Your provider no longer accepts the connection, usually because its access was removed on the provider's site. Every account on the connection stops syncing until you reconnect:

1. Please create a new credential on your provider's site.
2. Open <UiPath>Settings → Bank connections</UiPath>, open the connection and choose <UiElement>Reconnect</UiElement>.
3. Paste the new credential and choose <UiElement>Reconnect</UiElement> again.

Enable Banking connections also need this when your bank sign-in expires, at most 180 days after you signed in. Instead of pasting a credential, you sign in to your bank again. Your linked accounts carry on from where they stopped.

### Choose bank account {#choose-bank-account}

Your provider now lists a linked bank account differently, so the app needs you to confirm it's the same account. Please choose <UiElement>Choose bank account</UiElement> in the <UiElement>Bank link</UiElement> section, pick the matching bank account and how far back to import, then choose <UiElement>Relink</UiElement>. Afterwards, please watch for duplicates in review.

## Comparing with the bank's balance {#comparing-with-the-banks-balance}

After an account syncs, its <UiElement>Bank link</UiElement> section shows the bank's balance next to yours, and the difference between them. Most differences come from items still waiting for review and from pending transactions.

### Matching the bank's balance {#matching-the-banks-balance}

The import only brings in transactions from the day you chose, so your balance is missing whatever the account held before then. When the two balances differ, choose <UiElement>Record adjustment</UiElement>. The app adds one balance adjustment on the day before the import started, so your balance matches the bank's.

:::example[Matching a chequing account]
You linked your chequing account starting from Jul 1, 2026, and reviewed everything it brought in. The bank says $2,480.15 and your balance is $1,630.40. <UiElement>Record adjustment</UiElement> adds $849.75 on Jun 30, and the difference changes to <UiElement>None</UiElement>.
:::

### Credit card balances {#credit-card-balances}

Lumina Finance shows what you owe on a credit card as a negative balance, but some banks send it as a positive number. If the bank's balance has the wrong sign, please turn on <UiElement>Owed shown as positive</UiElement> next to it. Please check this before you match a card's balance.

## History reminders {#history-reminders}

If your provider sends less history than you asked for, a reminder in the <UiElement>Bank link</UiElement> section shows the day the history actually starts. Usually that's as far back as the bank goes. Choose ✕ to close the reminder.
