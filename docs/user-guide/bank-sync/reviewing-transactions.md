---
title: Reviewing bank transactions
sidebar_position: 2
description: Add or dismiss what your bank sends, accept the bank's changes, and see how pending transactions and a large backlog work.
---

Everything a linked account's bank sends waits for your review before it changes your ledger, unless you chose <UiElement>Apply rules and skip review</UiElement> in your [import rules](../importing/import-rules.md). In review, you confirm or fill in each transaction's merchant and category, decide what to do when the bank changes something, and dismiss anything unwanted.

<GuideShot
  name="bank-review"
  width={2200}
  height={1322}
  alt="The Review bank item window over the transactions list, with the bank's details beside the form"
  caption="The review window. The card at the side holds the bank's own details, and the form beside it is what joins your ledger."
/>

<GuideFlow
  joined={false}
  caption="The same list carries the bank's corrections and removals for transactions you already added."
  steps={[
    {icon: 'check', title: 'Add to ledger', note: 'Confirm the merchant and category. The item joins your ledger as one transaction.'},
    {icon: 'cross', title: 'Dismiss', note: 'Keep it out of your ledger. A dismissed item stays hidden even if the bank sends it again.'},
    {icon: 'split', title: 'Split into parts', note: 'Divide a transaction you added into as many as 20 parts, each with its own category.'},
  ]}
/>

## Where items wait

Items waiting for review appear in a block titled <UiElement>Waiting for review</UiElement> above the transaction list, on <UiElement>Transactions</UiElement> and on each linked account's page. The block says "Imported items stay out of every balance until you add them to your ledger." On <UiElement>Transactions</UiElement>, the block follows the account filter, so filtering to one account shows only that account's items.

The block shows the first four items. Choose <UiElement>Show all</UiElement> with the number beside it to see the rest.

There are three kinds of item, and each row shows what the item is:

