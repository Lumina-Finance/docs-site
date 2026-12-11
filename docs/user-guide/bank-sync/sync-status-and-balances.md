---
title: Sync status and balances
sidebar_position: 3
description: Read an account's sync status, sync on demand, fix what stops a sync, and match your ledger to the bank's balance.
---

Every linked account shows a short status beside <UiElement>Bank sync</UiElement> on its page, with a coloured dot. Green means up to date, and teal means the app is working on the account. Yellow means it waits on you or on the bank, and red means syncing has stopped until you act. Choose the status to open the account's <UiElement>Bank link</UiElement> section, where the ⓘ beside it explains the status and what to do.

<GuideShot
  name="bank-link"
  width={2200}
  height={1322}
  alt="An account's Bank link section, with its status, the bank's balance beside the ledger's, and the buttons under them"
  caption="An account's bank link, with the bank's balance beside your ledger's and the difference between them."
/>

## When accounts sync

Each linked account syncs once a day, a little after your [daily sync time](connecting-and-linking.md#choosing-when-accounts-sync). For new transactions sooner, please choose <UiElement>Sync now</UiElement> in the <UiElement>Bank link</UiElement> section. If a sync can't run right now, the button says why.

Each connection has a set number of requests a day, shared by every import and sync on it. The connection's details in Settings show how many are left.

## When syncing stops {#when-syncing-stops}

Three statuses need you before the account can sync again. The app also sends you one email when each starts.

### Needs bank sign-in {#needs-bank-sign-in}

Your bank wants you to sign in again on the provider's site. Please sign in there, then choose <UiElement>Sync now</UiElement> or wait for the next daily sync. Only the accounts at that bank stop.

### Needs reconnection {#needs-reconnection}

The provider has stopped accepting the connection, often because its access was revoked on the provider's site. Every account on the connection stops until you reconnect:

1. Please create a new credential on the provider's site.
2. Open <UiPath>Settings → Bank connections</UiPath>, open the connection and choose <UiElement>Reconnect</UiElement>.
3. Paste the new credential and choose <UiElement>Reconnect</UiElement> again.

An Enable Banking connection also needs this when your bank sign-in runs out, at most 180 days after you signed in. For Enable Banking, you sign in at your bank again instead of pasting a credential. Your linked accounts pick up where they stopped.

### Choose bank account {#choose-bank-account}

The provider now lists a linked bank account differently, so the app asks you to confirm the match. Please choose <UiElement>Choose bank account</UiElement> in the <UiElement>Bank link</UiElement> section, pick the matching bank account and where history starts, and choose <UiElement>Relink</UiElement>. Afterwards, please look out for duplicates in review.

## Comparing with the bank's balance {#comparing-with-the-banks-balance}

Once an account has synced, its <UiElement>Bank link</UiElement> section shows the bank's balance beside your ledger's, and the difference between them. Items waiting for review and pending transactions explain most differences.

### Matching the bank's balance {#matching-the-banks-balance}

An import starts on the day you chose, so your ledger leaves out whatever the account held before then. When the balances differ, the section offers to match the bank's balance. Choose <UiElement>Record adjustment</UiElement>, and the app adds one balance adjustment, dated the day before the import started, that closes the gap.

:::example[Matching a chequing account]
You linked your chequing account with history from Jul 1, 2026, and reviewed everything the import brought in. The bank's balance is $2,480.15 and your ledger's is $1,630.40. <UiElement>Record adjustment</UiElement> adds $849.75 on Jun 30, and the difference reads <UiElement>None</UiElement>.
:::

### Credit card balances {#credit-card-balances}

Your ledger keeps what a credit card owes as a negative balance, but some banks send it as a positive number. If the bank's balance shows what you owe with the wrong sign, please turn on <UiElement>Owed shown as positive</UiElement> beside it. Please check this before you match a card's balance.

## History reminders {#history-reminders}

If the provider sends less history than you asked for, a reminder in the <UiElement>Bank link</UiElement> section gives the day its history actually starts. Usually the bank keeps no more history. Choose the reminder's ✕ once you have read it.
