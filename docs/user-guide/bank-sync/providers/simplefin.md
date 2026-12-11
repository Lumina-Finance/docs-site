---
title: SimpleFIN
description: Get a setup token, add the connection, and learn how far back SimpleFIN reaches, how it limits requests and how to revoke its access.
---

This page covers what is specific to SimpleFIN. The rest of the bank sync guide applies to every provider and links here for every SimpleFIN difference. The app marks SimpleFIN as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'What you need', value: 'A setup token from SimpleFIN Bridge'},
    {label: 'History reaches', value: 'Up to 12 months'},
    {label: 'Daily requests', value: '24 in any 24 hours'},
  ]}
/>

## About SimpleFIN {#about}

SimpleFIN Bridge is a service that connects to your banks and shares their transactions with apps that have your permission. You add your banks to SimpleFIN Bridge and sign in to them there, and Lumina Finance never sees your bank login. One setup token covers all the banks in your SimpleFIN Bridge account.

In the app, SimpleFIN is the provider and SimpleFIN Bridge is the site where you manage your bank logins.

## Getting a setup token {#getting-a-setup-token}

A setup token is a long string of characters that SimpleFIN Bridge creates for you to paste into the app. SimpleFIN Bridge's own help explains how to add your banks and create one.

Each token works once and expires if you don't use it, so create one when you are ready to paste it. Banks you add to SimpleFIN Bridge later appear on the same connection, with no new token.

## Adding the connection {#adding-the-connection}

