---
title: Sync status and balances
description: What each bank sync status means and what it needs from you, how to sync on demand, and how to match your balance to the bank's.
---

Every linked account shows a short status that tells you whether it is up to date and whether it needs anything from you. This page explains each status, how often accounts sync, how to match your ledger to the bank's balance, and the reminders you may see after an import.

## Where to find an account's status

On an account's page, the status sits beside <UiElement>Bank sync</UiElement>, with a coloured dot. Choose it to open the account's <UiElement>Bank link</UiElement> section, which shows the same status beside <UiElement>Status</UiElement>. Hover over or tap the ⓘ for <UiElement>Sync details</UiElement>, such as when the next sync is due.

The dot's colour tells you at a glance whether anything needs you:

| Dot | Meaning |
|-|-|
| Teal | The app is working on it. The dot blinks while it fetches from the bank. |
| Green | Up to date. |
| Yellow | Waiting on your review, or nothing you can do right now. |
| Red | Syncing has stopped until you fix something. |
| Hollow | The account doesn't sync. |

## Every status, and what to do

| Status | Dot | What it means | What to do |
|-|-|-|-|
| <UiElement>Synced 3 hours ago</UiElement> | Green | Everything is up to date as of the time shown. | Nothing. |
| <UiElement>Not synced yet</UiElement> | Green | The account is linked and its first sync hasn't finished. | Nothing. |
| <UiElement>Starts soon</UiElement> | Teal | The first import waits about 2 minutes for you to link your other accounts. | Link your other accounts, or choose <UiElement>Sync now</UiElement> to start at once. |
| <UiElement>Importing · 2 of 5</UiElement> | Teal | The history is coming in, one part at a time. | Nothing. You can review what has arrived. |
| <UiElement>Syncing</UiElement> | Teal | The app is fetching from the bank right now. | Nothing. |
| <UiElement>Retrying at 4:30 PM</UiElement> | Teal | The last attempt failed, and the app tries again at that time. | Nothing, unless it keeps failing. |
| <UiElement>85 new to review</UiElement> | Yellow | 80 or more new transactions wait, so the account is close to pausing. | Review some. Syncing pauses at 100. |
| <UiElement>Paused · 105 new to review</UiElement> | Yellow | 100 or more new transactions wait, so syncing has stopped. | Review until 50 or fewer wait, and syncing resumes. |
| <UiElement>Last sync failure</UiElement> | Yellow | The last sync failed in a way the app doesn't retry, such as a payment problem in SimpleFIN Bridge. The next daily sync tries again. | Fix the cause, then choose <UiElement>Sync now</UiElement>. |
| <UiElement>Provider unavailable</UiElement> | Yellow | Your server no longer offers SimpleFIN. | Ask whoever runs your server. |
| <UiElement>Needs bank sign-in</UiElement> | Red | Your bank wants you to sign in again in SimpleFIN Bridge. | Sign in there. |
| <UiElement>Needs reconnection</UiElement> | Red | SimpleFIN Bridge no longer accepts the connection, so every account on it has stopped syncing. | Reconnect it in Settings with a new setup token. |
| <UiElement>Choose bank account</UiElement> | Red | SimpleFIN now lists the bank account differently, so the app can't tell it is the same one. | Choose the bank account again. |
| <UiElement>Sync failure</UiElement> | Red | A sync failed and the app has no next attempt planned. <UiElement>Sync details</UiElement> gives the reason. | Fix the cause, then choose <UiElement>Sync now</UiElement>. |
| <UiElement>No bank link</UiElement> | Hollow | The account isn't linked to a bank account. | Link it if you want it to sync. |
| <UiElement>Manual only</UiElement> | Hollow | The account is shared with a group, and these can't link to a bank yet. | Keep it up to date yourself. |
| <UiElement>Checking…</UiElement> | Hollow | The app is loading the status. | Nothing. |
| <UiElement>Status unavailable</UiElement> | Hollow | The app couldn't load the status. | Reload the page. |

