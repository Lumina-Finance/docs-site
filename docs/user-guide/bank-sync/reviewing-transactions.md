---
title: Reviewing bank transactions
sidebar_position: 2
description: Add or dismiss what your bank sends, and decide what to do when the bank changes a transaction.
---

New transactions from your bank wait under <UiElement>Waiting for review</UiElement>, at the top of <UiElement>Transactions</UiElement> and of the account's page. They don't count toward any balance until you add them to your ledger. Most are new transactions, and a few are changes the bank made to ones you've already added.

<GuideShot
  name="bank-review"
  width={2200}
  height={1322}
  alt="The Review bank item window over the transactions list, with the bank's details beside the form"
  caption="The review window. The bank's details are on the side, and the form is what goes into your ledger."
/>

## Adding a new transaction

1. Please select a new item under <UiElement>Waiting for review</UiElement>.
2. Check the merchant and the category. Your [import rules](../importing/import-rules.md) or [auto-match](../importing/import-rules.md#matching-from-your-past-transactions) may have filled them in already.
3. Choose <UiElement>Add to ledger</UiElement>.

To get through a long list faster, turn on <UiElement>Keep window open</UiElement>. The next item opens as soon as you finish one.

To split a purchase across categories, add it to your ledger first, then split it as [Splitting a transaction](../splits-and-refunds.md#splitting-a-transaction) shows.

### Adding many at once {#approve-all}

<UiElement>Approve all</UiElement> adds every waiting item that already has a merchant and a category. If you've just changed your [import rules](../importing/import-rules.md), choose <UiElement>Reapply updated rules</UiElement> first to fill in the waiting items again.

### Dismissing a transaction

<UiElement>Dismiss</UiElement> keeps an item out of your ledger. If the bank sends the same transaction again, it stays dismissed.

## When the bank changes a transaction {#corrections}

Banks sometimes change or remove a transaction after you've added it. When that happens, an item waits for review showing your version next to the bank's. Please choose whether to take the bank's change or keep yours. Nothing changes until you decide.

## Pending transactions

Transactions your bank hasn't finished processing show in a strip above the list. They don't count toward any balance yet. Once the bank settles one, it moves to <UiElement>Waiting for review</UiElement>.

## When the list gets long

If 100 new items are waiting in one account, that account stops syncing until you catch up. It starts again on its own when 50 or fewer are left.

## Bank transactions in your ledger

Transactions from your bank have a bank icon. You can edit them like any other transaction, and <UiElement>Restore bank value</UiElement> puts back a date or amount you changed. While the account is linked, you can't move or delete them. See [Linked accounts](linked-accounts.md#editing-moving-and-deleting-bank-transactions).
