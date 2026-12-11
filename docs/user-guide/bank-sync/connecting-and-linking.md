---
title: Connecting and linking accounts
sidebar_position: 1
description: Connect a provider with its credential, link each account to one of your bank accounts, and choose where its history starts.
---

Bank sync takes two steps to set up. First you connect your provider in Settings, and that gives the app access to every bank account you hold with the provider. Then you link each of your accounts to the bank account it follows and choose the start of its history. A connection on its own brings in nothing, so you decide which accounts sync.

<GuideSteps
  caption="The first import brings in the history you chose, and everything it finds waits for your review."
  steps={[
    {title: 'Add two-factor sign-in', note: 'Bank sync needs an authenticator app or a passkey on your account.'},
    {title: 'Connect your provider', note: 'Give its credential in Settings, under Bank connections.'},
    {title: 'Link an account', note: 'Choose the bank account it follows and where its history starts.'},
    {title: 'Choose a daily sync time', note: 'Set the time your accounts sync each day. It starts at 6:00 PM.'},
  ]}
/>

## Two-factor sign-in {#two-factor-sign-in}

A connection can read your bank accounts, so bank sync needs more than a password to protect it. Before you connect a provider, add an authenticator app or a passkey under <UiPath>Settings → Security</UiPath>. An account that signs in only through single sign-on, with no password, needs neither. Recovery codes don't count, since they're only a backup for a lost authenticator or passkey.

Until your account has one, <UiPath>Settings → Bank connections</UiPath> says "Bank sync needs two-factor sign-in. Please add an authenticator app or a passkey first.", and its <UiElement>Set up two-factor sign-in</UiElement> link takes you to Security.

Without one, every action that reaches your bank is unavailable, and each says "Please set up two-factor sign-in to use bank sync." These are:

- <UiElement>Add a connection</UiElement>, and <UiElement>Reconnect</UiElement> for a connection that needs a new credential.
- Linking an account, from its page, from the new account prompt and from the <UiElement>Link an account</UiElement> dropdown under a connection.
- <UiElement>Sync now</UiElement> and <UiElement>Import a date range</UiElement>.

Scheduled syncs and imports don't run either. You can still rename or disconnect a connection, and you can still review items already waiting.

If your account already has connections and loses its authenticator app and passkeys while it still has a password, bank sync is paused rather than stopped for good. This happens when:

- You sign in with a recovery code. That removes your authenticator app and passkeys until you add them again.
- You set a password on an account that signed in only through single sign-on, in <UiPath>Settings → Security</UiPath> or through a password reset link.
- Whoever runs your server stops offering your single sign-on provider, or moves it to a new address.

Your accounts keep everything they brought in, and no sync runs until you add an authenticator app or a passkey. Each linked account's status shows <UiElement>Needs two-factor sign-in</UiElement>. Bank connections then says "Bank sync is paused until you set up two-factor sign-in. Please add an authenticator app or a passkey to sync your accounts again." Syncing resumes after you add one. You can still rename or disconnect a connection while bank sync is paused, but reconnecting waits for two-factor sign-in.

While you have a connection, Security won't let you remove your last authenticator app or passkey, or unlink single sign-on when your account has neither. Add another first, or disconnect your connections.

## Connecting a provider

### Getting a credential

