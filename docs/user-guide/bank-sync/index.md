---
title: Bank sync
description: Bring your bank's transactions into Lumina Finance through SimpleFIN, and review each one before it reaches your balances.
---

Bank sync brings your bank's transactions into Lumina Finance for you, so you don't have to type them in or import a file each week. It works through SimpleFIN Bridge, a service that connects to your banks and shares their transactions with apps you allow. You connect once, choose which bank account feeds each of your accounts, and the app checks for new transactions about once a day.

Nothing your bank sends changes a balance on its own. Each transaction waits for you to add a merchant and a category, so you decide what reaches your ledger.

## What you need

- A SimpleFIN Bridge account with your banks added to it. You sign in to your banks in SimpleFIN Bridge, and Lumina Finance never sees your bank login.
- A personal account in Lumina Finance for each bank account you want to sync. Accounts shared with a group can't be linked to a bank yet.
- A server with bank sync turned on. If you don't see <UiElement>Bank connections</UiElement> in Settings, ask whoever runs your server, or read [Bank sync](../../self-hosting/bank-sync.md) in the self-hosting guide if that is you.

## Getting started

1. Get a setup token from SimpleFIN Bridge, as its own help explains.
2. In Lumina Finance, open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, paste the token and choose <UiElement>Connect</UiElement>.
3. Open the account the bank's transactions belong in. Choose the status beside <UiElement>Bank sync</UiElement>, then <UiElement>Link bank account</UiElement>. Pick the bank account, choose where its history starts, and choose <UiElement>Link and import</UiElement>.
4. Review what arrives. Give each new transaction a merchant and a category, then choose <UiElement>Add to ledger</UiElement>.
5. When the import is done, compare the bank's balance with your ledger's. If they differ, <UiElement>Record adjustment</UiElement> brings them together.

[Connecting and linking accounts](connecting-and-linking.md) covers the first three steps in detail.

## Where your bank's transactions go

Everything SimpleFIN sends for an account lands in one of three places:

| Where | What is there | Counts toward your balance |
|-|-|-|
| Pending | Transactions the bank hasn't settled yet, such as a card payment from this morning | No |
| Waiting for review | Settled transactions you haven't added yet, and changes the bank made to ones you added | No |
| Your ledger | Transactions you added, beside everything else in the account | Yes |

You can't add pending transactions. Once the bank settles one, it arrives in the review list as a new transaction.

The app doesn't compare the bank's transactions with the ones you entered by hand. Instead, from the day an import starts, the bank supplies the account's transactions and the app refuses new ones you try to enter by hand on those days. [Linked accounts](linked-accounts.md) explains what that means day to day.

## The guides

- [Connecting and linking accounts](connecting-and-linking.md) covers adding SimpleFIN, linking an account to a bank account, and choosing where its history starts.
- [Reviewing bank transactions](reviewing-transactions.md) covers adding, dismissing and correcting what the bank sends, and what happens when many wait at once.
- [Sync status and balances](sync-status-and-balances.md) covers every status an account can show, <UiElement>Sync now</UiElement>, matching the bank's balance, and the history reminders.
- [Linked accounts](linked-accounts.md) covers what changes while an account is linked, and how to unlink an account or disconnect SimpleFIN.
