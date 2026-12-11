---
title: Enable Banking
description: Register your own Enable Banking application, connect one bank by signing in at the bank, and learn how far back it reaches, how it limits requests and when its sign-in ends.
---

This page covers what is specific to Enable Banking. The rest of the bank sync guide applies to every provider and links here for every Enable Banking difference. The app marks Enable Banking as <UiElement>Beta</UiElement>.

<GuideFacts
  items={[
    {label: 'What you need', value: 'Application ID and private key'},
    {label: 'History reaches', value: 'Up to 24 months'},
    {label: 'Daily requests', value: '4 in any 24 hours'},
    {label: 'Covers', value: 'European banks'},
  ]}
/>

## About Enable Banking {#about}

Enable Banking is a service that connects apps to European banks. You register your own Enable Banking application, and each connection in the app covers one bank. You sign in at your bank itself, and Lumina Finance never sees your bank login. The bank then shares the accounts you choose with your application.

In the app, Enable Banking is the provider. You manage your application on enablebanking.com.

## Getting an application {#getting-an-application}

The app needs four things from you: your application's ID, its private key, and your bank's country and name. Enable Banking's own help explains how to register a production application and download its private key as a `.pem` file. Two more steps matter for the app:

- Please add the address the app shows in the dialogue to your application's redirect URLs. It is the address you use to open the app, followed by `/settings/bank-authorization`. Your bank sends you back to this address after you sign in.
- Please link the accounts you want on your application in Enable Banking. A production application that is still in restricted mode reaches only the accounts linked on it.

## Adding the connection {#adding-the-connection}

