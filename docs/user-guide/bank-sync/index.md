---
title: Bank sync
description: Bring your bank's transactions into Lumina Finance through a provider, and review each one before it reaches your balances.
---

Bank sync brings your bank's transactions into Lumina Finance for you, so you don't have to type them in or import a file each week. A provider connects to your banks and shares their transactions with apps that have your permission. You connect once, choose which bank account feeds each of your accounts, and the app checks for new transactions about once a day.

Nothing your bank sends changes a balance on its own. Each transaction waits for you to add a merchant and a category, so you decide what reaches your ledger.

## Providers

Bank sync works with the providers below. Each provider's page covers what is specific to that provider, such as its credential, its messages, how far back its history reaches and how the provider limits requests.

- [SimpleFIN](providers/simplefin.md)

## What you need

- An account with a provider, with your banks added on the provider's site. You manage your bank logins there.
- A personal account in Lumina Finance for each bank account you want to sync. Accounts shared with a group can't be linked to a bank yet.
- A server with bank sync turned on. If you don't see <UiElement>Bank connections</UiElement> in Settings, ask whoever runs your server, or read [Bank sync](../../self-hosting/bank-sync.md) in the self-hosting guide if that is you.

## Getting started

1. Get your provider's credential, following its page under [Providers](#providers). For SimpleFIN, follow [Getting a setup token](providers/simplefin.md#getting-a-setup-token).
2. In Lumina Finance, open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, choose your provider, paste the credential and choose <UiElement>Connect</UiElement>.
3. Open the account the bank's transactions belong in. Choose the status beside <UiElement>Bank sync</UiElement>, then <UiElement>Link bank account</UiElement>. Pick the bank account, choose where its history starts, and choose <UiElement>Link and import</UiElement>.
4. Review the arriving transactions. Give each new transaction a merchant and a category, then choose <UiElement>Add to ledger</UiElement>.
5. When the import is done, compare the bank's balance with your ledger's. If the two differ, <UiElement>Record adjustment</UiElement> brings them together.

[Connecting and linking accounts](connecting-and-linking.md) covers the first three steps in detail.

## Where your bank's transactions go

Everything your provider sends for an account lands in one of three places:

| Where | What is there | Counts toward your balance |
|-|-|-|
| Pending | Transactions the bank hasn't settled yet, such as a card payment from this morning | No |
| Waiting for review | Settled transactions you haven't added yet, and changes the bank made to ones you added | No |
| Your ledger | Transactions you added, beside everything else in the account | Yes |

You can't add pending transactions. When the bank settles one, a new transaction arrives in the review list.

The app doesn't compare the bank's transactions with the ones you entered by hand. Instead, from the day an import starts, the bank supplies the account's transactions and the app refuses new ones you try to enter by hand on those days. [Linked accounts](linked-accounts.md) explains what that means day to day.

## The guides

- [Connecting and linking accounts](connecting-and-linking.md) covers adding a connection, linking an account to a bank account, and choosing the start of its history.
- [Reviewing bank transactions](reviewing-transactions.md) covers adding, dismissing and correcting what the bank sends, and what happens when many wait at once.
- [Sync status and balances](sync-status-and-balances.md) covers every status an account can show, <UiElement>Sync now</UiElement>, matching the bank's balance, and the history reminders.
- [Linked accounts](linked-accounts.md) covers what changes while an account is linked, and how to unlink an account or disconnect a connection.
