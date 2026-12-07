---
title: Bank sync
description: Bring your bank's transactions into Lumina Finance through a provider, and review each one before it reaches your balances.
---

Bank sync brings your bank's transactions into Lumina Finance for you, so you don't have to type them in or import a file each week. A provider connects to your banks and shares their transactions with apps that have your permission. You connect once, choose which bank account feeds each of your accounts, and the app checks for new transactions about once a day.

By default, nothing your bank sends changes a balance until you add it to your ledger. Each transaction waits for your review with a merchant and a category to confirm or fill in, so you decide what reaches your ledger. [Auto-match](../import-rules.md#matching-from-your-past-transactions) and your [import rules](../import-rules.md) can fill in the merchant and category ahead of time. If you choose <UiElement>Apply rules and skip review</UiElement>, a scheduled sync adds a transaction straight to your ledger when your rules give it both.

## Providers

Bank sync works with the providers below. Each provider's page covers what is specific to that provider, such as its credential, its messages, how far back its history reaches and how the provider limits requests.

- [SimpleFIN](providers/simplefin.md)
- [Lunch Flow](providers/lunch-flow.md)
- [Akahu](providers/akahu.md)
- [Pluggy](providers/pluggy.md)
- [Enable Banking](providers/enable-banking.md)

The app marks every provider as <UiElement>Beta</UiElement>. Whoever runs your server decides which providers you see.

## What you need

- An account with a provider, with your banks added on the provider's site. You manage your bank logins there.
- A personal account in Lumina Finance for each bank account you want to sync. Only <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> and <UiElement>Credit card</UiElement> accounts can be linked to a bank, and accounts shared with a group can't be linked yet.
- An authenticator app or a passkey on your Lumina Finance account. [Two-factor sign-in](connecting-and-linking.md#two-factor-sign-in) explains why.
- A server with bank sync turned on. If you don't see <UiElement>Bank connections</UiElement> in Settings, ask whoever runs your server, or read [Bank sync](../../self-hosting/bank-sync.md) in the self-hosting guide if that is you.

## Getting started

1. Get your provider's credential, following its page under [Providers](#providers). For SimpleFIN, follow [Getting a setup token](providers/simplefin.md#getting-a-setup-token).
2. In Lumina Finance, open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, choose your provider, fill in its fields and choose <UiElement>Connect</UiElement>. Enable Banking sends you to your bank to sign in, so its button reads <UiElement>Go to your bank</UiElement>.
3. Open the account the bank's transactions belong in. Choose the status beside <UiElement>Bank sync</UiElement>, then <UiElement>Link bank account</UiElement>. Pick the bank account, choose where its history starts, and choose <UiElement>Link and import</UiElement>.
4. Review the arriving transactions. Give each new transaction a merchant and a category, then choose <UiElement>Add to ledger</UiElement>.
5. When the import is done, compare the bank's balance with your ledger's. If the two differ, <UiElement>Record adjustment</UiElement> brings them together.

[Connecting and linking accounts](connecting-and-linking.md) covers the first three steps in detail.

## Where your bank's transactions go

Everything your provider sends for an account lands in one of four places:

| Where | What is there | Counts toward your balance |
|-|-|-|
| Pending | Transactions the bank hasn't settled yet, such as a card payment from this morning | No |
| Holds | Records of no amount, listed for your information | No |
| Waiting for review | Settled transactions you haven't added yet, and changes the bank made to ones you added | No |
| Your ledger | Transactions you added, beside everything else in the account | Yes |

You can't add pending transactions. When the bank settles one, a new transaction arrives in the review list.

The app doesn't compare the bank's transactions with the ones you entered by hand. Instead, from the day an import starts, the bank supplies the account's transactions and the app refuses new ones you try to enter by hand on those days. [Linked accounts](linked-accounts.md) explains what that means day to day.

## The guides

- [Connecting and linking accounts](connecting-and-linking.md) covers adding a connection, linking an account to a bank account, and choosing the start of its history.
- [Reviewing bank transactions](reviewing-transactions.md) covers adding, dismissing and correcting what the bank sends, and what happens when many wait at once.
- [Sync status and balances](sync-status-and-balances.md) covers every status an account can show, <UiElement>Sync now</UiElement>, matching the bank's balance, and the history reminders.
- [Linked accounts](linked-accounts.md) covers what changes while an account is linked, and how to unlink an account or disconnect a connection.
- [Import rules](../import-rules.md) covers how your rules fill in a new transaction's merchant, category and tags, and how auto-match does the same from how you filed similar ones.
