---
title: Linked accounts
sidebar_position: 4
description: What changes while an account follows a bank account, and how to unlink an account or disconnect a connection.
---

Once an account is linked, its bank supplies the account's transactions from the day its import started through today. A few things work differently as a result, all so that nothing counts twice.

## Adding your own transactions

The app won't take a transaction you enter by hand on a day the bank supplies, and the calendar greys those days out. Days before the import's start stay yours, and so do dates after today. <UiElement>History from</UiElement> in the account's <UiElement>Bank link</UiElement> section shows where the bank takes over.

You don't need to enter this morning's purchase yourself. It shows as pending until the bank settles it, then waits for your review.

## Editing, moving and deleting bank transactions {#editing-moving-and-deleting-bank-transactions}

You can edit a transaction from the bank like any other. While the account is linked, the app won't move a bank transaction to another account or delete it, and the same goes for archiving the account. Each works again once you unlink the account.

## Unlinking an account

To stop an account syncing, please open its <UiElement>Bank link</UiElement> section, choose <UiElement>Unlink</UiElement> and confirm. The account keeps every transaction and every item waiting for review, and it's yours to keep by hand again.

To sync again later, choose <UiElement>Reconnect bank account</UiElement> in the same section. Transactions the app already brought in don't arrive a second time.

## Disconnecting a connection {#disconnecting-a-connection}

To remove a connection, please open it under <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Disconnect</UiElement> and confirm. Every account on the connection is unlinked and keeps its transactions. To connect again later, you need a new credential.

Afterwards, please also revoke Lumina Finance's access on the provider's site to stop sharing data. The provider's own help explains how.
