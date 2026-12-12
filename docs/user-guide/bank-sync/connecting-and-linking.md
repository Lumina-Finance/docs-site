---
title: Connecting and linking accounts
sidebar_position: 1
description: Connect a provider, link each account to its bank account, choose how far back to import, and set when accounts sync.
---

Bank sync takes two steps to set up. First you connect your provider in Settings so the app can see the bank accounts you have there, and then you link each of your accounts to its bank account. Only the accounts you link will sync, since a connection on its own doesn't bring anything in.

<GuideSteps
  steps={[
    {title: 'Add two-factor sign-in', note: 'An authenticator app or a passkey, under Settings → Security.'},
    {title: 'Connect your provider', note: 'Paste its credential under Settings → Bank connections.'},
    {title: 'Link an account', note: 'Pick its bank account and how far back to import.'},
  ]}
/>

## Two-factor sign-in {#two-factor-sign-in}

Because a bank connection can read your bank accounts, it needs more than a password to protect it. So before you connect a provider, please add an authenticator app or a passkey under <UiPath>Settings → Security</UiPath>. If you only sign in with single sign-on, you don't need either.

If you later remove your last authenticator app or passkey, bank sync pauses until you add one back. Nothing it already brought in is lost, though.

## Connecting a provider {#adding-the-connection}

1. Please get a credential from your provider. [Providers](providers.md) shows what to get from each one.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick your provider.
3. Paste the credential and choose <UiElement>Connect</UiElement>. You can give the connection a nickname first, such as "Family banks".

Once you're connected, the app lists the bank accounts your provider shares. With most providers, that one connection covers every bank you add there, even ones you add later, but [Pluggy](providers.md#pluggy) and [Enable Banking](providers.md#enable-banking) need a separate connection for each bank.

## Linking an account {#linking-an-account}

You can link personal <UiElement>Checking</UiElement>, <UiElement>Savings</UiElement> and <UiElement>Credit card</UiElement> accounts.

<GuideClip
  name="link-account"
  dark
  label="Linking a savings account: opening its bank sync status, choosing Link bank account, picking the bank account, choosing where history starts and choosing Link and import"
  caption="Linking an account, from its bank sync status to Link and import."
/>

1. Please open the account, choose the status next to <UiElement>Bank sync</UiElement>, then choose <UiElement>Link bank account</UiElement>.
2. Pick the bank account and choose <UiElement>Continue</UiElement>. If one can't be linked, such as an account in another currency, hover over it or tap it to see why.
3. Choose how far back to import.
4. Choose <UiElement>Link and import</UiElement>.

The import starts about 2 minutes later, so you have time to link your other accounts and import them all together. Everything it brings in then waits for your [review](reviewing-transactions.md) before it's added. Besides the account's page, you can also link an account right after you create it, or from the connection in Settings.

### Choosing how far back to import {#choosing-where-history-starts}

The import brings in every transaction from the day you choose up to today, and how far back you can go depends on your [provider](providers.md).

If you've been entering an account's transactions yourself, choose <UiElement>After the latest transaction</UiElement>. That way the import starts the day after your newest transaction and you don't get duplicates. If you pick an earlier day instead, you'll need to [dismiss the duplicates](reviewing-transactions.md#dismissing-a-transaction) in review.

:::example[Picking up where you left off]
You've been entering your Visa transactions yourself, and the latest is from May 15, 2026. When you link the card, <UiElement>After the latest transaction</UiElement> starts the import on May 16.
:::

## Choosing when accounts sync {#choosing-when-accounts-sync}

Your linked accounts sync once a day, starting within 30 minutes of the <UiElement>Daily sync time</UiElement>. The time is 6:00 PM by default, and you can change it at the top of <UiPath>Settings → Bank connections</UiPath>, in your profile's timezone. A new time doesn't start a sync by itself, though.

## Managing your connections

You'll find all your connections under <UiPath>Settings → Bank connections</UiPath>, and opening one shows its status, how many requests it has left today, and which of your accounts each bank account is linked to.

<GuideShot
  name="bank-connections"
  width={2200}
  height={1322}
  alt="A bank connection's details, with its status and requests on the left and its bank accounts on the right"
  caption="A connection's details. Each bank account on the right shows the account it's linked to."
/>

To change a connection's nickname, choose <UiElement>Rename</UiElement>. To stop using a connection, see [Disconnecting a connection](linked-accounts.md#disconnecting-a-connection).