| Kind | The row shows | What it is |
|-|-|-|
| New | The category and merchant that your import rules or [auto-match](../importing/import-rules.md#matching-from-your-past-transactions) gave it, or "Uncategorized" and the bank's description | A transaction the bank settled that isn't in your ledger yet |
| Correction | "The bank changed the amount" | A transaction you added that the bank has since changed |
| Removal | "The bank no longer reports this transaction" | A transaction you added that the bank has stopped reporting |

A correction names whatever changed, such as "The bank changed the amount, date and bank description". If the bank sends an amount with more decimal places than your account's currency holds, the row shows the amount exactly as the bank sent it, and you type the amount yourself when you add the item. <UiElement>Approve all</UiElement> and the bulk edit can't add such an item.

Providers differ in whether they report transactions that a bank takes back. A provider that doesn't report them never produces a removal. None of the providers listed under [Providers](index.md#providers) reports them. Each provider's page covers this, such as [Transactions a bank takes back](providers/simplefin.md#transactions-a-bank-takes-back) for SimpleFIN.

## Adding a new transaction

Select a new item to open <UiElement>Review bank item</UiElement>. A card at the side shows the raw details from the bank: the institution and bank account at the top, followed by <UiElement>Merchant</UiElement>, <UiElement>Amount</UiElement>, <UiElement>Date</UiElement>, <UiElement>Received</UiElement> and <UiElement>Note</UiElement>, with a dash for anything the bank omitted. The form pre-fills the account, type, amount and date from the bank, along with any merchant, category or tags added by your import rules or auto-match (labelled with what filled them in). Otherwise, choose a merchant and category yourself.

When everything looks right, choose <UiElement>Add to ledger</UiElement>. The item joins your ledger as one transaction and counts toward your balances from then on. <UiElement>Review bank item</UiElement> has no <UiElement>Split</UiElement> button, so to split the transaction, please add it first and follow [Splitting a transaction](#splitting-a-transaction).

### Adding many at once {#approve-all}

<UiElement>Approve all</UiElement> adds every waiting new item in the current view that already has both a merchant and a category, typically from import rules or auto-match. Each item joins your ledger as one whole transaction, never split. It processes up to 1,000 items at a time, newest first, so please press it again if more remain. Items without an amount, in archived accounts, or dated before 1900 or more than ten years ahead are skipped. While nothing qualifies, the button is greyed out and says "No waiting item is ready to add: each needs a merchant and a category".

When you change your import rules, a line in the block says "Your import rules changed after these items arrived." with <UiElement>Reapply updated rules</UiElement>. With <UiElement>Apply rules myself</UiElement>, the line says "Some items here haven't been through your current import rules." with <UiElement>Apply rules</UiElement>. Choosing either button puts every waiting new item of your own accounts through your rules again and replaces what the app filled in before.

To work through a long list, turn on <UiElement>Keep window open</UiElement> ("Review one item after another"), and the next item opens as soon as you add or dismiss one.

:::tip[Tidy names as you go]
Bank descriptions often carry store numbers and locations, such as "COSTCO WHOLESALE #1234 TORONTO ON". Pick the same merchant each time to keep your reports tidy. The card keeps the bank's original text under <UiElement>Note</UiElement> for your comparison.
:::

### Dismissing a transaction

To skip a transaction you don't want in your ledger, choose <UiElement>Dismiss</UiElement> and confirm with <UiElement>Yes, dismiss</UiElement>. Dismissed items stay hidden even if the bank sends them again, so take a quick look before confirming. If you ever need one back, use <UiElement>Import a date range</UiElement> in the account's <UiElement>Bank link</UiElement> section with <UiElement>Bring back dismissed items</UiElement> ticked. Dismissed items in those dates then wait for review again. The option warns "Items you bring back may already be counted in a balance adjustment. Please check the account's balance after approving them."

### Working with several items

On <UiElement>Transactions</UiElement>, you can select several waiting items along with your transactions. <UiElement>Dismiss</UiElement> then dismisses the selected items together. To add the items together instead, choose a merchant and a category in the bulk edit. Each item joins your ledger as one whole transaction.

Selecting one part of a [split transaction](#splitting-a-transaction) selects every part of it. A bulk edit can't change the account, date or direction of a split transaction. It also can't change a split transaction's category, merchant or tags, since its parts hold those. Please leave split transactions out of the selection or open one to change it.

## Splitting a transaction

A transaction you added from a waiting item can be divided into 2 to 20 parts, such as a grocery trip that covers food and household goods. The list shows each part in the transaction's place, with the whole amount under each part's own. Budgets, reports and exports count the parts. Balances count the transaction once, so the split changes no balance.

To split a transaction:

1. Please open the transaction from the list and choose <UiElement>Split</UiElement> in the window's header. The first part takes the transaction's category and whole amount, and a second part starts empty.
2. Please choose a category and an amount for each part. <UiElement>Add part</UiElement> adds another part. The merchant you chose for the transaction applies to every part.
3. Please make the parts add up to the transaction's amount. The line under the parts shows how much is "left to split" or "over the total". Each part needs a category and an amount above zero. A part can't take a transfer category.
4. Choose <UiElement>Save</UiElement>.

<UiElement>Add part</UiElement> is greyed out at 20 parts. The remove button on a part is greyed out while only 2 remain. <UiElement>Remove split</UiElement> undoes the split. The transaction takes part 1's category, merchant and tags.

<UiElement>Split</UiElement> is greyed out for a transfer and for an expense with linked refunds and for a refund linked to an expense. Please unlink the refund first.

A split transaction keeps its tie to the bank, so the bank icon appears beside each part. A correction or removal from the bank applies to the whole transaction, as covered under [Corrections](#corrections) and [Removals](#removals).

## Corrections

Banks sometimes change a transaction after settlement. When that happens to a transaction you added, a correction waits for your review. The correction opens <UiElement>Review bank change</UiElement>, with a table that compares what is <UiElement>In your ledger</UiElement> with what came <UiElement>From bank</UiElement> for the date, the amount and the bank description.

- <UiElement>Accept bank change</UiElement> updates your transaction to the bank's values.
- <UiElement>Keep current value</UiElement> leaves your transaction untouched.

Either choice leaves your merchant, category and notes unchanged. Your transaction stays untouched until your decision.

A split transaction takes a changed date for all its parts at once. A changed amount works differently, because the parts have to add up to it. While the parts don't, <UiElement>Accept bank change</UiElement> is greyed out with "This transaction is split. Please open it, restore the bank's amount and make its parts add up to it". Please open the transaction, choose <UiElement>Restore bank value</UiElement> under <UiElement>Amount</UiElement>, change the parts until nothing is left to split, and choose <UiElement>Save</UiElement>. The correction then closes. <UiElement>Keep current value</UiElement> leaves the split as it is.

## Removals

A provider can tell the app that a bank has dropped a transaction in your ledger. A removal then waits for your review and opens <UiElement>Review bank removal</UiElement>. Its table shows your transaction under <UiElement>In your ledger</UiElement> and "Gone" under <UiElement>Bank</UiElement>.

- <UiElement>Remove from ledger</UiElement> takes the transaction out of your ledger. A split transaction goes with all its parts.
- <UiElement>Keep transaction</UiElement> leaves the transaction in your ledger.

Your transaction stays in place until your decision.

## Pending transactions

A strip above the list shows transactions the bank hasn't settled, such as "3 pending" with "Not in your balance until settlement". Open the strip to see each transaction and when the app last checked it.

Pending transactions are read-only and don't count toward any balance or report. Each sync refreshes the strip with what is currently pending: settled transactions move to your review list as new items, and dropped ones disappear.

Records with no amount appear in a separate strip, such as "1 hold" with "$0.00 records, not in your ledger or balances". Open a hold to see its card with the bank's merchant and note, the date and when the app received the record. A hold has nothing for you to decide. It leaves the strip when the bank stops reporting it, and the app clears the holds when you unlink the account.

## When items pile up

When an account collects many new items, the app warns you and then pauses its syncing, so the list stops growing while you are away.

| New items waiting | What happens |
|-|-|
| 80 to 99 | The account shows a status such as <UiElement>85 new to review</UiElement>, and the block says "85 new to review in Everyday. Sync pauses at 100." |
| 100 or more | Syncing stops. The status reads <UiElement>Paused · 105 new to review</UiElement>, and the block says "Paused · 105 new to review in Everyday. Sync resumes at 50 or fewer." |
| 50 or fewer, after a pause | The pause lifts as soon as you add or dismiss enough items, and the account syncs again, catching up on what the bank reported meanwhile. |

The count includes new items only. The pause applies to that account, so other accounts on the connection are unaffected. An import always runs to completion whatever the item count, so a long import can end with a paused account. Working through the list brings the account back.

## Bank transactions in your ledger

Once you add a bank transaction, a bank icon appears beside the transaction in the list. Hover over or tap the icon to see "From" and the provider's name, as in [SimpleFIN's messages](providers/simplefin.md#messages). If you edited a value the bank sent, the tooltip adds "You edited a value from the bank". When a correction for the transaction is waiting, a <UiElement>Needs review</UiElement> marker beside the icon takes you to the item.

You can edit a bank transaction's date, amount, merchant, category and notes like any other. On a split transaction, the parts hold the category, so please change an amount together with its parts. A part can't be deleted on its own. When you open a bank transaction, the card beside the form shows the bank's original data. If you changed the date or the amount, the bank's value appears under the field with <UiElement>Restore bank value</UiElement> to put the value back. While the account is linked, a bank transaction can't be deleted or moved to another account, as covered in [Linked accounts](linked-accounts.md#editing-moving-and-deleting-bank-transactions).