Times and counts change with each account, so you may see <UiElement>Synced 2 days ago</UiElement> or <UiElement>Importing · 1 of 4</UiElement>. When more than one status applies, the account shows the most pressing one, starting with anything only you can fix.

## How often accounts sync

Each linked account syncs about once a day, roughly 24 hours after its last sync started plus up to 30 minutes. Choose <UiElement>Sync now</UiElement> for new transactions sooner. If a sync fails, the app retries 30, 60 and 90 minutes after the attempt before. When those fail too, the account shows <UiElement>Sync failure</UiElement>. An outage is the exception, since the app tries again every 12 hours.

Each connection can make a set number of SimpleFIN requests in any 24 hours, 20 unless whoever runs your server sets another number. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> share them. <UiElement>Requests, 24 hours</UiElement> in the connection's details shows how many are left, such as "18 of 20 left". When none are left, the next sync waits until one frees up.

## Syncing now

To check for new transactions right away, choose <UiElement>Sync now</UiElement> in the account's <UiElement>Bank link</UiElement> section, or the refresh icon beside <UiElement>Bank sync</UiElement>. The button then reads "Sync underway" and the status shows the sync running.

<UiElement>Sync now</UiElement> is unavailable when it couldn't do anything useful, and it says why:

| It says | Why |
|-|-|
| "The import is still in progress" | The account's history is still coming in. |
| "A sync is already in progress" | Wait for it to finish. |
| "Please reconnect SimpleFIN in Settings first" | The connection needs a new setup token. |
| "Please choose the bank account again first" | Confirm which bank account the account follows. |
| "Paused until 50 or fewer items wait for review" | Review some of the waiting items. |
| "This connection has used its 20 SimpleFIN requests in the last 24 hours. More are available in 3 hours." | The connection's daily requests are used up. |
| "Bank sync isn't set up on this server yet." | The server isn't running bank sync. Ask whoever runs it. |

## Statuses that need you

### Needs bank sign-in

Some banks ask you to sign in again every so often, or after you change your password. Until you do, SimpleFIN Bridge can't fetch that bank's accounts. Sign in to your bank again in SimpleFIN Bridge. The account picks up on its next daily sync, or you can choose <UiElement>Sync now</UiElement> right after.

Only the accounts at that bank stop. Accounts at your other banks keep syncing, even on the same connection.

### Needs reconnection

SimpleFIN Bridge has stopped accepting the connection, for example because its access was revoked there. Every account on the connection stops syncing until you reconnect it:

1. In SimpleFIN Bridge, create a new setup token.
2. Open <UiPath>Settings → Bank connections</UiPath> and open the connection. It says "SimpleFIN rejected this connection". From an account, <UiElement>Open settings</UiElement> takes you there.
3. Choose <UiElement>Reconnect</UiElement>, paste the new token and choose <UiElement>Reconnect</UiElement> again.

The linked accounts pick up where they stopped. The app confirms with a message such as "Reconnected to SimpleFIN. Syncing resumes for 3 accounts." and says if any account needs its bank account chosen again.

### Choose bank account

Now and then, SimpleFIN stops listing a linked bank account the way it did before, or lists it in another currency, such as after a reconnection. The app stops syncing that account and asks you to confirm which bank account it follows.

Open the account's <UiElement>Bank link</UiElement> section and choose <UiElement>Choose bank account</UiElement>. Check the names and balances, pick the matching bank account, choose where history starts, and choose <UiElement>Relink</UiElement>.

### Emails about your connections

When a connection or account starts needing you, the app sends one email to say so:

- "Reconnect SimpleFIN to resume syncing"
- "Sign in to your bank again in SimpleFIN Bridge"
- "Choose a bank account again to resume syncing"

You get one email each time a problem starts, with no daily reminder.

## Connection statuses {#connection-statuses}

In <UiPath>Settings → Bank connections</UiPath>, each connection has a status of its own:

| Status | What it means |
|-|-|
| <UiElement>OK</UiElement> | The connection works. |
| <UiElement>Needs bank sign-in</UiElement> | At least one bank on it needs you to sign in again in SimpleFIN Bridge. Hover over the ⓘ to see which. |
| <UiElement>Needs reconnection</UiElement> | SimpleFIN Bridge rejected the connection. Reconnect it with a new setup token. |
| <UiElement>Provider unavailable</UiElement> | Your server no longer offers SimpleFIN. |

## Comparing with the bank's balance {#comparing-with-the-banks-balance}

Once an account has synced, its <UiElement>Bank link</UiElement> section compares the bank's balance with your ledger's:

- **SimpleFIN** is the bank's balance, with the time it was read and the available balance when the bank sends one.
- **Ledger** is your account's balance at the end of that same day.
- **Difference** is your ledger minus the bank's balance, or <UiElement>None</UiElement> when they match.

Items waiting for review and transactions the bank hasn't posted explain most differences. If the bank sends a balance the app can't read exactly in your account's currency, the bank's balance reads <UiElement>Unavailable</UiElement> and the app compares nothing.

## Matching the bank's balance {#matching-the-banks-balance}

An import brings in transactions from its start day onward, but not what the account held before then. So your ledger usually differs from the bank's balance by the amount in the account the day before the import started. Whenever the two balances differ, the section offers <UiElement>Match SimpleFIN's balance</UiElement>. It records one balance adjustment that closes the gap.

The adjustment is dated the day before the import started, so it never lands on a day the bank supplies. Its amount is the bank's balance minus your ledger's, leaving out what adding your waiting items would change, since the bank's balance already holds them. The offer waits while an import runs, and it returns whenever a new difference opens.

:::example[Matching a chequing account]
You linked your chequing account with history from Jul 1, 2026, and you reviewed everything the import brought in. The bank's balance reads $2,480.15 and your ledger's reads $1,630.40, so <UiElement>Difference</UiElement> shows −$849.75.

<UiElement>Match SimpleFIN's balance</UiElement> says "Adds a balance adjustment on Jun 30, 2026." with an <UiElement>Adjustment</UiElement> of +$849.75. Choose <UiElement>Record adjustment</UiElement>. The app adds a balance adjustment of $849.75 on Jun 30 with the note "Matched to SimpleFIN's balance", and <UiElement>Difference</UiElement> reads <UiElement>None</UiElement>.
:::

If you entered any waiting items by hand, the offer says "If you entered any waiting items by hand, please review those items first." Dismissing a duplicate changes the amount. If the amount moved after you opened the section, the app says "The difference has changed. Please check the new amount and try again."

## History reminders {#history-reminders}

After an import, or after a catch-up over more than a week, the app checks whether SimpleFIN sent as much history as you asked for. If not, a reminder appears in the account's <UiElement>Bank link</UiElement> section:

| Reminder | What it means |
|-|-|
| <UiElement>Less history than your chosen start</UiElement> | SimpleFIN's earliest transaction is more than a week after the day you chose. The bank probably keeps no more history. |
| <UiElement>No history returned yet</UiElement> | SimpleFIN hasn't sent any posted transactions from your chosen start. If you used the account since then, check for missing transactions. |
| <UiElement>You may be missing some transactions</UiElement> | SimpleFIN sent its maximum number of transactions for one day, so that day may have more. Check that day's transactions. |

The week of grace covers a quiet account with no activity in its first days. <UiElement>No history returned yet</UiElement> goes away on its own once a later sync brings posted transactions from your chosen start. Every reminder stays until you choose its <UiElement>Dismiss</UiElement> button.

:::example[A bank that keeps six months]
You link your savings account on October 9, 2026, with history from Oct 1, 2025. The bank keeps about six months, so SimpleFIN's earliest transaction is from Apr 12, 2026. When the import finishes, the account shows <UiElement>Less history than your chosen start</UiElement> with "SimpleFIN returned transactions from Apr 12, 2026, not Oct 1, 2025. The bank probably keeps no more history."

The transactions from October to April never arrive. Because those days fall after the import's start, the app also refuses transactions you try to enter by hand on them while the account is linked.
:::
