---
title: SimpleFIN
description: Get a setup token from SimpleFIN Bridge, add the connection, and what to do when a bank asks you to sign in again.
---

SimpleFIN Bridge is a service that connects to your banks and shares their transactions with apps that have your permission. You add your banks and sign in to them on SimpleFIN Bridge, so Lumina Finance never sees your bank login. One setup token covers every bank in your SimpleFIN Bridge account. The app marks SimpleFIN as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'You need', value: 'A setup token from SimpleFIN Bridge'},
    {label: 'History', value: 'Up to 12 months back'},
    {label: 'Requests', value: '24 in any 24 hours'},
  ]}
/>

## Getting a setup token {#getting-a-setup-token}

A setup token is a long string of characters that SimpleFIN Bridge creates for you to paste into the app. SimpleFIN Bridge's own help explains how to add your banks and create one. Each token works only once, so please create it when you are ready to paste it.

Banks you add to SimpleFIN Bridge later appear on the same connection, with no new token.

## Adding the connection

Please open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>SimpleFIN</UiElement> and paste the whole token. If the app can't add the connection, the dialogue says why and what to do.

## History and requests {#history-and-requests}

An import reaches back up to 12 months, though some banks keep less. Each connection has 24 requests in any 24 hours, shared by imports, daily syncs and <UiElement>Sync now</UiElement>. The connection's details in Settings show how many are left.

## Signing in to a bank again {#signing-in-to-a-bank-again}

Some banks ask you to sign in again now and then. The account then shows <UiElement>Needs bank sign-in</UiElement>. Please sign in to that bank again on SimpleFIN Bridge, then choose <UiElement>Sync now</UiElement> or wait for the next daily sync.

## Disconnecting {#disconnecting}

After you [disconnect](../linked-accounts.md#disconnecting-a-connection), please also revoke Lumina Finance's access on SimpleFIN Bridge to stop sharing data. SimpleFIN Bridge's own help explains how.
