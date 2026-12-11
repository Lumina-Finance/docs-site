---
title: Enable Banking
description: Register your own Enable Banking application, connect a European bank by signing in at the bank, and when to sign in again.
---

Enable Banking is a service that connects apps to European banks. You register your own Enable Banking application, and each connection in the app covers one bank. You sign in at the bank itself, so Lumina Finance never sees your bank login. The app marks Enable Banking as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'You need', value: 'Application ID and private key'},
    {label: 'Covers', value: 'European banks, one per connection'},
    {label: 'History', value: 'Up to 24 months back'},
    {label: 'Requests', value: '4 in any 24 hours'},
  ]}
/>

## Getting an application {#getting-an-application}

Enable Banking's own help explains how to register a production application and download its private key as a `.pem` file. Two more steps matter for Lumina Finance:

1. Please add the address the app shows in the connection dialogue to your application's redirect URLs. Your bank sends you back to that address after you sign in.
2. Please link the accounts you want on your application in Enable Banking. An application still in restricted mode reaches only the accounts linked on it.

## Adding the connection

1. Please open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Enable Banking</UiElement>.
2. Paste the application ID and the private key, or drop the `.pem` file onto the key's field.
3. Enter the bank's country as a two-letter code, such as FI or DE, and the bank's name as Enable Banking lists it.
4. Choose <UiElement>Go to your bank</UiElement>, sign in and share your accounts. Your bank then sends you back to the app.

Many banks share a long history only for about an hour after you sign in, so please link your accounts soon afterwards. For another bank, add another connection.

## History and requests {#history-and-requests}

An import reaches back up to 24 months, though some banks keep less. Banks let an app read your accounts without you present only a few times a day, so each connection has 4 requests in any 24 hours, shared by imports, daily syncs and <UiElement>Sync now</UiElement>. The connection's details in Settings show how many are left.

## Signing in again {#signing-in-again}

A bank sign-in lasts as long as the bank allows, up to 180 days. When it ends, the connection shows <UiElement>Needs reconnection</UiElement>. Please choose <UiElement>Reconnect</UiElement> on the connection in Settings and sign in at your bank again. Your linked accounts pick up where they stopped.

## Disconnecting {#disconnecting}

After you [disconnect](../linked-accounts.md#disconnecting-a-connection), please also revoke Lumina Finance's access on enablebanking.com to stop sharing data. Enable Banking's own help explains how.
