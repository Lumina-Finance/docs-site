---
title: Sync status and balances
sidebar_position: 3
description: What each bank sync status means and what it needs from you, how to sync on demand, and how to match your balance to the bank's.
---

Every linked account shows a short status that tells you whether the account is up to date and whether it needs anything from you. This page explains each status, how often accounts sync, how to match your ledger to the bank's balance, and the reminders you may see after an import.

<GuideFacts
  caption="A coloured dot beside the status says whether anything needs you."
  items={[
    {label: 'Where to look', value: "The account's page, beside Bank sync"},
    {label: 'How often', value: 'Once a day, at your daily sync time'},
    {label: 'Sooner', value: 'Sync now, in the Bank link section'},
    {label: 'If the balances differ', value: 'Record adjustment brings them together'},
  ]}
/>

## Where to find an account's status

On an account's page, the status sits beside <UiElement>Bank sync</UiElement>, with a coloured dot. Choose the status to open the account's <UiElement>Bank link</UiElement> section. There the same status sits beside <UiElement>Status</UiElement>. Hover over or tap the ⓘ for <UiElement>Sync details</UiElement>, such as the time of the next sync.

<GuideShot
  name="bank-link"
  width={2200}
  height={1322}
  alt="An account's Bank link section, with its status, the bank's balance beside the ledger's, and the buttons under them"
  caption="An account's bank link, with the bank's balance beside your ledger's and the difference between them."
/>

The dot's colour tells you at a glance whether anything needs you:

| Dot | Meaning |
|-|-|
| Teal | The app is working on the account. The dot blinks while the app fetches from the bank. |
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
| <UiElement>Importing · 2 of 5</UiElement> | Teal | The history is coming in, one part at a time. When the connection has no request left, <UiElement>Sync details</UiElement> says when the next part starts. | Nothing. You can review what has arrived. |
| <UiElement>Syncing</UiElement> | Teal | The app is fetching from the bank right now. | Nothing. |
| <UiElement>Retrying at 4:30 PM</UiElement> | Teal | The last attempt failed, and the app tries again at that time. | Nothing, unless the failures continue. |
| <UiElement>85 new to review</UiElement> | Yellow | 80 or more new transactions wait, so the account is close to pausing. | Review some. Syncing pauses at 100. |
| <UiElement>Paused · 105 new to review</UiElement> | Yellow | 100 or more new transactions wait, so syncing has stopped. | Review until 50 or fewer wait, and syncing resumes. |
| <UiElement>Sync paused</UiElement> | Yellow | Automatic syncing is paused for your account, and <UiElement>Sync details</UiElement> says "Automatic sync is paused". A sync you start with <UiElement>Sync now</UiElement> still runs. | Nothing, unless you want a sync right now. |
| <UiElement>Last sync failure</UiElement> | Yellow | The last sync failed in a way the app doesn't retry, such as a payment problem to settle with the provider. The next daily sync tries again. | Fix the cause, then choose <UiElement>Sync now</UiElement>. |
| <UiElement>Provider unavailable</UiElement> | Yellow | Your server doesn't offer the connection's provider. | Ask whoever runs your server. |
| <UiElement>Needs bank sign-in</UiElement> | Red | Your bank wants you to sign in again on the provider's site. | Sign in there. |
| <UiElement>Needs reconnection</UiElement> | Red | The provider has stopped accepting the connection, so every account on the connection has stopped syncing. | Reconnect in Settings with a new credential. |
| <UiElement>Needs two-factor sign-in</UiElement> | Red | Your account has lost its authenticator app and passkeys, so bank sync is paused. | Add one under <UiPath>Settings → Security</UiPath>. See [Two-factor sign-in](connecting-and-linking.md#two-factor-sign-in). |
| <UiElement>Choose bank account</UiElement> | Red | The provider now lists the bank account differently, so the app can't tell the listing is the same bank account. | Choose the bank account again. |
| <UiElement>Sync failure</UiElement> | Red | A sync failed and the app has no next attempt planned. <UiElement>Sync details</UiElement> gives the reason. | Fix the cause, then choose <UiElement>Sync now</UiElement>. |
| <UiElement>No bank link</UiElement> | Hollow | The account isn't linked to a bank account. | Link the account if you want it to sync. |
| <UiElement>Manual only</UiElement> | Hollow | The account is shared with a group, and these can't link to a bank yet. | Keep the account up to date yourself. |
| <UiElement>Checking…</UiElement> | Hollow | The app is loading the status. | Nothing. |
| <UiElement>Status unavailable</UiElement> | Hollow | The app couldn't load the status. | Reload the page. |

Times and counts change with each account, so you may see <UiElement>Synced 2 days ago</UiElement> or <UiElement>Importing · 1 of 4</UiElement>. When more than one status applies, the account shows the most pressing one, starting with anything that needs your action.

## How often accounts sync

Each linked account syncs once a day, at your [daily sync time](connecting-and-linking.md#choosing-when-accounts-sync) plus up to 30 minutes. The time starts at 6:00 PM and you can change it under <UiPath>Settings → Bank connections</UiPath>. After a sync, the next one waits for the first daily sync time at least 12 hours later. Choose <UiElement>Sync now</UiElement> for new transactions sooner. A sync takes in every account on the connection that is due within the next 12 hours, so the accounts of one connection sync together.

If a sync fails, the app retries 30, 60 and 90 minutes after the attempt before. When those retries fail too, the account shows <UiElement>Sync failure</UiElement> and waits for you to choose <UiElement>Sync now</UiElement>. An outage is the exception. The app rests 12 hours after the retries, then tries again, and carries on that way. A sync that runs longer than 5 minutes counts as a failed attempt.

Each connection can make a set number of requests to its provider in any 24 hours. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> share the requests. <UiElement>Requests, 24 hours</UiElement> in the connection's details shows how many are left, such as "18 of 24 left". When none are left, the next sync waits for a free request. The provider's page gives the daily total and whoever runs your server can change it. For SimpleFIN, see [Daily requests](providers/simplefin.md#daily-requests).

## Syncing now

To check for new transactions right away, choose <UiElement>Sync now</UiElement> in the account's <UiElement>Bank link</UiElement> section, or the refresh icon beside <UiElement>Bank sync</UiElement>. The button then reads "Sync underway" and the status shows a sync in progress.

<UiElement>Sync now</UiElement> is unavailable when it couldn't do anything useful, and the button says why:

| The button says | Why |
|-|-|
| "The import is still in progress" | The account's history is still coming in. |
| "A sync is already in progress" | Wait for the sync to finish. |
| A request to reconnect the provider in Settings first | The connection needs a new credential. |
| "Please choose the bank account again first" | Confirm which bank account the account follows. |
| "Paused until 50 or fewer items wait for review" | Review some of the waiting items. |
| That the connection has used its requests for the last 24 hours, and when more are available | The connection's daily requests are used up. |
| That the provider says the connection has reached its request limit, and when more are available | The provider asked the app to make fewer requests. |
| "This provider is no longer available on this server, so syncing is off for this connection. Disconnecting keeps its transactions and waiting items." | Your server no longer offers the provider. |
| "Please set up two-factor sign-in to use bank sync." | Your account has no authenticator app or passkey. See [Two-factor sign-in](connecting-and-linking.md#two-factor-sign-in). |
| "Bank sync isn't set up on this server yet." | The server isn't running bank sync. Ask whoever runs your server. |

If the app can't start a sync, it says "Sync could not start. Please try again." Some of these messages name the provider. For SimpleFIN, [Messages that name SimpleFIN](providers/simplefin.md#messages) and [Daily requests](providers/simplefin.md#daily-requests) quote them.

## Statuses that need you

### Needs bank sign-in {#needs-bank-sign-in}

Some banks ask you to sign in again every so often, or after you change your password. Until you do, the provider can't fetch that bank's accounts. Please sign in to your bank again on the provider's site. The account picks up on its next daily sync, and you can choose <UiElement>Sync now</UiElement> right after you sign in. For SimpleFIN, see [Signing in to a bank again](providers/simplefin.md#signing-in-to-a-bank-again).

Only the accounts at that bank are affected. Accounts at your other banks keep syncing, even on the same connection. Enable Banking has no separate sign-in. When your bank asks you to sign in again, the connection shows <UiElement>Needs reconnection</UiElement> instead.

### Needs reconnection {#needs-reconnection}

The provider has stopped accepting the connection, for example because its access was revoked on the provider's site. Every account on the connection stops syncing until the reconnection:

1. On the provider's site, create a new credential.
2. Open <UiPath>Settings → Bank connections</UiPath> and open the connection. Its details say that the provider rejected the connection. From an account, <UiElement>Open settings</UiElement> takes you there.
3. Choose <UiElement>Reconnect</UiElement>, paste the new credential and choose <UiElement>Reconnect</UiElement> again.

For Enable Banking, you fill in the details again and sign in at your bank instead of pasting a credential. The linked accounts resume from their stopping point. The app confirms with a message such as "Reconnected to Family banks. Syncing resumes for 3 accounts." and says if any account needs its bank account chosen again. For SimpleFIN, see [Reconnecting](providers/simplefin.md#reconnecting).

### Choose bank account {#choose-bank-account}

Now and then, the provider stops listing a linked bank account the way it did before, or lists the bank account in another currency, such as after a reconnection. The app stops syncing that account and asks you to confirm the account's matching bank account.

Open the account's <UiElement>Bank link</UiElement> section and choose <UiElement>Choose bank account</UiElement>. Check the names and balances, pick the matching bank account, choose where history starts, and choose <UiElement>Relink</UiElement>. The app imports from the start you choose. A transaction the provider now sends under a different identity waits for review again, so please look out for duplicates.

### Emails about your connections

When a connection or account starts needing you, the app sends one email to say so. The three emails ask you to reconnect the provider, to sign in to your bank again on the provider's site, or to choose a bank account again. The subjects of the first two name the provider or its site, as [Emails](providers/simplefin.md#emails) shows for SimpleFIN.

You get one email each time a problem starts, with no daily reminder.

## Connection statuses {#connection-statuses}

In <UiPath>Settings → Bank connections</UiPath>, each connection has a status of its own:

| Status | What it means |
|-|-|
| <UiElement>OK</UiElement> | The connection works. |
| <UiElement>Needs bank sign-in</UiElement> | At least one bank on the connection needs you to sign in again on the provider's site. Hover over the ⓘ to see which bank. |
| <UiElement>Needs reconnection</UiElement> | The provider rejected the connection. Reconnect with a new credential. |
| <UiElement>Provider unavailable</UiElement> | Your server doesn't offer the connection's provider. |

## Comparing with the bank's balance {#comparing-with-the-banks-balance}

Once an account has synced, its <UiElement>Bank link</UiElement> section compares the bank's balance with your ledger's:

- **The provider's name** labels the bank's balance. A line under the figures says "As of" and the time the app read the balance. The app shows no available balance.
- **Ledger** is your account's balance at the end of that same day.
- **Difference** is your ledger minus the bank's balance, or <UiElement>None</UiElement> for matching balances. A minus sign means your ledger is lower than the bank's balance, and a plus sign means your ledger is higher.

Items waiting for review and transactions the bank hasn't posted explain most differences. If the bank sends a balance the app can't read exactly in your account's currency, the bank's balance reads <UiElement>Unavailable</UiElement> and the app compares nothing.

### Credit card balances {#credit-card-balances}

Your ledger keeps what a credit card owes as a negative balance. Banks differ in the sign they send, and some send what you owe as a positive number. Then <UiElement>Difference</UiElement> shows a gap even when your ledger is right.

For a credit card, <UiElement>Owed shown as positive</UiElement> sits on the line with "As of", beside the bank's balance. It shows once the bank's balance is readable. Please turn it on if the bank's balance shown there has what you owe with the wrong sign. The app then reads the bank's balance with the opposite sign, and the bank's balance, <UiElement>Difference</UiElement> and the offer to match the balance all follow. The setting saves at once and belongs to this account's bank link. If it can't save, the app says "Couldn't save this setting. Please try again", and the switch keeps its saved position. If your account can only read its data, the switch is unavailable.

:::example[A card whose balance has the wrong sign]
Your Visa owes $420.00, so your ledger reads −$420.00. The bank sends $420.00, so <UiElement>Difference</UiElement> shows −$840.00. Turn on <UiElement>Owed shown as positive</UiElement>. The bank's balance then reads −$420.00 and <UiElement>Difference</UiElement> reads <UiElement>None</UiElement>.
:::

## Matching the bank's balance {#matching-the-banks-balance}

An import brings in transactions from its start day onward, but not what the account held before then. So your ledger usually differs from the bank's balance by the amount in the account the day before the import's start. Whenever the two balances differ, the section offers to match the bank's balance, with a title that names the provider, such as "Match SimpleFIN's balance". The offer records one balance adjustment that closes the gap. For a credit card, please check first that the [credit card setting](#credit-card-balances) suits your bank, since the offer follows the sign the app reads. If your account can only read its data, the section shows no offer.

The adjustment is dated the day before the import started, so the adjustment never lands on a day the bank supplies. Its amount is the bank's balance minus your ledger's, leaving out what adding your waiting items would change, since the bank's balance already holds those items. The offer waits while an import runs, and the offer returns with each new difference.

:::example[Matching a chequing account]
You linked your chequing account with history from Jul 1, 2026, and you reviewed everything the import brought in. The bank's balance reads $2,480.15 and your ledger's reads $1,630.40, so <UiElement>Difference</UiElement> shows −$849.75.

The offer says "Adds a balance adjustment on Jun 30, 2026." with an <UiElement>Adjustment</UiElement> of +$849.75. Choose <UiElement>Record adjustment</UiElement>. The app adds a balance adjustment of $849.75 on Jun 30 with a note that the balance was matched to the bank's, and <UiElement>Difference</UiElement> reads <UiElement>None</UiElement>.
:::

While items wait for review, the offer adds "If you entered any waiting items by hand, please review those items first." Dismissing a duplicate changes the amount. If the amount moved after you opened the section, the app says "The difference has changed. Please check the new amount and try again."

## History reminders {#history-reminders}

After an import, or after a catch-up over more than a week, the app checks whether the provider sent as much history as you asked for. If not, a reminder appears in the account's <UiElement>Bank link</UiElement> section:

| Reminder | What it means |
|-|-|
| <UiElement>Less history than your chosen start</UiElement> | The provider's earliest transaction is more than a week after the day you chose. The bank probably keeps no more history. |
| <UiElement>No history returned yet</UiElement> | The provider hasn't sent any posted transactions from your chosen start. If you used the account since then, check for missing transactions. |
| <UiElement>You may be missing some transactions</UiElement> | The provider sent its maximum number of transactions for one day, so that day may have more. Check that day's transactions. |

Each reminder names the provider and the relevant dates. For SimpleFIN, [How far back history reaches](providers/simplefin.md#how-far-back-history-reaches) quotes all three.

The week of grace covers a quiet account with no activity in its first days. <UiElement>No history returned yet</UiElement> goes away on its own once a later sync brings posted transactions from your chosen start. Every reminder stays until you choose its ✕ button, labelled <UiElement>Dismiss</UiElement>.

:::example[A bank that keeps six months]
You link your savings account on October 9, 2026, with history from Oct 1, 2025. The bank keeps about six months, so the provider's earliest transaction is from Apr 12, 2026. When the import finishes, the account shows <UiElement>Less history than your chosen start</UiElement>. The reminder names the provider, says it returned transactions from Apr 12, 2026 rather than Oct 1, 2025, and adds that the bank probably keeps no more history.

The transactions from October to April stay missing. Because those days fall after the import's start, the app also refuses transactions you try to enter by hand on those days as long as the account has a link.
:::