Each provider gives you a credential to paste into the app, and the credential's name differs by provider. SimpleFIN asks for a setup token, Lunch Flow for an API key, Akahu for two tokens, and Pluggy for a client ID, a client secret and item IDs. Enable Banking asks for an application ID and a private key, and then has you sign in at your bank. The provider's page under [Providers](index.md#providers) names the credential and points to the provider's own help for creating one. For SimpleFIN, see [Getting a setup token](providers/simplefin.md#getting-a-setup-token).

Banks you add on the provider's site later appear on the same connection, with no new credential. Pluggy and Enable Banking are the exceptions, since each connection names its banks.

### Adding the connection {#adding-the-connection}

1. Open <UiPath>Settings → Bank connections</UiPath> and choose <UiElement>Add a connection</UiElement>.
2. Choose your provider in the <UiElement>Provider</UiElement> dropdown. The dialogue then lists the provider's own steps for getting a credential.
3. If you like, enter a <UiElement>Nickname</UiElement> of up to 64 characters, such as "Family banks". The app shows the nickname instead of the provider's name in every place that lists the connection.
4. Paste the credential into its field and choose <UiElement>Connect</UiElement>. The provider's page lists the fields it asks for. For Enable Banking the button reads <UiElement>Go to your bank</UiElement>, and your bank sends you back to the app when you finish.

The app exchanges the credential for access to your bank accounts and lists them. You then see a message such as "Connected to Family banks with 4 bank accounts. Please link each bank account from the matching account's page." The message names the connection by its nickname, or by the provider's name when you gave none. If listing takes longer, the message says the bank accounts will appear shortly.

One connection reaches every bank account you hold with the provider. If you keep banks in more than one account with the provider, add a connection for each.

### When the connection isn't added

The app tells you what went wrong in the dialogue. Each provider words its own messages, so the provider's page lists them. For SimpleFIN, see [When the connection isn't added](providers/simplefin.md#when-the-connection-isnt-added).

If the app loses the reply while adding a connection, it says "Oops, something went wrong. The connection may have been added, so please check before you create a new" followed by the credential's name, such as "setup token". Look for the connection in the list first, since some credentials work only once.

## Linking an account

A link pairs a Lumina Finance account with one bank account. Only your personal <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> and <UiElement>Credit card</UiElement> accounts can be linked, and archived accounts can't be linked.

For an account of any other type, the <UiElement>Bank link</UiElement> section says "Transactions on this type of account can't be brought in from a bank yet." and <UiElement>Link bank account</UiElement> is unavailable, with the reason "Accounts of this type can't be linked to a bank yet." When you create such an account, <UiElement>Link a bank account</UiElement> is unavailable for the same reason. The limit applies when you link, and an account that is already linked keeps its link.

You can start from any of three places:

- **When you create an account.** After you save a new account, the app asks how to <UiElement>Keep it up to date</UiElement>. Choose <UiElement>Link a bank account</UiElement>, then <UiElement>Continue</UiElement>.
- **From the account's page.** Choose the status beside <UiElement>Bank sync</UiElement> to open the account's <UiElement>Bank link</UiElement> section. Then choose <UiElement>Link bank account</UiElement>.
- **From Settings.** Open the connection under <UiPath>Settings → Bank connections</UiPath>, find the bank account under its institution, and pick an account from its <UiElement>Link an account</UiElement> dropdown. This skips ahead to the choice of a history start.

Until you add a connection, the first step says so and offers <UiElement>Open settings</UiElement>.

### Choosing the bank account

The first step lists the bank accounts on your connection under their institution, with each one's name and balance. The institutions come in alphabetical order, and each institution's heading counts its bank accounts. If you have more than one connection, a <UiElement>Connection</UiElement> dropdown at the top switches between them.

Some bank accounts can't be chosen, and the app says why when you hover over or tap one:

- The bank account is in another currency, as in "In USD, but Everyday is in CAD". An account follows a bank account in its own currency.
- The bank account uses a currency of its own, so the app says "Uses a currency of its own, so no link is possible".
- Another of your accounts already follows the bank account, as in "Already linked to Savings".

If a bank account you expect is missing, add it on the provider's site, then open the link flow again. The app refreshes its list when the last refresh is more than an hour old. A bank account held in a separate account with the provider needs its own connection in Settings.

### Choosing where history starts

Next, choose the first day the import brings in. Every transaction from that day through today arrives from the bank, and each one waits for your review before it touches a balance.

The app offers a few starting points that begin on the first of a month, along with <UiElement>Custom dates</UiElement>. The step preselects no starting point.

:::example[Linking a new account]
On October 9, 2026, you create a chequing account and link it right away. With a provider that reaches back 12 months, you see these starting points:

- <UiElement>3 months</UiElement> from Jul 1, 2026
- <UiElement>6 months</UiElement> from Apr 1, 2026
- <UiElement>12 months</UiElement> from Oct 1, 2025
- <UiElement>Custom dates</UiElement> with <UiElement>From</UiElement> and <UiElement>To</UiElement> fields

Choose <UiElement>3 months</UiElement> for a quick start, or <UiElement>12 months</UiElement> for a full year in your reports.
:::

How far back an import can reach depends on the provider and on any limit set by whoever runs your server. The earliest start is the first day of the month that many months back, so on October 9, 2026 a limit of 12 months gives Oct 1, 2025. The latest day is today. The step refuses any other day: the calendar greys out the day and says "The earliest start is Oct 1, 2025" or "The latest start is Oct 9, 2026", and for <UiElement>To</UiElement> it says "The latest end is Oct 9, 2026". An empty field says "Enter a start date" or "Enter an end date", and a <UiElement>From</UiElement> after <UiElement>To</UiElement> says "Must be on or before the end date".

When the provider doesn't say how much history each bank keeps, the step adds a note that some banks keep less, such as "Lunch Flow reaches back up to 3 months, but some banks keep less." For SimpleFIN, see [How far back history reaches](providers/simplefin.md#how-far-back-history-reaches). If a bank sends less than you ask for, the account shows a reminder at the end of the import, as covered in [Sync status and balances](sync-status-and-balances.md#history-reminders).

#### Accounts that already have transactions

For an account with transactions, the app adds <UiElement>After the latest transaction</UiElement>. That option starts the day after your newest transaction dated today or earlier. The days you recorded by hand stay untouched, and the bank doesn't compare its transactions with them. If you start before that day, the bank sends transactions you may already have entered, and you dismiss the duplicates in review.

:::example[Picking up where you left off]
You have kept your Visa by hand, and its latest transaction is on May 15, 2026. When you link the Visa on October 9, 2026, the app offers <UiElement>After the latest transaction</UiElement> from May 16, 2026, with the note "From the day after Visa's latest transaction".

Choose that option, and the import brings in everything from May 16 on. If you choose <UiElement>3 months</UiElement> instead, the step says "The app won't import May 16, 2026 to Jun 30, 2026. Please add any transactions from those days by hand."
:::

#### Importing only part of the history

With <UiElement>Custom dates</UiElement>, set <UiElement>To</UiElement> before today to import a closed stretch of days. The step then says "The app won't import the days between Aug 31, 2026 and today. Syncing carries on from today." The app syncs from today first and imports your chosen days afterwards. You can also import a date range later from the account's <UiElement>Bank link</UiElement> section, with <UiElement>Import a date range</UiElement>.

### While the history imports

Choose <UiElement>Link and import</UiElement>, and the app says "Link ready. Syncing starts soon." The import begins about 2 minutes later, so you can link your other accounts and import them together. Until then the status reads <UiElement>Starts soon</UiElement>, and <UiElement>Sync now</UiElement> starts the import at once.

Long histories arrive in parts, with each provider setting the largest window per part, and show their progress (such as "Importing from Jul 1, 2026" with "24 found" and "2 of 5"). Everything found waits for your review, and the import runs to completion regardless of how many items arrive. If a connection hits its daily request limit, the next part waits until requests free up and the account shows when it will resume. Once the initial import finishes, the account syncs once a day at your [daily sync time](#choosing-when-accounts-sync).

[Reviewing bank transactions](reviewing-transactions.md) covers the next step for each arriving transaction.

## Choosing when accounts sync {#choosing-when-accounts-sync}

<UiElement>Daily sync time</UiElement>, at the top of <UiPath>Settings → Bank connections</UiPath>, sets when your linked accounts sync each day. It applies to every connection and account you have, and it reads the time in your profile's timezone. The setting has three dropdowns for the hour, the minutes (00 or 30) and AM or PM. It starts at 6:00 PM.

Each change saves as you make it, and the app says "Daily sync time saved." If a change can't be saved, a message under the setting gives the reason and the dropdowns go back to the saved time. If your account can only read its data, the dropdowns are unavailable.

Each sync starts a little after the time you choose, up to 30 minutes later, so syncs don't all start on the hour. After a sync, the next one waits for the first chosen time that is at least 12 hours later. If you choose <UiElement>Sync now</UiElement> less than 12 hours before your daily sync time, the next automatic sync waits for the following day.

Changing the time, or your profile's timezone, moves each account's next daily sync to the next chosen time that is at least 12 hours after its last attempt. A time that has already passed today waits for tomorrow, so a change never starts a sync on its own. An account waiting to retry after a failure keeps its retry, and an account that hasn't synced yet isn't moved.

## Managing your connections

<UiPath>Settings → Bank connections</UiPath> lists each connection with its bank accounts ("2 of 4 linked"), the requests it has left ("18 of 24 left"), when you added it, and its status. Open a connection to see its details:

<GuideShot
  name="bank-connections"
  width={2200}
  height={1322}
  alt="A bank connection's details, with its status and requests on the left and its bank accounts on the right"
  caption="A connection's details. Each bank account on the right points to the account it feeds."
/>

- **Status** reads <UiElement>OK</UiElement> while everything is in order. [Sync status and balances](sync-status-and-balances.md#connection-statuses) covers the others.
- **Provider** names the provider, for a connection that has a nickname.
- **Server** is the provider server in use for the connection.
- **Added** is the day you added the connection.
- **Institutions linked** counts the institutions that have a linked bank account, across all your connections with the provider.
- **Requests, 24 hours** shows the share of the connection's daily requests still available. Syncs for every account on the connection share these requests, and the provider's page gives the daily total. For SimpleFIN, see [Daily requests](providers/simplefin.md#daily-requests).

Below the details, the connection lists its bank accounts by institution, each with the account it feeds or a <UiElement>Link an account</UiElement> dropdown. Institutions that need you come first, under <UiElement>Needs attention</UiElement>. A bank account in a currency of its own shows "Link unavailable", and a bank account that none of your accounts can take shows "No account can take it".

Use <UiElement>Rename</UiElement> to change a connection's nickname at any time. To stop using a connection, see [Disconnecting a connection](linked-accounts.md#disconnecting-a-connection).
