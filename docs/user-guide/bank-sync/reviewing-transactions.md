---
title: Reviewing bank transactions
sidebar_position: 2
description: Add or dismiss what your bank sends, and decide what to do when the bank changes a transaction.
---

New transactions from your bank wait under <UiElement>Waiting for review</UiElement>, at the top of <UiElement>Transactions</UiElement> and of each account's page. They don't count toward any balance until they're added to your ledger. Most of what waits for review is new, but a few items are changes your bank made to transactions already in your ledger.

<GuideShot
  name="bank-review"
  width={2200}
  height={1322}
  alt="The Review bank item window over the transactions list, with the bank's details beside the form"
  caption="The bank's details sit beside the form, and the form holds what goes into your ledger."
/>

## Adding a new transaction

:::info[You can't add transactions manually once an account is linked]
On a linked account, every transaction from its import's start date onward, future days included, comes from your bank and waits for review under <UiElement>Waiting for review</UiElement>. The app refuses [manually created transactions](connecting-and-linking.md#adding-your-own-transactions) on those days so that nothing is counted twice. Days before that date will still accept manually created transactions, and every day will accept them again once you [disable bank sync](connecting-and-linking.md#unlinking-an-account) for that account.
:::

To add a new transaction:

1. Select a new item under <UiElement>Waiting for review</UiElement>.
2. Select the merchant and category as usual. If you have [import rules](../importing/import-rules.md) or [auto-match](../importing/import-rules.md#matching-from-your-past-transactions) enabled, they may have been filled in automatically.
3. Choose <UiElement>Add to ledger</UiElement>.

For a long list, <UiElement>Keep window open</UiElement> speeds things up by opening the next item as soon as the current item is added or dismissed.

:::tip[Split an imported transaction across categories]
A bank transaction can be [split](../splits-and-refunds.md#splitting-a-transaction) like any other, such as a supermarket trip with groceries and toiletries. Add it to your ledger first, then split it.
:::

### Adding many at once {#approve-all}

<UiElement>Approve all</UiElement> adds every waiting item that already has a merchant and a category. If you changed your [import rules](../importing/import-rules.md) and want to reapply them, you can press <UiElement>Reapply updated rules</UiElement> to run all transactions pending review against your rules.

:::warning[Review waiting items before 100 pile up in one account]
At 100 waiting items, that account will stop syncing, and the account will start syncing again by itself once 50 or fewer are left.
:::

### Dismissing a transaction

<UiElement>Dismiss</UiElement> keeps an item out of your ledger, and the item will still stay dismissed even if your bank sends the same transaction again.

## When the bank changes a transaction {#corrections}

Banks sometimes change or remove a transaction after it's in your ledger. When that happens, the change waits for review, showing your version and the bank's side by side. Your ledger will still keep your version until the bank's change is accepted.

## Pending transactions

Transactions your bank hasn't finished processing show in a strip above the list. They don't count toward any balance yet, and once your bank settles a pending transaction, the transaction will move to <UiElement>Waiting for review</UiElement> with the other new items.

## Bank transactions in your ledger

Transactions from your bank have a bank icon and can be edited like any other transaction. After a change to a date or amount, <UiElement>Restore bank value</UiElement> puts back the bank's value. While the account is linked, [moving or deleting bank transactions](connecting-and-linking.md#editing-moving-and-deleting-bank-transactions) isn't possible.
