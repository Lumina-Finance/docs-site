---
title: Connecting and linking accounts
description: Connect SimpleFIN with a setup token, link each account to one of your bank accounts, and choose where its history starts.
---

Bank sync takes two steps to set up. First you connect SimpleFIN in Settings, and that gives the app access to every bank account in your SimpleFIN Bridge account. Then you link each of your accounts to the bank account it follows and choose how far back its history starts. A connection on its own brings in nothing, so you decide which accounts sync.

## Connecting SimpleFIN

### Getting a setup token

A setup token is a long string of characters that SimpleFIN Bridge creates for you to paste into the app. SimpleFIN Bridge's own help explains how to add your banks and create one.

Each token works once and expires if you don't use it, so create it when you are ready to paste it. Banks you add to SimpleFIN Bridge later appear on the same connection, with no new token.

### Adding the connection

1. Open <UiPath>Settings → Bank connections</UiPath> and choose <UiElement>Add a connection</UiElement>.
2. Leave <UiElement>Provider</UiElement> on <UiElement>SimpleFIN</UiElement>.
3. If you like, enter a <UiElement>Nickname</UiElement> of up to 64 characters, such as "Family banks". The app shows it instead of "SimpleFIN" wherever the connection appears.
4. Paste the token into <UiElement>Setup token</UiElement> and choose <UiElement>Connect</UiElement>.

The app exchanges the token for access to your bank accounts and lists them. You then see a message such as "Connected to SimpleFIN with 4 bank accounts. Please link each bank account from the matching account's page." If listing takes longer, the message says the bank accounts will appear shortly.

One connection reaches every bank account in your SimpleFIN Bridge account. If you keep banks in more than one SimpleFIN Bridge account, add a connection for each.

### When the connection isn't added

The app tells you what went wrong in the dialogue:

| The app says | What to do |
|-|-|
| "That doesn't look like a SimpleFIN setup token. Please copy the whole token from SimpleFIN Bridge and try again" | Part of the token is probably missing. Copy all of it, with nothing before or after. |
| "That setup token is too long. Please copy only the token from SimpleFIN Bridge and try again" | You pasted more than the token. Copy only the token. |
| "This setup token has already been used. Please create a new one in SimpleFIN Bridge" | Each token works once. Create a new one and paste that. |
| "SimpleFIN Bridge couldn't be reached. Please try again in a few minutes" | Try again later. If the app then says you already used the token, create a new one. |
| "SimpleFIN Bridge reports a payment problem" | Check the payment details in your SimpleFIN Bridge account. |
| "This setup token points to simplefin.example.com. This Lumina Finance server isn't set up to contact simplefin.example.com" | The token is for a SimpleFIN server your Lumina Finance server doesn't allow. Ask whoever runs your server. |

If the app loses the reply while adding a connection, it says "Oops, something went wrong. The connection may have been added, so please check before you create a new setup token." Look for the connection in the list first. A token that worked once can't work again.

## Linking an account

A link tells the app which bank account an account follows. Only your own personal accounts can link, each account follows one bank account, and an archived account can't link. You can start from any of three places:

- **When you create an account.** After you save a new account, the app asks how to <UiElement>Keep it up to date</UiElement>. Choose <UiElement>Link a bank account</UiElement>, then <UiElement>Continue</UiElement>.
- **From the account's page.** Choose the status beside <UiElement>Bank sync</UiElement> to open the account's <UiElement>Bank link</UiElement> section. Then choose <UiElement>Link bank account</UiElement>.
- **From Settings.** Open the connection under <UiPath>Settings → Bank connections</UiPath>, find the bank account under its institution, and pick an account from its <UiElement>Link an account</UiElement> dropdown. This skips to choosing where history starts.

If you haven't connected SimpleFIN yet, the first step says so and offers <UiElement>Open settings</UiElement>.

### Choosing the bank account

The first step lists the bank accounts on your connection, with each one's institution and balance. If you have more than one connection, a <UiElement>Connection</UiElement> dropdown at the top switches between them.

Some bank accounts can't be chosen, and the app says why when you hover over or tap one:

- It is in another currency, as in "In USD, but Everyday is in CAD". An account follows a bank account in its own currency.
- It uses a currency of its own, so the app says "Uses a currency of its own, so no link is possible".
- Another of your accounts already follows it, as in "Already linked to Savings".

A bank account at an institution that differs from the one on your account shows "Not the institution on Everyday. Cards issued through another bank often show this." You can still choose it.

