---
title: Reviewing bank transactions
sidebar_position: 2
description: Add or dismiss what your bank sends, and decide what to do when the bank changes a transaction.
---

New transactions from your bank wait under <UiElement>Waiting for review</UiElement>, at the top of <UiElement>Transactions</UiElement> and of each account's page, and they don't count toward any balance until you add them to your ledger. Most of what waits there is new, but a few items are changes the bank made to transactions you've already added.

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

To get through a long list faster, turn on <UiElement>Keep window open</UiElement> so the next item opens as soon as you finish one.

To split a purchase across categories, add it to your ledger first, then split it as [Splitting a transaction](../splits-and-refunds.md#splitting-a-transaction) shows.

### Adding many at once {#approve-all}

<UiElement>Approve all</UiElement> adds every waiting item that already has a merchant and a category. If you've just changed your [import rules](../importing/import-rules.md), choose <UiElement>Reapply updated rules</UiElement> first, so the waiting items get filled in again with your new rules.

### Dismissing a transaction

<UiElement>Dismiss</UiElement> keeps an item out of your ledger, and the item stays dismissed even if the bank sends the same transaction again.

## When the bank changes a transaction {#corrections}

Banks sometimes change or remove a transaction after you've added it. When that happens, an item waits for review with your version next to the bank's, so you can choose whether to take the bank's change or keep yours. Nothing changes in your ledger until you decide.

## Pending transactions

Transactions your bank hasn't finished processing show in a strip above the list. They don't count toward any balance yet, and once the bank settles one, it moves to <UiElement>Waiting for review</UiElement> like any other.

## When the list gets long

If 100 new items pile up in one account, that account stops syncing until you catch up, and syncing starts again by itself once 50 or fewer are left.

## Bank transactions in your ledger

Transactions from your bank have a bank icon, but otherwise you can edit them like any other transaction. If you change a date or amount, <UiElement>Restore bank value</UiElement> puts the bank's back. While the account is linked, though, you can't [move or delete them](linked-accounts.md#editing-moving-and-deleting-bank-transactions).
