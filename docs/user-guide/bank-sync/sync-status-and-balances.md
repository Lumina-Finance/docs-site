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

Each linked account syncs once a day, around your [daily sync time](connecting-and-linking.md#choosing-when-accounts-sync). <UiElement>Sync now</UiElement> in the <UiElement>Bank link</UiElement> section checks for new transactions sooner, and if the account can't sync right now, the button says why.

Every account on a connection shares that connection's daily limit on requests to your provider, and the connection's details in Settings show how many are left.

## When syncing stops {#when-syncing-stops}

Each of these three statuses means the account can't sync until something's done about it, and an email lets you know when one of them starts.

### Needs bank sign-in {#needs-bank-sign-in}

Your bank wants a new sign-in at your provider, and only your accounts at that bank are affected. Once the sign-in is done, those accounts pick up again at the next daily sync, or straight away with <UiElement>Sync now</UiElement>.

### Needs reconnection {#needs-reconnection}

Your provider no longer accepts the connection, usually because Lumina Finance's access was removed on the provider's site, so every account on the connection stops syncing until the connection is reconnected.

To reconnect a connection:

1. Create a new credential on your provider's site.
2. Open <UiPath>Settings → Bank connections</UiPath>, open the connection and choose <UiElement>Reconnect</UiElement>.
3. Paste the new credential and choose <UiElement>Reconnect</UiElement> again.

:::info[Enable Banking needs a new bank sign-in within 180 days]
[Enable Banking](providers.md#enable-banking) connections also need reconnecting when your bank sign-in expires, at most 180 days after your last sign-in. This kind of reconnection only needs a new sign-in at your bank, with no credential to paste, and your linked accounts will still carry on from where they stopped.
:::

### Choose bank account {#choose-bank-account}

Your provider now lists a linked bank account differently, so the app needs confirmation that it's the same account. Please open <UiElement>Choose bank account</UiElement> in the <UiElement>Bank link</UiElement> section, pick the matching bank account and how far back to import, then choose <UiElement>Relink</UiElement>. Once it's relinked, please keep an eye out for duplicates in [review](reviewing-transactions.md).

## Comparing with your bank's balance {#comparing-with-the-banks-balance}

After an account syncs, its <UiElement>Bank link</UiElement> section shows your bank's balance next to your ledger's, with the difference between them. When they don't match, it's usually because of items still [waiting for review](reviewing-transactions.md) or [pending transactions](reviewing-transactions.md#pending-transactions).

### Matching your bank's balance {#matching-the-banks-balance}

The import only brings in transactions from [the chosen day](connecting-and-linking.md#choosing-where-history-starts), so your ledger's balance is missing whatever the account held before then. <UiElement>Record adjustment</UiElement> makes up the missing amount by adding one balance adjustment on the day before the import started, so the two balances match.

:::example[Example: matching a checking account]
For example, a checking account might be linked starting from Jul 1, 2026, with every imported transaction reviewed. If the bank says $2,480.15 and the ledger says $1,630.40, <UiElement>Record adjustment</UiElement> adds $849.75 on Jun 30, and the difference changes to <UiElement>None</UiElement>.
:::

### Credit card balances {#credit-card-balances}

Lumina Finance shows what's owed on a credit card as a negative balance, but some banks send it as a positive number. If your bank's balance has the wrong sign, please turn on <UiElement>Owed shown as positive</UiElement> next to the bank's balance, ideally before matching the card's balance.

## History reminders {#history-reminders}

If your provider sends less history than the import asked for, a reminder in the <UiElement>Bank link</UiElement> section shows the day the history actually starts, usually because that's as far back as your bank goes.