Open the dialogue as [Connecting a provider](../connecting-and-linking.md#adding-the-connection) describes, then fill in these fields:

| Field | What to enter |
|-|-|
| <UiElement>Provider</UiElement> | <UiElement>Enable Banking</UiElement> |
| <UiElement>Nickname</UiElement> | Optional, up to 64 characters. The app shows the nickname instead of "Enable Banking" wherever the connection appears. |
| <UiElement>Application ID</UiElement> | The whole application ID, with nothing before or after. |
| <UiElement>Private key</UiElement> | The whole key, from its BEGIN line to its END line. You can paste the key or drop the `.pem` file onto the field. |
| <UiElement>Country</UiElement> | The bank's country as a two-letter code, such as FI or DE. |
| <UiElement>Bank</UiElement> | The bank's name as Enable Banking lists it. |

Choose <UiElement>Go to your bank</UiElement>, and the app sends you to your bank to sign in and share your accounts. Your bank then sends you back to the app. You see a message such as "Connected to Enable Banking with 2 bank accounts. Please link each bank account from the matching account's page."
One connection reaches the accounts you shared at one bank. For another bank, add another connection.

If your bank doesn't approve access, the app says "Nothing was added: your bank didn't approve access."

### When the connection isn't added {#when-the-connection-isnt-added}

The app tells you what went wrong in the dialogue, or on the page you return to:

| The app says | What to do |
|-|-|
| "That doesn't look like an Enable Banking application ID. Please copy the whole application ID and try again" | Part of the ID is probably missing. Please copy all of it. |
| "That doesn't look like the private key Enable Banking gave you. Please paste the whole .pem file, from the BEGIN line to the END line, and try again" | Please paste the whole key, or drop the file. |
| "Please give the bank's country as its two-letter code, such as FI or DE, and try again" | Please use the two-letter code. |
| "We couldn't find" the bank "on Enable Banking. Please check the name and country" | Please give the bank's name exactly as Enable Banking lists it. |
| "Enable Banking rejected this application. Please check the application ID and private key and try again" | Please check that the ID and the key belong to the same application. |
| "Enable Banking doesn't accept" an address "for this application. Please add it to the application's redirect URLs and try again" | Please add the address to your application's redirect URLs in Enable Banking. |
| "Your bank shared no accounts. Please link the accounts you want on your Enable Banking application, then connect again and share them at your bank" | Please link the accounts on your application, then connect again. |
| "This bank sign-in has expired or was already used. Please connect again" | Please start again from <UiElement>Add a connection</UiElement>. |

## Reconnecting {#reconnecting}

A bank sign-in lasts as long as the bank allows, up to 180 days, and 90 days when the bank gives no limit. When it ends, or when your bank asks you to sign in again, the connection shows <UiElement>Needs reconnection</UiElement> and every account on it goes without syncing. [Needs reconnection](../sync-status-and-balances.md#needs-reconnection) gives the steps. For Enable Banking you fill in the details again and sign in at your bank again, so the last button reads <UiElement>Go to your bank</UiElement>. When you finish, the app confirms with a message such as "Reconnected to Enable Banking. Syncing resumes for 2 accounts."

## How far back history reaches {#how-far-back-history-reaches}

An import can reach back 24 months. The step for choosing where history starts says "Enable Banking reaches back up to 24 months, but some banks keep less." Many banks share a long history only for about an hour after you sign in, and about 90 days after that. Please link your accounts soon after you sign in at your bank.

The app reads a first import's whole history in a single part, where other providers bring in a long history in parts of up to 90 days. When a bank keeps less history than you asked for, the account shows a reminder after the import. [History reminders](../sync-status-and-balances.md#history-reminders) covers the three reminders, and each one names Enable Banking.

## Daily requests {#daily-requests}

Each connection can import, sync or list its bank accounts 4 times in any 24 hours, unless whoever runs your server sets another number. Banks let an app read an account without you present only a few times a day. Each of these counts once, however many calls the app makes to Enable Banking. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> share them. <UiElement>Requests, 24 hours</UiElement> in the connection's details shows how many are left, such as "3 of 4 left".

When none are left, the next sync waits for a free one. <UiElement>Sync now</UiElement> then says "This connection has used its 4 Enable Banking requests in the last 24 hours. More are available in 3 hours." Some banks limit reads on their own. The account's details then say "The bank limits how often accounts can be read without you signed in. The next sync tries again."

## Transactions a bank takes back {#transactions-a-bank-takes-back}

Enable Banking doesn't report transactions that a bank takes back, so in review you see only new items and corrections.

## Messages that name Enable Banking {#messages}

Other pages describe these messages in general terms. The app words them this way for Enable Banking:

| Where you see it | The app says |
|-|-|
| A bank transaction in your ledger, on its bank icon | "From Enable Banking" |
| A refused file import or bulk edit on a day the bank supplies | "Enable Banking supplies this account's transactions from Jul 1, 2026 to today" |
| A refused move to another account | "While the account is linked, transactions from Enable Banking stay in Visa" |
| A refused delete | "Imported from Enable Banking. While Visa is linked, please edit this transaction instead" |
| A refused archive | "This account is linked to Enable Banking. Please unlink the account first." |
| The bank's balance when you compare balances | <UiElement>Enable Banking</UiElement> |
| The balance match offer | <UiElement>Match Enable Banking's balance</UiElement> |
| The note on the balance adjustment | "Matched to Enable Banking's balance" |
| <UiElement>Sync now</UiElement> when the connection needs a new sign-in | "Please reconnect Enable Banking in Settings first" |
| The status detail of <UiElement>Needs reconnection</UiElement> | "Please reconnect Enable Banking in Settings" |
| The status detail of <UiElement>Choose bank account</UiElement> | "Enable Banking now lists it differently" |

## Emails {#emails}

The emails about your connections carry these subjects:

- "Reconnect Enable Banking to resume syncing"
- "Choose a bank account again to resume syncing"

## Disconnecting and revoking access {#disconnecting-and-revoking-access}

[Disconnecting a connection](../linked-accounts.md#disconnecting-a-connection) explains the steps. When the disconnection finishes, the app says "Disconnected from Enable Banking and unlinked 2 accounts. Please also revoke Lumina Finance's access in enablebanking.com to stop sharing data." Enable Banking's own help explains how to revoke the access.
