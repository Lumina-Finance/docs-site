---
title: Akahu
description: Get your Akahu personal app's tokens, add the connection, and learn how far back Akahu reaches, how it limits requests and how to revoke its access.
---

This page covers what is specific to Akahu. The rest of the bank sync guide applies to every provider and links here for every Akahu difference. The app marks Akahu as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'What you need', value: 'An app ID token and a user access token'},
    {label: 'History reaches', value: 'Up to 24 months'},
    {label: 'Daily requests', value: '24 in any 24 hours'},
  ]}
/>

## About Akahu {#about}

Akahu is a service that connects to your banks and shares their transactions with apps that have your permission. You connect your banks to a personal app in Akahu and sign in to them there, and Lumina Finance never sees your bank login. One personal app covers all the bank accounts you connect to it.

In the app, Akahu is the provider and my.akahu.nz is the site where you manage your personal app.

## Getting your tokens {#getting-your-tokens}

A personal app has two tokens, and the app asks for both: an app ID token and a user access token. Each is a long string of characters for you to paste into the app. Akahu's own help explains how to create a personal app, connect your banks to it and find its tokens.

Banks you connect to the personal app later appear on the same connection, with no new tokens.

## Adding the connection {#adding-the-connection}

Open the dialogue as [Connecting a provider](../connecting-and-linking.md#adding-the-connection) describes, then fill in these fields:

| Field | What to enter |
|-|-|
| <UiElement>Provider</UiElement> | <UiElement>Akahu</UiElement> |
| <UiElement>Nickname</UiElement> | Optional, up to 64 characters. The app shows the nickname instead of "Akahu" wherever the connection appears. |
| <UiElement>App ID token</UiElement> | The whole app ID token from your personal app, with nothing before or after. |
| <UiElement>User access token</UiElement> | The whole user access token from your personal app, with nothing before or after. |

Choose <UiElement>Connect</UiElement>, and the app lists your bank accounts. You then see a message such as "Connected to Akahu with 3 bank accounts. Please link each bank account from the matching account's page." When listing takes longer, the message says the bank accounts will appear shortly.

One connection reaches every bank account you connected to your personal app. If you keep banks in more than one personal app, add a connection for each.

### When the connection isn't added {#when-the-connection-isnt-added}

The app tells you what went wrong in the dialogue:

| The app says | What to do |
|-|-|
| "That doesn't look like an Akahu app ID token. Please copy the whole token from your Akahu personal app and try again" | Part of the token is probably missing. Please copy all of it. The same message exists for the user access token. |
| "Akahu rejected these tokens. Please check both the app ID token and the user access token in your Akahu personal app and try again" | Please check that both tokens come from the same personal app. |
| "Lumina Finance couldn't reach Akahu. Please try again in a few minutes" | Please try again later. |
| "This Lumina Finance server is not set up to contact" followed by an address | Please ask whoever runs your server. |

## Reconnecting {#reconnecting}

Akahu may stop accepting the tokens, for example after you revoke the personal app's access. The connection's details then say "Akahu rejected this connection", and every account on it goes without syncing. [Needs reconnection](../sync-status-and-balances.md#needs-reconnection) gives the steps. You paste both tokens again, and the app confirms with a message such as "Reconnected to Akahu. Syncing resumes for 3 accounts."

## How far back history reaches {#how-far-back-history-reaches}

An import can reach back 24 months. The step for choosing where history starts says "Akahu reaches back up to 24 months, but some banks keep less." The app brings in a long history in parts of up to 90 days.

When a bank keeps less history than you asked for, the account shows a reminder after the import. [History reminders](../sync-status-and-balances.md#history-reminders) covers the three reminders, and each one names Akahu.

## Daily requests {#daily-requests}

Each connection can import, sync or list its bank accounts 24 times in any 24 hours, unless whoever runs your server sets another number. Each of these counts once, however many calls the app makes to Akahu. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> share them. <UiElement>Requests, 24 hours</UiElement> in the connection's details shows how many are left, such as "18 of 24 left".

When none are left, the next sync waits for a free one. <UiElement>Sync now</UiElement> then says "This connection has used its 24 Akahu requests in the last 24 hours. More are available in 3 hours."

## Signing in to a bank again {#signing-in-to-a-bank-again}

When Akahu says a bank needs a reconnection, the account shows <UiElement>Needs bank sign-in</UiElement> and the details say "Akahu says this bank needs a reconnection. Please reconnect it in your Akahu personal app, then sync again." Please reconnect the bank in your personal app, and see Akahu's own help for the steps. The account picks up on its next daily sync, and <UiElement>Sync now</UiElement> brings the account up to date right after you reconnect.

The app points you to my.akahu.nz in three places:

- The account's <UiElement>Bank link</UiElement> section says "Please sign in to your bank again in my.akahu.nz."
- The connection's list of institutions says "Sign in again in my.akahu.nz" beside the bank.
- The ⓘ beside the connection's status names the bank and says to sign in again in my.akahu.nz.

## Transactions a bank takes back {#transactions-a-bank-takes-back}

Akahu doesn't report transactions that a bank takes back, so in review you see only new items and corrections.

## Messages that name Akahu {#messages}

Other pages describe these messages in general terms. The app words them this way for Akahu:

| Where you see it | The app says |
|-|-|
| A bank transaction in your ledger, on its bank icon | "From Akahu" |
| A refused file import or bulk edit on a day the bank supplies | "Akahu supplies this account's transactions from Jul 1, 2026 to today" |
| A refused move to another account | "While the account is linked, transactions from Akahu stay in Visa" |
| A refused delete | "Imported from Akahu. While Visa is linked, please edit this transaction instead" |
| A refused archive | "This account is linked to Akahu. Please unlink the account first." |
| The bank's balance when you compare balances | <UiElement>Akahu</UiElement> |
| The balance match offer | <UiElement>Match Akahu's balance</UiElement> |
| The note on the balance adjustment | "Matched to Akahu's balance" |
| <UiElement>Sync now</UiElement> when the connection needs new tokens | "Please reconnect Akahu in Settings first" |
| The status detail of <UiElement>Needs reconnection</UiElement> | "Please reconnect Akahu in Settings" |
| The status detail of <UiElement>Choose bank account</UiElement> | "Akahu now lists it differently" |

## Emails {#emails}

The emails about your connections carry these subjects:

- "Reconnect Akahu to resume syncing"
- "Sign in to your bank again in my.akahu.nz"
- "Choose a bank account again to resume syncing"

## Disconnecting and revoking access {#disconnecting-and-revoking-access}

[Disconnecting a connection](../linked-accounts.md#disconnecting-a-connection) explains the steps. When the disconnection finishes, the app says "Disconnected from Akahu and unlinked 2 accounts. Please also revoke Lumina Finance's access in my.akahu.nz to stop sharing data." Akahu's own help explains how to revoke the access.

If you revoke the access in Akahu before you disconnect, the connection shows <UiElement>Needs reconnection</UiElement> after its next sync. You can then disconnect the connection, or reconnect it with new tokens.
