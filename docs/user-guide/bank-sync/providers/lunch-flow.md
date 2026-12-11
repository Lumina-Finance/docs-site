---
title: Lunch Flow
description: Get an API key from Lunch Flow, add the connection, and what to do when a bank needs attention.
---

Lunch Flow is a service that connects to your banks and shares their transactions with apps that have your permission. You connect your banks and sign in to them in Lunch Flow, so Lumina Finance never sees your bank login. One API key covers every bank you connect there. The app marks Lunch Flow as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'You need', value: 'An API key from Lunch Flow'},
    {label: 'History', value: 'Up to 3 months back'},
    {label: 'Requests', value: '24 in any 24 hours'},
  ]}
/>

## Getting an API key {#getting-an-api-key}

You create an API key by adding an API destination in Lunch Flow. Lunch Flow's own help explains how to connect your banks and add one. Banks you connect in Lunch Flow later appear on the same connection, with no new key.

## Adding the connection

Please open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Lunch Flow</UiElement> and paste the whole key. If the app can't add the connection, the dialogue says why and what to do.

## History and requests {#history-and-requests}

An import reaches back up to 3 months, though some banks keep less. Each connection has 24 requests in any 24 hours, shared by imports, daily syncs and <UiElement>Sync now</UiElement>. The connection's details in Settings show how many are left.

## When a bank needs attention {#signing-in-to-a-bank-again}

When Lunch Flow says a bank connection needs attention, the account shows <UiElement>Needs bank sign-in</UiElement>. Please reconnect that bank in Lunch Flow, then choose <UiElement>Sync now</UiElement> or wait for the next daily sync.

## Disconnecting {#disconnecting}

After you [disconnect](../linked-accounts.md#disconnecting-a-connection), please also revoke Lumina Finance's access in Lunch Flow to stop sharing data. Lunch Flow's own help explains how.
