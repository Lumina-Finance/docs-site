---
title: Pluggy
description: Get your Pluggy application's keys and item IDs, add the connection, and what to do when a bank needs reconnecting.
---

Pluggy is a service that connects to Brazilian banks and shares their transactions with apps that have your permission. You create your own Pluggy application on pluggy.ai, connect your banks to it and sign in to them there, so Lumina Finance never sees your bank login. Pluggy calls each bank you connect an item, and gives each item an ID. The app marks Pluggy as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'You need', value: 'Client ID, client secret and item IDs'},
    {label: 'Covers', value: 'Brazilian banks'},
    {label: 'History', value: 'Up to 12 months back'},
    {label: 'Requests', value: '24 in any 24 hours'},
  ]}
/>

## Getting your keys and item IDs {#getting-your-keys-and-item-ids}

The app asks for your application's client ID, its client secret and the item ID of each bank you want. Pluggy's own help explains how to create an application, connect your banks and find each item ID.

A connection covers only the item IDs you give it. For a bank you connect to your application later, please add a new connection with that bank's item ID.

## Adding the connection

Please open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Pluggy</UiElement>. Paste the client ID and the client secret, and list the item IDs separated by commas. If the app can't add the connection, the dialogue says why and what to do.

## History and requests {#history-and-requests}

An import reaches back up to 12 months, though some banks keep less. Each connection has 24 requests in any 24 hours, shared by imports, daily syncs and <UiElement>Sync now</UiElement>. The connection's details in Settings show how many are left.

## When a bank needs reconnecting {#signing-in-to-a-bank-again}

When Pluggy says a bank needs reconnecting, the account shows <UiElement>Needs bank sign-in</UiElement>. Please reconnect that bank in Meu Pluggy, then choose <UiElement>Sync now</UiElement> or wait for the next daily sync.

## Disconnecting {#disconnecting}

After you [disconnect](../linked-accounts.md#disconnecting-a-connection), please also revoke Lumina Finance's access on pluggy.ai to stop sharing data. Pluggy's own help explains how.
