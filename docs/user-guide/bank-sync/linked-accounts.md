---
title: Linked accounts
sidebar_position: 4
description: What changes while an account follows a bank account, and how to unlink an account or disconnect a connection.
---

Once an account is linked, its bank supplies the account's transactions from the start day of its import. A few things work differently as a result, all so that nothing counts twice. This page explains what changes, and how to unlink an account or disconnect a connection when you want an account to stop syncing.

<GuideFlow
  joined={false}
  steps={[
    {icon: 'bank', title: 'The bank leads', note: "From the import's start day to today, the app refuses transactions you add by hand."},
    {icon: 'ledger', title: 'Earlier days stay yours', note: 'Days before that start, and dates after today, work as they always did.'},
    {icon: 'unlink', title: 'Unlink whenever you like', note: 'The account keeps every transaction and every waiting item, and stops syncing.'},
  ]}
/>

## Adding your own transactions

The bank supplies every transaction from the import's start through today, so the app refuses transactions you try to place on those days. The refusal applies to these actions:

- Adding a transaction.
- Changing a transaction's date or account so that the transaction lands on those days.
- Bulk edits.
- Committing a file import.
- Recording a starting balance.

In the transaction dialogue, the calendar greys out the days the bank supplies. The dialogue says "Bank sync adds this account's transactions from Jul 1, 2026 to today, so they can't be added by hand. Please choose an earlier date or another account." A bulk edit, a file import or a starting balance names the provider instead, saying that the provider supplies the account's transactions from the import's start date to today.

Days before the import's start stay yours to keep by hand, and so do dates after today. <UiElement>History from</UiElement> in the account's <UiElement>Bank link</UiElement> section shows where the bank takes over. Transactions you already entered on supplied days stay in place.

:::example[A purchase the bank hasn't sent yet]
Your Visa is linked with history from Jul 1, 2026. You want to add this morning's lunch before the bank settles it, and the app says bank sync adds the account's transactions from Jul 1, 2026 to today, so they can't be added by hand. For SimpleFIN, [Messages that name SimpleFIN](providers/simplefin.md#messages) quotes the wording that names the provider.

You don't need to enter it yourself. It may already show as pending, and once the bank settles it, it will arrive in your review list ready for a merchant and category.
:::

## Editing, moving and deleting bank transactions

You can edit a transaction from the bank like any other, including its date and amount, and [Reviewing bank transactions](reviewing-transactions.md#bank-transactions-in-your-ledger) covers restoring a value from the bank. While the account is linked, these transactions stay in it:

- **Moving** a bank transaction to another account fails with a message that transactions from the provider stay in the account as long as the account has a link.
- **Deleting** a bank transaction fails with a message that names the provider and asks you to edit the transaction instead as long as the account has a link.

Both work again once you unlink the account. A transaction you move or delete then stops belonging to the bank, so if the bank sends the transaction again, it arrives as a new item to review. Deleting the account itself removes its link along with its transactions.

## Archiving a linked account

You can't archive a linked account, because archiving records a balance adjustment dated today, and the bank supplies today. The app asks you to unlink the account first. Unlink the account, then archive it as usual.

## Unlinking an account

To stop an account syncing, open its <UiElement>Bank link</UiElement> section and choose <UiElement>Unlink</UiElement>. The <UiElement>Unlink bank account</UiElement> dialogue says "New transactions from the bank stop coming into Visa. Unlinking keeps every transaction already in Visa and every item waiting for review." Choose <UiElement>Unlink</UiElement> again as confirmation.

Pending transactions and zero-amount records are cleared since they can no longer update, while your ledger and items waiting for review stay untouched. Your connection remains in Settings for other accounts or if you decide to link again later.

After unlinking, the account is yours to keep by hand again. Its <UiElement>Bank link</UiElement> section shows which bank account the account followed and until when.

### Linking again

To start syncing again, choose <UiElement>Reconnect bank account</UiElement> in the <UiElement>Bank link</UiElement> section. The steps match the first time, and the bank account the account followed before is marked "Same account as before", and one under the same name is marked "Same name as before". You choose where the history starts again, and the last button reads <UiElement>Relink</UiElement>. Transactions the app already brought in don't arrive a second time.

## Disconnecting a connection {#disconnecting-a-connection}

To remove a connection completely, open the connection under <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Disconnect</UiElement>, then <UiElement>Yes, disconnect</UiElement>. The dialogue says "Disconnecting unlinks 2 accounts but keeps their transactions and waiting items."

Every account on the connection is unlinked, and the app deletes its stored access to the provider. Your ledger stays as it is, and waiting items remain until you act on them. To connect again later, you need a new credential.

When the disconnection finishes, the app reminds you to revoke Lumina Finance's access on the provider's site to stop sharing data. The provider's own help explains how, and the provider's page names the site. For SimpleFIN, see [Disconnecting and revoking access](providers/simplefin.md#disconnecting-and-revoking-access).
