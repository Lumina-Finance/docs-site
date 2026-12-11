---
title: Pluggy
description: Get your Pluggy application's keys and item IDs, add the connection, and learn how far back Pluggy reaches, how it limits requests and how to revoke its access.
---

This page covers what is specific to Pluggy. The rest of the bank sync guide applies to every provider and links here for every Pluggy difference. The app marks Pluggy as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'What you need', value: 'Client ID, client secret and item IDs'},
    {label: 'History reaches', value: 'Up to 12 months'},
    {label: 'Daily requests', value: '24 in any 24 hours'},
    {label: 'Covers', value: 'Brazilian banks'},
  ]}
/>

## About Pluggy {#about}

Pluggy is a service that connects to your Brazilian banks and shares their transactions with apps that have your permission. You create your own Pluggy application, connect your banks to it and sign in to them there, and Lumina Finance never sees your bank login. Each bank you connect is an item with its own ID, and one connection in the app covers the items whose IDs you give it.

In the app, Pluggy is the provider and pluggy.ai is the site where you manage your application.

## Getting your keys and item IDs {#getting-your-keys-and-item-ids}

The app asks for three things: your application's client ID, its client secret and the item IDs of the banks you want. Each is a string of characters for you to paste into the app. Pluggy's own help explains how to create an application, connect your banks and find each bank's item ID.

The item IDs belong to the connection. A bank you connect to your application later isn't on it. Please add that bank's item ID with a new connection.

## Adding the connection {#adding-the-connection}

Open the dialogue as [Connecting a provider](../connecting-and-linking.md#adding-the-connection) describes, then fill in these fields:

| Field | What to enter |
|-|-|
| <UiElement>Provider</UiElement> | <UiElement>Pluggy</UiElement> |
| <UiElement>Nickname</UiElement> | Optional, up to 64 characters. The app shows the nickname instead of "Pluggy" wherever the connection appears. |
| <UiElement>Client ID</UiElement> | The whole client ID of your application. |
| <UiElement>Client secret</UiElement> | The whole client secret of your application. |
| <UiElement>Item IDs</UiElement> | The item ID of each bank, separated by commas. List each item ID once. |

Choose <UiElement>Connect</UiElement>, and the app lists your bank accounts. You then see a message such as "Connected to Pluggy with 3 bank accounts. Please link each bank account from the matching account's page." When listing takes longer, the message says the bank accounts will appear shortly.

### When the connection isn't added {#when-the-connection-isnt-added}

The app tells you what went wrong in the dialogue:

| The app says | What to do |
|-|-|
| "That doesn't look like a Pluggy client ID. Please copy the whole client ID from your Pluggy application and try again" | Part of the ID is probably missing. Please copy all of it. The same message exists for the client secret. |
| "Pluggy rejected these keys. Please check the client ID and client secret of your Pluggy application and try again" | Please check that both come from the same application. |
| A message that an item ID doesn't look like a Pluggy item ID | Please copy each whole item ID from your application. |
| A message that an item ID is listed more than once | Please list each item ID once. |
| A message that Pluggy doesn't have the item ID in this application | Please check the item ID in your application. |
| "Lumina Finance couldn't reach Pluggy. Please try again in a few minutes" | Please try again later. |
| "This Lumina Finance server is not set up to contact" followed by an address | Please ask whoever runs your server. |

## Reconnecting {#reconnecting}

Pluggy may stop accepting the keys, for example after you revoke them in Pluggy. The connection's details then say "Pluggy rejected this connection", and every account on it goes without syncing. [Needs reconnection](../sync-status-and-balances.md#needs-reconnection) gives the steps. You paste the client ID, the client secret and the item IDs again, and the app confirms with a message such as "Reconnected to Pluggy. Syncing resumes for 3 accounts."

## How far back history reaches {#how-far-back-history-reaches}

An import can reach back 12 months. The step for choosing where history starts says "Pluggy reaches back up to 12 months, but some banks keep less." The app brings in a long history in parts of up to 90 days.

When a bank keeps less history than you asked for, the account shows a reminder after the import. [History reminders](../sync-status-and-balances.md#history-reminders) covers the three reminders, and each one names Pluggy.

## Daily requests {#daily-requests}

Each connection can import, sync or list its bank accounts 24 times in any 24 hours, unless whoever runs your server sets another number. Each of these counts once, however many calls the app makes to Pluggy. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> share them. <UiElement>Requests, 24 hours</UiElement> in the connection's details shows how many are left, such as "18 of 24 left".

When none are left, the next sync waits for a free one. <UiElement>Sync now</UiElement> then says "This connection has used its 24 Pluggy requests in the last 24 hours. More are available in 3 hours."

## Signing in to a bank again {#signing-in-to-a-bank-again}

When Pluggy says a bank needs a reconnection, the account shows <UiElement>Needs bank sign-in</UiElement> and the details say "Pluggy says this bank needs a reconnection. Please reconnect it in Meu Pluggy, then sync again." Please reconnect the bank in Meu Pluggy, and see Pluggy's own help for the steps. The account picks up on its next daily sync, and <UiElement>Sync now</UiElement> brings the account up to date right after you reconnect.

The app points you to pluggy.ai in three places:

- The account's <UiElement>Bank link</UiElement> section says "Please sign in to your bank again in pluggy.ai."
- The connection's list of institutions says "Sign in again in pluggy.ai" beside the bank.
- The ⓘ beside the connection's status names the bank and says to sign in again in pluggy.ai.

## Transactions a bank takes back {#transactions-a-bank-takes-back}

Pluggy doesn't report transactions that a bank takes back, so in review you see only new items and corrections.

## Messages that name Pluggy {#messages}

Other pages describe these messages in general terms. The app words them this way for Pluggy:

| Where you see it | The app says |
|-|-|
| A bank transaction in your ledger, on its bank icon | "From Pluggy" |
| A refused file import or bulk edit on a day the bank supplies | "Pluggy supplies this account's transactions from Jul 1, 2026 to today" |
| A refused move to another account | "While the account is linked, transactions from Pluggy stay in Visa" |
| A refused delete | "Imported from Pluggy. While Visa is linked, please edit this transaction instead" |
| A refused archive | "This account is linked to Pluggy. Please unlink the account first." |
| The bank's balance when you compare balances | <UiElement>Pluggy</UiElement> |
| The balance match offer | <UiElement>Match Pluggy's balance</UiElement> |
| The note on the balance adjustment | "Matched to Pluggy's balance" |
| <UiElement>Sync now</UiElement> when the connection needs new keys | "Please reconnect Pluggy in Settings first" |
| The status detail of <UiElement>Needs reconnection</UiElement> | "Please reconnect Pluggy in Settings" |
| The status detail of <UiElement>Choose bank account</UiElement> | "Pluggy now lists it differently" |

## Emails {#emails}

The emails about your connections carry these subjects:

- "Reconnect Pluggy to resume syncing"
- "Sign in to your bank again in pluggy.ai"
- "Choose a bank account again to resume syncing"

## Disconnecting and revoking access {#disconnecting-and-revoking-access}

[Disconnecting a connection](../linked-accounts.md#disconnecting-a-connection) explains the steps. When the disconnection finishes, the app says "Disconnected from Pluggy and unlinked 2 accounts. Please also revoke Lumina Finance's access in pluggy.ai to stop sharing data." Pluggy's own help explains how to revoke the access.

If you revoke the access in Pluggy before you disconnect, the connection shows <UiElement>Needs reconnection</UiElement> after its next sync. You can then disconnect the connection, or reconnect it with new keys.
