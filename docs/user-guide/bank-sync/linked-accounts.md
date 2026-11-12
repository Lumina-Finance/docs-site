---
title: Linked accounts
description: What changes while an account follows a bank account, and how to unlink an account or disconnect SimpleFIN.
---

Once an account is linked, its bank supplies the account's transactions from the day its import started. A few things work differently as a result, all so that nothing counts twice. This page explains what changes, and how to unlink an account or disconnect SimpleFIN when you no longer want it to sync.

## Adding your own transactions

The bank supplies every transaction from the import's start through today, so the app refuses transactions you try to place on those days. It says, for example, "SimpleFIN supplies this account's transactions from Jul 1, 2026 to today". The refusal covers:

- Adding a transaction.
- Changing a transaction's date or account so that it lands on those days.
- Bulk edits.
- Committing a file import.
- Recording a starting balance.

Days before the import's start stay yours to keep by hand, and so do dates after today. <UiElement>History from</UiElement> in the account's <UiElement>Bank link</UiElement> section shows where the bank takes over. Transactions you already entered on supplied days stay where they are.

:::example[A purchase the bank hasn't sent yet]
Your Visa is linked with history from Jul 1, 2026. You want to add this morning's lunch before the bank settles it, and the app says "SimpleFIN supplies this account's transactions from Jul 1, 2026 to today".

You don't need to add it. It may already show as pending, and once the bank settles it, it arrives in your review list with its merchant and category left for you.
:::

## Editing, moving and deleting bank transactions

You can edit a transaction from the bank like any other, including its date and amount, and [Reviewing bank transactions](reviewing-transactions.md#bank-transactions-in-your-ledger) shows how to restore a value the bank sent. While the account is linked, these transactions stay in it:

- **Moving** one to another account is refused with "While the account is linked, transactions from SimpleFIN stay in Visa".
- **Deleting** one is refused with "Imported from SimpleFIN. While Visa is linked, please edit this transaction instead".

Both work again once you unlink the account. A transaction you move or delete then no longer belongs to the bank, so if the bank sends it again, it arrives as a new item to review.

## Archiving a linked account

You can't archive a linked account, because archiving records a balance adjustment dated today, and the bank supplies today. The app says "This account is linked to SimpleFIN. Please unlink the account first." Unlink it, then archive it as usual.

## Unlinking an account

To stop an account syncing, open its <UiElement>Bank link</UiElement> section and choose <UiElement>Unlink</UiElement>. The <UiElement>Unlink bank account</UiElement> dialogue says "New transactions from the bank stop coming into Visa. Unlinking keeps every transaction already in Visa and every item waiting for review." Choose <UiElement>Unlink</UiElement> again to confirm.

The app clears the account's pending transactions and zero-amount records, since nothing can update them any more. Your ledger and the items waiting for review stay as they are. The connection stays in Settings for your other accounts and for linking again.

After unlinking, the account is yours to keep by hand again. Its <UiElement>Bank link</UiElement> section shows which bank account it followed and until when.

### Linking again

To start syncing again, choose <UiElement>Reconnect bank account</UiElement> in the <UiElement>Bank link</UiElement> section. The steps match the first time, and the bank account it followed before is marked "Same account as before". You choose where the history starts again, and the last button reads <UiElement>Relink</UiElement>. Transactions the app already brought in don't arrive a second time.

## Disconnecting SimpleFIN {#disconnecting-simplefin}

To remove a connection completely, open it under <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Disconnect</UiElement>, then <UiElement>Yes, disconnect</UiElement>. The dialogue says "Disconnecting unlinks 2 accounts but keeps their transactions and waiting items."

Every account on the connection is unlinked, and the app deletes its stored access to SimpleFIN. Your ledger stays as it is, and waiting items stay until you act on them. To connect again later, you need a new setup token.

When it finishes, the app reminds you to revoke Lumina Finance's access in SimpleFIN Bridge to stop sharing data. SimpleFIN Bridge's own help explains how.

If you revoke access in SimpleFIN Bridge before you disconnect, the connection shows <UiElement>Needs reconnection</UiElement> after its next sync. You can then disconnect it, or reconnect it with a new setup token.