Open the dialogue as [Connecting a provider](../connecting-and-linking.md#adding-the-connection) describes, then fill in these fields:

| Field | What to enter |
|-|-|
| <UiElement>Provider</UiElement> | <UiElement>SimpleFIN</UiElement> |
| <UiElement>Nickname</UiElement> | Optional, up to 64 characters. The app shows the nickname instead of "SimpleFIN" wherever the connection appears. |
| <UiElement>Setup token</UiElement> | The whole token from SimpleFIN Bridge, with nothing before or after. |

Choose <UiElement>Connect</UiElement>, and the app lists your bank accounts. You then see a message such as "Connected to SimpleFIN with 4 bank accounts. Please link each bank account from the matching account's page." When listing takes longer, the message says the bank accounts will appear shortly.

One connection reaches every bank account in your SimpleFIN Bridge account. If you keep banks in more than one SimpleFIN Bridge account, add a connection for each.

### When the connection isn't added {#when-the-connection-isnt-added}

The app tells you what went wrong in the dialogue:

| The app says | What to do |
|-|-|
| "That doesn't look like a SimpleFIN setup token. Please copy the whole token from SimpleFIN Bridge and try again" | Part of the token is probably missing. Copy all of the token, with nothing before or after. |
| "That setup token is too long. Please copy only the token from SimpleFIN Bridge and try again" | You pasted more than the token. Copy only the token. |
| "This setup token has already been used. Please create a new one in SimpleFIN Bridge" | Each token works once. Create a new token and paste that. |
| "SimpleFIN Bridge couldn't be reached. Please try again in a few minutes" | Try again later. If the app then says you already used the token, create a new token. |
| "SimpleFIN Bridge reports a payment problem" | Check the payment details in your SimpleFIN Bridge account. |
| "This setup token points to simplefin.example.com. This Lumina Finance server isn't set up to contact simplefin.example.com" | The token is for a SimpleFIN server that your Lumina Finance server doesn't allow. Ask whoever runs your server. |

If the app loses the reply while adding a connection, it says "Oops, something went wrong. The connection may have been added, so please check before you create a new setup token." Look for the connection in the list first, since a token that worked once can't work again.

## Reconnecting {#reconnecting}

SimpleFIN Bridge may stop accepting a connection, for example after you revoke its access there. The connection's details then say "SimpleFIN rejected this connection", and every account on it goes without syncing. [Needs reconnection](../sync-status-and-balances.md#needs-reconnection) gives the steps.

The reconnect dialogue says "SimpleFIN Bridge no longer accepts this connection. Please create a new setup token in SimpleFIN Bridge and paste the setup token below." When you finish, the app confirms with a message such as "Reconnected to SimpleFIN. Syncing resumes for 3 accounts." The message also says if any account needs its bank account chosen again.

## How far back history reaches {#how-far-back-history-reaches}

An import can reach back 12 months, unless whoever runs your server sets another number. The step for choosing where history starts says "SimpleFIN reaches back up to 12 months, but some banks keep less."

SimpleFIN Bridge refuses requests that span more than 90 days, so the app brings in a long history in parts of up to 90 days.

When a bank keeps less history than you asked for, the account shows a reminder after the import. SimpleFIN words the reminders this way:

| Reminder | The reminder says |
|-|-|
| <UiElement>Less history than your chosen start</UiElement> | "SimpleFIN returned transactions from Apr 12, 2026, not Oct 1, 2025. The bank probably keeps no more history." |
| <UiElement>No history returned yet</UiElement> | "SimpleFIN hasn't returned any posted transactions from Oct 1, 2025 yet. If you used this account since then, please check for missing transactions." |
| <UiElement>You may be missing some transactions</UiElement> | "SimpleFIN sent its maximum number of transactions for Oct 14, 2025, so that day may have more transactions. Please check that day's transactions." |

[History reminders](../sync-status-and-balances.md#history-reminders) covers the timing of each reminder.

## Daily requests {#daily-requests}

Each connection can make 24 SimpleFIN requests in any 24 hours, unless whoever runs your server sets a lower number. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> share the requests. <UiElement>Requests, 24 hours</UiElement> in the connection's details shows how many are left, such as "18 of 24 left".

When none are left, the next sync waits for a free request. <UiElement>Sync now</UiElement> then says "This connection has used its 24 SimpleFIN requests in the last 24 hours. More are available in 3 hours." When SimpleFIN Bridge itself asks the app to make fewer requests, it says "SimpleFIN says this connection has reached its request limit. More are available in 3 hours."

## Signing in to a bank again {#signing-in-to-a-bank-again}

When a bank asks you to sign in again, SimpleFIN Bridge can't fetch that bank's accounts. Please sign in to the bank again in SimpleFIN Bridge, and see SimpleFIN Bridge's own help for the steps. The account picks up on its next daily sync, and <UiElement>Sync now</UiElement> brings the account up to date right after your sign-in.

The app points you to SimpleFIN Bridge in three places:

- The account's <UiElement>Bank link</UiElement> section says "Please sign in to your bank again in SimpleFIN Bridge."
- The connection's list of institutions says "Sign in again in SimpleFIN Bridge" beside the bank.
- The ⓘ beside the connection's status says "Please sign in to Harbour Bank again in SimpleFIN Bridge. The app checks again each day."

## The connection's server {#the-connections-server}

<UiElement>Server</UiElement> in the connection's details is the SimpleFIN server in use for the connection. A setup token points to a server chosen by whoever created the token, and your Lumina Finance server contacts only the SimpleFIN servers allowed in its settings. SimpleFIN Bridge's servers are always allowed, and [Bank sync](../../../self-hosting/bank-sync.md#simplefin) in the self-hosting guide explains how to add others.

## Transactions a bank takes back {#transactions-a-bank-takes-back}

SimpleFIN doesn't report transactions that a bank takes back, so in review you see only new items and corrections.

## Messages that name SimpleFIN {#messages}

Other pages describe these messages in general terms. The app words them this way for SimpleFIN:

| Where you see it | The app says |
|-|-|
| A bank transaction in your ledger, on its bank icon | "From SimpleFIN" |
| A refused file import or bulk edit on a day the bank supplies | "SimpleFIN supplies this account's transactions from Jul 1, 2026 to today" |
| A refused move to another account | "While the account is linked, transactions from SimpleFIN stay in Visa" |
| A refused delete | "Imported from SimpleFIN. While Visa is linked, please edit this transaction instead" |
| A refused archive | "This account is linked to SimpleFIN. Please unlink the account first." |
| The bank's balance when you compare balances | <UiElement>SimpleFIN</UiElement> |
| The balance match offer | <UiElement>Match SimpleFIN's balance</UiElement> |
| The note on the balance adjustment | "Matched to SimpleFIN's balance" |
| <UiElement>Sync now</UiElement> when the connection needs a new token | "Please reconnect SimpleFIN in Settings first" |
| The status detail of <UiElement>Needs reconnection</UiElement> | "Please reconnect SimpleFIN in Settings" |
| The status detail of <UiElement>Choose bank account</UiElement> | "SimpleFIN now lists it differently" |
| The account's request to choose the bank account again | "SimpleFIN now lists Everyday differently. Please choose Everyday's bank account again to resume syncing." |

## Emails {#emails}

The emails about your connections carry these subjects:

- "Reconnect SimpleFIN to resume syncing"
- "Sign in to your bank again in SimpleFIN Bridge"
- "Choose a bank account again to resume syncing"

## Disconnecting and revoking access {#disconnecting-and-revoking-access}

[Disconnecting a connection](../linked-accounts.md#disconnecting-a-connection) explains the steps. When the disconnection finishes, the app says "Disconnected from SimpleFIN and unlinked 2 accounts. Please also revoke Lumina Finance's access in SimpleFIN Bridge to stop sharing data." SimpleFIN Bridge's own help explains how to revoke the access.

If you revoke the access in SimpleFIN Bridge before you disconnect, the connection shows <UiElement>Needs reconnection</UiElement> after its next sync. You can then disconnect the connection, or reconnect it with a new setup token.
