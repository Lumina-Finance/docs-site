---
title: Linked accounts
sidebar_position: 4
description: What changes while an account is linked to its bank, and how to unlink an account or disconnect a connection.
---

Once an account is linked, its transactions come from the bank, from the day its import started onward. A few things work differently as a result, so that nothing gets counted twice.

## Adding your own transactions

You can't add a transaction yourself on any day from the import's start date onward, future days included, so those days are greyed out in the calendar. Only the days before the start date stay open, and <UiElement>History from</UiElement> in the account's <UiElement>Bank link</UiElement> section shows where the bank's record starts.

There's no need to enter this morning's purchase or a payment you know is coming. Once the bank has the transaction, it shows as [pending](reviewing-transactions.md#pending-transactions) until the bank settles it, then waits for your [review](reviewing-transactions.md).

## Editing, moving and deleting bank transactions {#editing-moving-and-deleting-bank-transactions}

You can edit a bank transaction like any other. While the account is linked, though, you can't:

- move a bank transaction to another account
- delete a bank transaction
- archive the account

All of these work again once you unlink the account.

## Unlinking an account

To stop an account syncing, please open its <UiElement>Bank link</UiElement> section, choose <UiElement>Unlink</UiElement> and confirm. The account keeps all its transactions and everything waiting for review, and from then on you can enter transactions yourself again.

To start syncing again later, choose <UiElement>Reconnect bank account</UiElement> in the same section, and transactions you already have won't be imported a second time.

## Disconnecting a connection {#disconnecting-a-connection}

To remove a connection, please open it under <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Disconnect</UiElement> and confirm. Every account on it is unlinked but keeps its transactions. If you want to connect again later, you'll need a new credential.

:::warning[Remove access at your provider too]
After you disconnect, please also remove Lumina Finance's access on your provider's site, so it stops sharing your data. Your provider's help explains how.
:::
