---
title: Reviewing bank transactions
description: Add or dismiss what your bank sends, accept the bank's changes, and see how pending transactions and a large backlog work.
---

Everything a linked account's bank sends waits for your review before it changes your ledger. In review, you give each transaction a merchant and a category, decide what to do when the bank changes something, and dismiss anything you don't want.

## Where items wait

Items waiting for review appear in a block titled <UiElement>Waiting for review</UiElement> above the transaction list, on <UiElement>Transactions</UiElement> and on each linked account's page. The block says "Bank items stay out of every balance until you add them to your ledger." On <UiElement>Transactions</UiElement>, it follows the account filter, so filtering to one account shows only that account's items.

The block shows the first four items. Choose <UiElement>Show all</UiElement> with the number beside it to see the rest.

There are two kinds of item, and each row says what it needs:

| Kind | The row says | What it is |
|-|-|-|
| New | "Needs merchant and category" | A transaction the bank settled that isn't in your ledger yet |
| Correction | "The bank changed the amount" | A transaction you added that the bank has since changed |

A correction names whatever changed, such as "The bank changed the amount, date and bank description". If the bank sends an amount with more decimal places than your account's currency holds, a new item says "Needs amount, merchant and category", and you type the amount yourself.

SimpleFIN doesn't report transactions that a bank takes back, so you only see these two kinds.

## Adding a new transaction

Open a new item to see <UiElement>Review bank item</UiElement>. A card shows exactly what the bank sent: the bank account, the description, the amount, the date and when the app received it. The form already has the account, type, amount and date from the bank, so usually you add only a merchant and a category.

When everything looks right, choose <UiElement>Add to ledger</UiElement>. The transaction joins your ledger and counts toward your balances from then on.

To work through a long list, turn on <UiElement>Keep window open</UiElement> ("Review one item after another"), and the next item opens as soon as you add or dismiss one.

:::tip[Tidy names as you go]
Bank descriptions often carry store numbers and locations, such as "COSTCO WHOLESALE #1234 TORONTO ON". Pick the same merchant each time to keep your reports tidy. The card keeps the bank's original description for you to check.
:::

### Dismissing a transaction

Choose <UiElement>Dismiss</UiElement> for a transaction you don't want in your ledger, then <UiElement>Yes, dismiss</UiElement> to confirm. The item leaves the list and stays gone when the bank sends it again. A dismissal can't be undone, so take a second look first.

### Working with several items

On <UiElement>Transactions</UiElement>, you can select several waiting items along with your transactions. <UiElement>Dismiss</UiElement> then dismisses the selected items together. To add them together instead, choose a merchant and a category in the bulk edit.

## Corrections

Banks sometimes change a transaction after it settles. When that happens to one you added, a correction waits for your review. It opens <UiElement>Review bank change</UiElement>, with a table that compares what is <UiElement>In your ledger</UiElement> with what came <UiElement>From bank</UiElement> for the date, the amount and the bank description.

- <UiElement>Accept bank change</UiElement> updates your transaction to the bank's values.
- <UiElement>Keep current value</UiElement> leaves your transaction as it is.

Your merchant, category and notes stay the same either way. Nothing changes until you choose.

## Pending transactions

A strip above the list shows transactions the bank hasn't settled, such as "3 pending" with "Not in your balance until settlement". Open it to see each one and when the app last checked it.

Pending transactions are for your information. You can't add or edit them, and they don't count toward any balance or report. Each sync replaces the strip with what the bank reports as pending right then. Once a transaction settles, it arrives as a new item to review. If the bank drops it, it leaves the strip.

Records with no amount appear in a separate strip, such as "1 hold" with "$0.00 records, not in your ledger or balances". Dismiss one with <UiElement>Dismiss</UiElement>, then <UiElement>Yes, dismiss</UiElement>.

## When items pile up

When an account collects many new items, the app warns you and then pauses its syncing, so the list stops growing while you are away.

| New items waiting | What happens |
|-|-|
| 80 to 99 | The account shows a status such as <UiElement>85 new to review</UiElement>, and the block says "85 new to review in Everyday. Sync pauses at 100." |
| 100 or more | Syncing stops. The status reads <UiElement>Paused · 105 new to review</UiElement>, and the block says "Sync resumes at 50 or fewer." |
| 50 or fewer, after a pause | Syncing resumes, and the next sync catches up on what the bank reported meanwhile. |

Only new items count. The pause applies to that account, so other accounts on the connection keep syncing. An import always runs to its end however many items it finds, so a long import can leave an account paused. Working through the list brings it back.

## Bank transactions in your ledger

Once you add a bank transaction, a bank icon appears beside it in the list. Hover over or tap the icon to see "From SimpleFIN". If you edited a value the bank sent, the tooltip adds "You edited a value from the bank". When a correction for it is waiting, a <UiElement>Needs review</UiElement> marker beside the icon takes you to the item.

You can edit a bank transaction's date, amount, merchant, category and notes like any other. When you open one, the card beside the form shows what the bank sent. If you changed the date or the amount, the bank's value appears under the field with <UiElement>Restore bank value</UiElement> to put it back. While the account is linked, a bank transaction can't be deleted or moved to another account, as [Linked accounts](linked-accounts.md#editing-moving-and-deleting-bank-transactions) explains.
