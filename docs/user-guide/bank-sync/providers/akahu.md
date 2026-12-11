---
title: Akahu
description: Get your Akahu personal app's two tokens, add the connection, and what to do when a bank needs reconnecting.
---

Akahu is a service that connects to your banks and shares their transactions with apps that have your permission. You connect your banks to a personal app on my.akahu.nz and sign in to them there, so Lumina Finance never sees your bank login. One personal app covers every bank you connect to it. The app marks Akahu as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'You need', value: 'Your personal app’s two tokens'},
    {label: 'History', value: 'Up to 24 months back'},
    {label: 'Requests', value: '24 in any 24 hours'},
  ]}
/>

## Getting your tokens {#getting-your-tokens}

A personal app has two tokens, and the app asks for both: the app ID token and the user access token. Akahu's own help explains how to create a personal app, connect your banks to it and find its tokens. Banks you connect to the personal app later appear on the same connection, with no new tokens.

## Adding the connection

Please open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Akahu</UiElement> and paste both tokens. If the app can't add the connection, the dialogue says why and what to do.

## History and requests {#history-and-requests}

An import reaches back up to 24 months, though some banks keep less. Each connection has 24 requests in any 24 hours, shared by imports, daily syncs and <UiElement>Sync now</UiElement>. The connection's details in Settings show how many are left.

## When a bank needs reconnecting {#signing-in-to-a-bank-again}

When Akahu says a bank needs reconnecting, the account shows <UiElement>Needs bank sign-in</UiElement>. Please reconnect that bank in your personal app on my.akahu.nz, then choose <UiElement>Sync now</UiElement> or wait for the next daily sync.

## Disconnecting {#disconnecting}

After you [disconnect](../linked-accounts.md#disconnecting-a-connection), please also revoke Lumina Finance's access on my.akahu.nz to stop sharing data. Akahu's own help explains how.
