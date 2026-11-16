---
title: Reviewing bank transactions
description: Add or dismiss what your bank sends, accept the bank's changes, and see how pending transactions and a large backlog work.
---

Everything a linked account's bank sends waits for your review before it changes your ledger. In review, you give each transaction a merchant and a category, decide what to do when the bank changes something, and dismiss anything unwanted.

## Where items wait

Items waiting for review appear in a block titled <UiElement>Waiting for review</UiElement> above the transaction list, on <UiElement>Transactions</UiElement> and on each linked account's page. The block says "Bank items stay out of every balance until you add them to your ledger." On <UiElement>Transactions</UiElement>, the block follows the account filter, so filtering to one account shows only that account's items.

The block shows the first four items. Choose <UiElement>Show all</UiElement> with the number beside it to see the rest.

There are three kinds of item, and each row names the item's need:

| Kind | The row says | What it is |
|-|-|-|
| New | "Needs merchant and category" | A transaction the bank settled that isn't in your ledger yet |
| Correction | "The bank changed the amount" | A transaction you added that the bank has since changed |
| Removal | "The bank no longer reports this transaction" | A transaction you added that the bank has stopped reporting |

A correction names whatever changed, such as "The bank changed the amount, date and bank description". If the bank sends an amount with more decimal places than your account's currency holds, a new item says "Needs amount, merchant and category", and you type the amount yourself.

Providers differ in whether they report transactions that a bank takes back. A provider that doesn't report them never produces a removal. For SimpleFIN, see [Transactions a bank takes back](providers/simplefin.md#transactions-a-bank-takes-back).

## Adding a new transaction

Open a new item to see <UiElement>Review bank item</UiElement>. A card shows exactly what the bank sent: the bank account, the merchant and the bank's note, the amount, the date and when the app received the item. The form already has the account, type, amount and date from the bank, so usually you add only a merchant and a category.

When everything looks right, choose <UiElement>Add to ledger</UiElement>. The transaction joins your ledger and counts toward your balances from then on.

To work through a long list, turn on <UiElement>Keep window open</UiElement> ("Review one item after another"), and the next item opens as soon as you add or dismiss one.

:::tip[Tidy names as you go]
Bank descriptions often carry store numbers and locations, such as "COSTCO WHOLESALE #1234 TORONTO ON". Pick the same merchant each time to keep your reports tidy. The card keeps the bank's original text under <UiElement>Note</UiElement> for your comparison.
:::

### Dismissing a transaction

Choose <UiElement>Dismiss</UiElement> for a transaction you don't want in your ledger, then <UiElement>Yes, dismiss</UiElement> to confirm. The item leaves the list and stays gone when the bank sends it again. A dismissal is final, so take a second look first.

### Working with several items

On <UiElement>Transactions</UiElement>, you can select several waiting items along with your transactions. <UiElement>Dismiss</UiElement> then dismisses the selected items together. To add the items together instead, choose a merchant and a category in the bulk edit.

## Corrections

Banks sometimes change a transaction after settlement. When that happens to a transaction you added, a correction waits for your review. The correction opens <UiElement>Review bank change</UiElement>, with a table that compares what is <UiElement>In your ledger</UiElement> with what came <UiElement>From bank</UiElement> for the date, the amount and the bank description.

- <UiElement>Accept bank change</UiElement> updates your transaction to the bank's values.
- <UiElement>Keep current value</UiElement> leaves your transaction untouched.

Either choice leaves your merchant, category and notes unchanged. Your transaction stays untouched until your decision.

## Removals

Some providers tell the app that a bank no longer lists a transaction in your ledger. A removal then waits for your review and opens <UiElement>Review bank removal</UiElement>. Its table shows your transaction under <UiElement>In your ledger</UiElement> and "Gone" under <UiElement>Bank</UiElement>.

- <UiElement>Remove from ledger</UiElement> takes the transaction out of your ledger.
- <UiElement>Keep transaction</UiElement> leaves the transaction in your ledger.

Your transaction stays in place until your decision.

## Pending transactions

A strip above the list shows transactions the bank hasn't settled, such as "3 pending" with "Not in your balance until settlement". Open the strip to see each transaction and when the app last checked it.

Pending transactions are for your information. You can't add or edit them, and they don't count toward any balance or report. Each sync replaces the strip with what the bank reports as pending right then. A transaction that settles arrives as a new item to review. A transaction that the bank drops leaves the strip.

Records with no amount appear in a separate strip, such as "1 hold" with "$0.00 records, not in your ledger or balances". Dismiss a record with <UiElement>Dismiss</UiElement>, then <UiElement>Yes, dismiss</UiElement>.

## When items pile up

When an account collects many new items, the app warns you and then pauses its syncing, so the list stops growing while you are away.

| New items waiting | What happens |
|-|-|
| 80 to 99 | The account shows a status such as <UiElement>85 new to review</UiElement>, and the block says "85 new to review in Everyday. Sync pauses at 100." |
| 100 or more | Syncing stops. The status reads <UiElement>Paused · 105 new to review</UiElement>, and the block says "Sync resumes at 50 or fewer." |
| 50 or fewer, after a pause | Syncing resumes, and the next sync catches up on what the bank reported meanwhile. |

The count includes new items only. The pause applies to that account, so other accounts on the connection are unaffected. An import always runs to completion whatever the item count, so a long import can end with a paused account. Working through the list brings the account back.

## Bank transactions in your ledger

Once you add a bank transaction, a bank icon appears beside the transaction in the list. Hover over or tap the icon to see "From" and the provider's name, as in [SimpleFIN's messages](providers/simplefin.md#messages). If you edited a value the bank sent, the tooltip adds "You edited a value from the bank". When a correction for the transaction is waiting, a <UiElement>Needs review</UiElement> marker beside the icon takes you to the item.

You can edit a bank transaction's date, amount, merchant, category and notes like any other. When you open a bank transaction, the card beside the form shows the bank's original data. If you changed the date or the amount, the bank's value appears under the field with <UiElement>Restore bank value</UiElement> to put the value back. While the account is linked, a bank transaction can't be deleted or moved to another account, as covered in [Linked accounts](linked-accounts.md#editing-moving-and-deleting-bank-transactions).