If a bank account you expect is missing, add it in SimpleFIN Bridge, then open the link flow again. The app refreshes its list when the last refresh is more than an hour old. A bank account in a different SimpleFIN Bridge account needs its own connection in Settings.

### Choosing where history starts

Next, choose the first day the import brings in. Every transaction from that day through today arrives from the bank, and each one waits for your review before it touches a balance.

The app offers a few starting points that begin on the first of a month, along with <UiElement>Custom dates</UiElement>. Nothing is preselected.

:::example[Linking a new account]
On October 9, 2026, you create a chequing account and link it right away. The app offers:

- <UiElement>3 months</UiElement> from Jul 1, 2026
- <UiElement>6 months</UiElement> from Apr 1, 2026
- <UiElement>12 months</UiElement> from Oct 1, 2025
- <UiElement>Custom dates</UiElement> with <UiElement>From</UiElement> and <UiElement>To</UiElement> fields

Choose <UiElement>3 months</UiElement> for a quick start, or <UiElement>12 months</UiElement> for a full year in your reports.
:::

An import can reach back 12 months, unless whoever runs your server sets another number. The step also says "SimpleFIN reaches back up to 12 months, but some banks keep less." If a bank sends less than you ask for, the account shows a reminder once the import is done, as [Sync status and balances](sync-status-and-balances.md#history-reminders) explains.

#### Accounts that already have transactions

For an account with transactions, the app adds <UiElement>After the latest transaction</UiElement>. It starts the day after your newest transaction dated today or earlier. The days you recorded by hand stay as they are, and the bank doesn't compare its transactions with them. If you start before that day, the bank sends transactions you may already have entered, and you dismiss the duplicates in review.

:::example[Picking up where you left off]
You have kept your Visa by hand, and its latest transaction is on May 15, 2026. When you link it on October 9, 2026, the app offers <UiElement>After the latest transaction</UiElement> from May 16, 2026, with the note "From the day after Visa's latest transaction".

Choose it, and the import brings in everything from May 16 on. If you choose <UiElement>3 months</UiElement> instead, the step says "The app won't import May 16, 2026 to Jun 30, 2026. Please add any transactions from those days by hand."
:::

#### Importing only part of the history

With <UiElement>Custom dates</UiElement>, set <UiElement>To</UiElement> before today to import a closed stretch of days. The step then says "The app won't import the days between Aug 31, 2026 and today. Syncing carries on from today." The app syncs from today first and imports your chosen days afterwards. You can also import a date range later from the account's <UiElement>Bank link</UiElement> section, with <UiElement>Import a date range</UiElement>.

### While the history imports

Choose <UiElement>Link and import</UiElement>, and the app says "Link ready. Syncing starts soon." The import begins about 2 minutes later, so you can link your other accounts and import them together. Until then the status reads <UiElement>Starts soon</UiElement>, and <UiElement>Sync now</UiElement> starts it at once.

The app brings in history in parts of up to 90 days, so a long import shows its progress, such as "Importing from Jul 1, 2026" with "24 found" and "2 of 5". Everything it finds waits for your review, and the import runs to its end however many transactions it finds. When the connection has used its requests for the day, the next part waits for a free one, and the account says when. After the import, the account syncs about once a day.

[Reviewing bank transactions](reviewing-transactions.md) shows what to do with everything that arrives.

## Managing your connections

<UiPath>Settings → Bank connections</UiPath> lists each connection with its bank accounts ("2 of 4 linked"), the requests it has left ("18 of 20 left"), when you added it, and its status. Open one to see its details:

- **Status** reads <UiElement>OK</UiElement> when everything works. [Sync status and balances](sync-status-and-balances.md#connection-statuses) covers the others.
- **Server** is the SimpleFIN server the connection uses.
- **Requests, 24 hours** shows how many of the connection's daily requests are left. Syncs for every account on the connection share them.

Below the details, the connection lists its bank accounts by institution, each with the account it feeds or a <UiElement>Link an account</UiElement> dropdown. Institutions that need you come first, under <UiElement>Needs attention</UiElement>. A bank account in a currency of its own shows "Link unavailable", and one that no account of yours can take shows "No account can take it".

Use <UiElement>Rename</UiElement> to change a connection's nickname at any time. To stop using a connection, see [Disconnecting SimpleFIN](linked-accounts.md#disconnecting-simplefin).
