---
title: Connecting and linking accounts
sidebar_position: 1
description: Connect a provider, link each account to one of your bank accounts, choose where its history starts, and set when accounts sync.
---

Bank sync takes two steps to set up. First you connect your provider in Settings, and that gives the app access to the bank accounts you hold there. Then you link each of your accounts to the bank account it follows. A connection on its own brings in nothing, so you decide which accounts sync.

<GuideSteps
  steps={[
    {title: 'Add two-factor sign-in', note: 'An authenticator app or a passkey, under Settings → Security.'},
    {title: 'Connect your provider', note: 'Paste its credential under Settings → Bank connections.'},
    {title: 'Link an account', note: 'Pick its bank account and where its history starts.'},
  ]}
/>

## Two-factor sign-in {#two-factor-sign-in}

A connection can read your bank accounts, so bank sync needs more than a password to protect it. Before you connect a provider, please add an authenticator app or a passkey under <UiPath>Settings → Security</UiPath>. An account that signs in only through single sign-on needs neither.

If your account later loses its authenticator app and passkeys, bank sync pauses and keeps everything it brought in. It resumes once you add one again.

## Connecting a provider {#adding-the-connection}

1. Please get your provider's credential. [Providers](providers.md) says what each provider's credential is and where to create it.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick your provider.
3. Paste the credential and choose <UiElement>Connect</UiElement>. If you like, give the connection a nickname first, such as "Family banks".

The app then lists the bank accounts your provider shares. With most providers, one connection covers every bank you add there, now or later. Pluggy and Enable Banking need a connection for each bank.

## Linking an account {#linking-an-account}

Personal <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> and <UiElement>Credit card</UiElement> accounts can follow a bank account.

<GuideClip
  name="link-account"
  label="Linking a savings account: opening its bank sync status, choosing Link bank account, picking the bank account, choosing where history starts and choosing Link and import"
  caption="Linking an account, from its bank sync status to Link and import."
/>

1. Please open the account, choose the status beside <UiElement>Bank sync</UiElement>, then choose <UiElement>Link bank account</UiElement>.
2. Pick the bank account. One that can't be linked, such as a bank account in another currency, says why when you hover over or tap it.
3. Choose where its history starts.
4. Choose <UiElement>Link and import</UiElement>.

The import starts about 2 minutes later, so you can link your other accounts and import them together. Everything it brings in waits for your [review](reviewing-transactions.md). You can also link an account right after you create it, or from its bank account under the connection in Settings.

### Choosing where history starts {#choosing-where-history-starts}

The bank supplies every transaction from the day you choose through today. How far back you can go depends on the [provider](providers.md).

For an account you already kept by hand, <UiElement>After the latest transaction</UiElement> starts the day after your newest transaction, so nothing arrives twice. An earlier start brings in transactions you may have entered already, and you dismiss those duplicates in review.

:::example[Picking up where you left off]
You have kept your Visa by hand, and its latest transaction is on May 15, 2026. When you link it, <UiElement>After the latest transaction</UiElement> starts on May 16, and the import brings in everything from then on.
:::

## Choosing when accounts sync {#choosing-when-accounts-sync}

<UiElement>Daily sync time</UiElement>, at the top of <UiPath>Settings → Bank connections</UiPath>, sets when your linked accounts sync each day, in your profile's timezone. It starts at 6:00 PM. Each sync begins within 30 minutes after the time you choose, and a change never starts a sync on its own.

## Managing your connections

<UiPath>Settings → Bank connections</UiPath> lists each connection. Open one to see its status, how many requests it has left today and its bank accounts, each beside the account it feeds.

<GuideShot
  name="bank-connections"
  width={2200}
  height={1322}
  alt="A bank connection's details, with its status and requests on the left and its bank accounts on the right"
  caption="A connection's details. Each bank account on the right points to the account it feeds."
/>

Use <UiElement>Rename</UiElement> to change a connection's nickname at any time. To stop using a connection, see [Disconnecting a connection](linked-accounts.md#disconnecting-a-connection).
