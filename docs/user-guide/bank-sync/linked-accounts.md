---
title: Linked accounts
sidebar_position: 4
description: What changes while an account is linked to its bank, and how to unlink an account or disconnect a connection.
---

Once an account is linked, its transactions come from the bank, from the day its import started onward. A few things work differently as a result, so that the same transaction never counts twice.

## Adding transactions in the app {#adding-your-own-transactions}

A linked account refuses transactions added in the app on any day from the import's start date onward, future days included, so those days are greyed out in the calendar. Only the days before the start date stay open, and <UiElement>History from</UiElement> in the account's <UiElement>Bank link</UiElement> section shows where the bank's record starts.

There's no need to enter this morning's purchase or a payment that's on its way. Once the bank has the transaction, it shows as [pending](reviewing-transactions.md#pending-transactions) until the bank settles it, then waits for [review](reviewing-transactions.md).

## Editing, moving and deleting bank transactions {#editing-moving-and-deleting-bank-transactions}

Bank transactions can be edited like any other transaction. While the account is linked, though, the app doesn't allow:

- moving a bank transaction to another account
- deleting a bank transaction
- archiving the account

All of these work again once the account is unlinked.

## Unlinking an account

To stop an account syncing, please open its <UiElement>Bank link</UiElement> section, choose <UiElement>Unlink</UiElement> and confirm. The account will still keep all its transactions and everything waiting for review, and from then on it accepts transactions added in the app again.

To start syncing again later, choose <UiElement>Reconnect bank account</UiElement> in the same section, and transactions already in the account won't come in a second time.

## Disconnecting a connection {#disconnecting-a-connection}

To remove a connection, please open it under <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Disconnect</UiElement> and confirm. Every account on it is unlinked but will still keep its transactions. To connect again later, the connection needs a new credential.

:::danger[Remove access at the provider too]
After disconnecting, please also remove Lumina Finance's access on the provider's site, so the provider stops sharing the bank's data. The provider's help explains how.
:::
