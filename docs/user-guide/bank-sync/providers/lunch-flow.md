---
title: Lunch Flow
description: Get an API key, add the connection, and learn how far back Lunch Flow reaches, how it limits requests and how to revoke its access.
---

This page covers what is specific to Lunch Flow. The rest of the bank sync guide applies to every provider and links here for every Lunch Flow difference. The app marks Lunch Flow as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'What you need', value: 'An API key from Lunch Flow'},
    {label: 'History reaches', value: 'Up to 3 months'},
    {label: 'Daily requests', value: '24 in any 24 hours'},
  ]}
/>

## About Lunch Flow {#about}

Lunch Flow is a service that connects to your banks and shares their transactions with apps that have your permission. You connect your banks in Lunch Flow and sign in to them there, and Lumina Finance never sees your bank login. One API key covers all the banks you connect in Lunch Flow.

In the app, Lunch Flow is both the provider and the site where you manage your bank logins.

## Getting an API key {#getting-an-api-key}

An API key is a long string of characters that Lunch Flow creates for you to paste into the app. You create it by adding an API destination in Lunch Flow. Lunch Flow's own help explains how to connect your banks and add one.

Banks you connect in Lunch Flow later appear on the same connection, with no new key.

## Adding the connection {#adding-the-connection}

Open the dialogue as [Connecting a provider](../connecting-and-linking.md#adding-the-connection) describes, then fill in these fields:

| Field | What to enter |
|-|-|
| <UiElement>Provider</UiElement> | <UiElement>Lunch Flow</UiElement> |
| <UiElement>Nickname</UiElement> | Optional, up to 64 characters. The app shows the nickname instead of "Lunch Flow" wherever the connection appears. |
| <UiElement>API key</UiElement> | The whole key from your Lunch Flow API destination, with nothing before or after. |

Choose <UiElement>Connect</UiElement>, and the app lists your bank accounts. You then see a message such as "Connected to Lunch Flow with 3 bank accounts. Please link each bank account from the matching account's page." When listing takes longer, the message says the bank accounts will appear shortly.

One connection reaches every bank account you connected in Lunch Flow. If you keep banks in more than one Lunch Flow account, add a connection for each.

### When the connection isn't added {#when-the-connection-isnt-added}

The app tells you what went wrong in the dialogue:

| The app says | What to do |
|-|-|
| "Please paste the API key from Lunch Flow" | The field is empty. Please paste the key. |
| "That doesn't look like a Lunch Flow API key. Please copy the whole key from your Lunch Flow API destination and try again" | Part of the key is probably missing. Please copy all of it. |
| "That API key is too long. Please copy only the key from your Lunch Flow API destination and try again" | You pasted more than the key. Please copy only the key. |
| "Lunch Flow rejected this API key. Please create a new key in your Lunch Flow API destination and try again" | Please create a new key and paste that. |
| "This Lumina Finance server is not set up to contact" followed by an address | Please ask whoever runs your server. |

If Lunch Flow can't be reached, the message ends with "Please try again in a few minutes."

## Reconnecting {#reconnecting}

Lunch Flow may stop accepting a key, for example after you revoke its access in Lunch Flow. The connection's details then say "Lunch Flow rejected this connection", and every account on it goes without syncing. [Needs reconnection](../sync-status-and-balances.md#needs-reconnection) gives the steps. When you finish, the app confirms with a message such as "Reconnected to Lunch Flow. Syncing resumes for 3 accounts."

## How far back history reaches {#how-far-back-history-reaches}

An import can reach back 3 months. The step for choosing where history starts says "Lunch Flow reaches back up to 3 months, but some banks keep less." The app brings in a long history in parts of up to 90 days.

When a bank keeps less history than you asked for, the account shows a reminder after the import. [History reminders](../sync-status-and-balances.md#history-reminders) covers the three reminders, and each one names Lunch Flow.

## Daily requests {#daily-requests}

Each connection can import, sync or list its bank accounts 24 times in any 24 hours, unless whoever runs your server sets another number. Each of these counts once, however many calls the app makes to Lunch Flow. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> share them. <UiElement>Requests, 24 hours</UiElement> in the connection's details shows how many are left, such as "18 of 24 left".

When none are left, the next sync waits for a free one. <UiElement>Sync now</UiElement> then says "This connection has used its 24 Lunch Flow requests in the last 24 hours. More are available in 3 hours."

## Signing in to a bank again {#signing-in-to-a-bank-again}

When Lunch Flow says a connection needs attention, the account shows <UiElement>Needs bank sign-in</UiElement> and the details say "Lunch Flow says this connection needs attention. Please reconnect it in Lunch Flow, then sync again." Please reconnect the bank in Lunch Flow, and see Lunch Flow's own help for the steps. The account picks up on its next daily sync, and <UiElement>Sync now</UiElement> brings the account up to date right after you reconnect.

The app points you to Lunch Flow in three places:

- The account's <UiElement>Bank link</UiElement> section says "Please sign in to your bank again in Lunch Flow."
- The connection's list of institutions says "Sign in again in Lunch Flow" beside the bank.
- The ⓘ beside the connection's status names the bank and says to sign in again in Lunch Flow.

## Transactions a bank takes back {#transactions-a-bank-takes-back}

Lunch Flow doesn't report transactions that a bank takes back, so in review you see only new items and corrections.

## Messages that name Lunch Flow {#messages}

Other pages describe these messages in general terms. The app words them this way for Lunch Flow:

| Where you see it | The app says |
|-|-|
| A bank transaction in your ledger, on its bank icon | "From Lunch Flow" |
| A refused file import or bulk edit on a day the bank supplies | "Lunch Flow supplies this account's transactions from Jul 1, 2026 to today" |
| A refused move to another account | "While the account is linked, transactions from Lunch Flow stay in Visa" |
| A refused delete | "Imported from Lunch Flow. While Visa is linked, please edit this transaction instead" |
| A refused archive | "This account is linked to Lunch Flow. Please unlink the account first." |
| The bank's balance when you compare balances | <UiElement>Lunch Flow</UiElement> |
| The balance match offer | <UiElement>Match Lunch Flow's balance</UiElement> |
| The note on the balance adjustment | "Matched to Lunch Flow's balance" |
| <UiElement>Sync now</UiElement> when the connection needs a new key | "Please reconnect Lunch Flow in Settings first" |
| The status detail of <UiElement>Needs reconnection</UiElement> | "Please reconnect Lunch Flow in Settings" |
| The status detail of <UiElement>Choose bank account</UiElement> | "Lunch Flow now lists it differently" |

## Emails {#emails}

The emails about your connections carry these subjects:

- "Reconnect Lunch Flow to resume syncing"
- "Sign in to your bank again in Lunch Flow"
- "Choose a bank account again to resume syncing"

## Disconnecting and revoking access {#disconnecting-and-revoking-access}

[Disconnecting a connection](../linked-accounts.md#disconnecting-a-connection) explains the steps. When the disconnection finishes, the app says "Disconnected from Lunch Flow and unlinked 2 accounts. Please also revoke Lumina Finance's access in Lunch Flow to stop sharing data." Lunch Flow's own help explains how to revoke the access.

If you revoke the access in Lunch Flow before you disconnect, the connection shows <UiElement>Needs reconnection</UiElement> after its next sync. You can then disconnect the connection, or reconnect it with a new key.
