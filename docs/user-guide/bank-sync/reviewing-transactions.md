---
title: Reviewing bank transactions
sidebar_position: 2
description: Add or dismiss what your bank sends, split a transaction into parts, and accept the bank's changes.
---

Everything a linked account's bank sends waits under <UiElement>Waiting for review</UiElement>, above the transaction list on <UiElement>Transactions</UiElement> and on the account's page. Nothing there counts toward a balance until you add it to your ledger. Most items are new transactions. Some are changes the bank made to a transaction you already added.

<GuideShot
  name="bank-review"
  width={2200}
  height={1322}
  alt="The Review bank item window over the transactions list, with the bank's details beside the form"
  caption="The review window. The card at the side holds the bank's own details, and the form beside it is what joins your ledger."
/>

## Adding a new transaction

1. Please select a new item under <UiElement>Waiting for review</UiElement>.
2. Check the merchant and the category. Your [import rules](../importing/import-rules.md) or auto-match may have filled them in already.
3. Choose <UiElement>Add to ledger</UiElement>.

To work through a long list, turn on <UiElement>Keep window open</UiElement>, and the next item opens as soon as you finish one.

### Adding many at once {#approve-all}

<UiElement>Approve all</UiElement> adds every waiting item that already has both a merchant and a category. After you change your import rules, <UiElement>Reapply updated rules</UiElement> in the same block puts the waiting items through them again.

### Dismissing a transaction

<UiElement>Dismiss</UiElement> keeps an item out of your ledger. A dismissed item stays hidden even if the bank sends it again.

## Splitting a transaction {#splitting-a-transaction}

A transaction you added from the bank can be divided into parts, each with its own category, such as a grocery trip that covers food and household goods. Budgets and reports count the parts, and the account's balance stays the same.

<GuideClip
  name="review-split"
  label="Adding a bank item to the ledger, then opening it, choosing Split and giving each part a category and an amount until nothing is left to split"
  caption="Adding an item from review, then splitting it into two parts."
/>

1. Please open the transaction from the list and choose <UiElement>Split</UiElement> in the window's header.
2. Give each part a category and an amount. <UiElement>Add part</UiElement> adds another, up to 20.
3. Make the parts add up to the transaction's amount. The line under the parts shows how much is left.
4. Choose <UiElement>Save</UiElement>.

To split an item still waiting for review, please add it to your ledger first. <UiElement>Remove split</UiElement> turns the parts back into one transaction.

## When the bank changes a transaction {#corrections}

Banks sometimes change or drop a transaction after you added it. An item then waits for review with your version beside the bank's. Please choose whether to take the bank's change or keep your transaction as it is. Nothing changes until you decide.

## Pending transactions

A strip above the list shows transactions the bank hasn't settled yet. They don't count toward any balance. A transaction the bank settles then moves under <UiElement>Waiting for review</UiElement>.

## When items pile up

When 100 new items wait in one account, its syncing pauses so the list stops growing while you are away. It resumes on its own once 50 or fewer wait.

## Bank transactions in your ledger

A bank icon marks each transaction that came from the bank. You can edit it like any other, and <UiElement>Restore bank value</UiElement> puts back a date or amount you changed. While the account is linked, these transactions stay in it, as [Linked accounts](linked-accounts.md#editing-moving-and-deleting-bank-transactions) explains.
