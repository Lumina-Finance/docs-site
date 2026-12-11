---
title: Bank sync
description: Set up bank sync on your instance, turn providers on or off, and set the worker's limits, with a section for each provider.
---

Bank sync lets everyone on your instance bring in transactions from their banks through a provider, instead of importing files. The app runs bank sync in the background inside its own container, so you don't need to add another service. This page covers what to check on an existing install, how to close or turn off a provider, and the settings that shape the workload of bank sync. Each provider has its own section at the end, with the settings that belong to it. The app marks every provider as <UiElement>Beta</UiElement> in its list of providers.

## How bank sync runs {#how-it-runs}

When the app's container starts, the container also starts a background worker, as long as a bank provider is on. A standard install has every provider on by default, so it needs no setup. The worker uses the same `.env` file and the same `/data` volume as the app. If you would rather run the worker in a container of its own, see [`RUN_BANK_SYNC_WORKER`](environment-variables.md#run_bank_sync_worker).

Before the worker takes any work, it waits until the app has migrated the database. It then checks that each provider's settings are usable and that your encryption key and bank transaction hash key are the ones your database was made with. If a check fails, the worker stops with an error in the log.

Each account syncs once a day, at the daily sync time its owner chooses in <UiPath>Settings → Bank connections</UiPath>. The time starts at 6:00 PM in the owner's profile timezone. Every 5 minutes, the worker checks for accounts that are due for a sync and includes every account on the same connection due within the next 12 hours, so all accounts on a connection sync together. It also handles each account's first import, manual syncs from <UiElement>Sync now</UiElement>, retries after failed attempts, and emails letting people know when a connection needs attention. Any sync that runs longer than 5 minutes is stopped and counted as a failed attempt.

If the worker hasn't checked in for 15 minutes, the app disables adding connections, linking accounts and <UiElement>Sync now</UiElement>, showing "Bank sync isn't set up on this server yet." in their place. Reviewing transactions that are already waiting stays available.

## Updating an existing install {#existing-installs}

Your `.env` file needs no changes because every bank sync setting has a default. You only need to add one line to the `app` service in your compose file. When the container stops, the worker finishes any sync in progress first, and that can take a few minutes. Add `stop_grace_period` so Docker waits for it to finish:

```yaml
services:
  app:
    stop_grace_period: 6m
```

Then recreate the app to apply the change:

```bash
docker compose up -d
```

Bank sync needs two-factor sign-in on each account that uses it, meaning an authenticator app or a passkey. An account that signs in only through single sign-on needs neither. After the update, people who already had connections with only a password see bank sync paused until they add an authenticator app or a passkey, and nothing is lost meanwhile. See [Two-factor sign-in](../user-guide/bank-sync/connecting-and-linking.md#two-factor-sign-in).

## Closing or turning off a provider {#closing-or-turning-off-a-provider}

Every provider has two settings. Closing a provider stops new connections and keeps the existing ones. Turning a provider off stops the provider completely.

When you close a provider, <UiElement>Add a connection</UiElement> becomes unavailable for that provider. If no provider is open, Settings says "No bank provider is open to new connections right now. Existing connections carry on as before." People who are already connected can still link more accounts, reconnect or disconnect.

When you turn a provider off, the app stops offering it and no account on it syncs until you turn it back on. When no provider is on, the worker stays off. Any transactions already imported stay in people's accounts, and linked accounts keep their links with <UiElement>Provider unavailable</UiElement> as their status.

Each provider's section names its two settings. Apply either change by recreating the app:

```bash
docker compose up -d --force-recreate app
```

## Worker concurrency {#worker-concurrency}

[`BANK_SYNC_WORKER_CONCURRENCY`](environment-variables.md#bank_sync_worker_concurrency) sets how many connections the worker syncs at the same time. The default is 2.

The app checks this setting, and each provider's settings, when it starts and won't start with an unusable value. Recreate the app after changing any of them, as shown in [Closing or turning off a provider](#closing-or-turning-off-a-provider).

## Emails and keys {#emails-and-keys}

The worker sends its emails through the same [email settings](email.md) as the app. With the default `logging` backend, the emails go to the app's log, so find them with `docker compose logs app`. The worker sends three kinds of email to let a connection's owner know when it needs to be reconnected, signed in to at the bank again, or linked to a bank account again.

Each connection's access is stored encrypted under your [application encryption key](environment-variables.md#app_encryption_key), and [rotating the key](encryption-keys.md#rotate-the-key) re-encrypts that access along with your other stored secrets.

Bank sync also identifies each bank transaction by a keyed hash made with your [bank transaction hash key](encryption-keys.md#bank-transaction-hash-key). Back the key up with your database. If you reset the key, the next sync sends back everything it fetches for review, including transactions people approved earlier.

## SimpleFIN {#simplefin}

SimpleFIN is on by default, and SimpleFIN Bridge's servers are always allowed. See [SimpleFIN](../user-guide/bank-sync/providers/simplefin.md) in the user guide for how people set up and use it.

### Closing or turning off SimpleFIN {#turning-simplefin-off}

To stop new SimpleFIN connections and keep the existing ones, set [`BANK_SYNC_SIMPLEFIN_OFFERED`](environment-variables.md#bank_sync_simplefin_offered) to `false`.

To turn SimpleFIN off, set [`BANK_SYNC_SIMPLEFIN_ENABLED`](environment-variables.md#bank_sync_simplefin_enabled) to `false`. Recreate the app after either change, as shown in [Closing or turning off a provider](#closing-or-turning-off-a-provider).

### Choosing which SimpleFIN servers to allow {#allowing-simplefin-servers}

If you run your own SimpleFIN server, add its address to [`BANK_SYNC_SIMPLEFIN_ORIGINS`](environment-variables.md#bank_sync_simplefin_origins):

```dotenv
BANK_SYNC_SIMPLEFIN_ORIGINS=https://simplefin.example.com
```

A setup token points to an address chosen by whoever created the token, so every request to SimpleFIN goes through a few checks that keep the app from reaching anything else on your network:

- The address must use HTTPS and match an allowed server.
- The server must resolve to public addresses only, so the app can't reach a server on a private network.
- The app follows no redirects.

The checks run on every request, so removing a server from the list stops the connections that use that server.

### History and requests {#limits}

Two settings shape SimpleFIN's workload:

- [`BANK_SYNC_SIMPLEFIN_HISTORY_MONTHS`](environment-variables.md#bank_sync_simplefin_history_months) sets the earliest start of an import. With the default of 12, someone linking an account on October 9, 2026 can start as early as October 1, 2025. A change applies to imports started afterwards.
- [`BANK_SYNC_SIMPLEFIN_DAILY_REQUESTS`](environment-variables.md#bank_sync_simplefin_daily_requests) caps the requests each connection makes in any 24 hours. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> all share the cap, and people can see how many requests they have left under <UiElement>Requests, 24 hours</UiElement> in the connection's details. The default is 24, and that is also the highest value.

## Lunch Flow {#lunch-flow}

Lunch Flow is on by default. People connect it with an API key, and [Lunch Flow](../user-guide/bank-sync/providers/lunch-flow.md) in the user guide covers their side. The app contacts only Lunch Flow's own server, so no setting adds another.

- [`BANK_SYNC_LUNCHFLOW_OFFERED`](environment-variables.md#bank_sync_lunchflow_offered) closes Lunch Flow, and [`BANK_SYNC_LUNCHFLOW_ENABLED`](environment-variables.md#bank_sync_lunchflow_enabled) turns it off, as [Closing or turning off a provider](#closing-or-turning-off-a-provider) describes.
- [`BANK_SYNC_LUNCHFLOW_DAILY_REQUESTS`](environment-variables.md#bank_sync_lunchflow_daily_requests) caps how many times each connection imports, syncs or lists its accounts in any 24 hours. The default is 24.

## Akahu {#akahu}

Akahu is on by default. People connect it with the tokens of their own Akahu personal app, and [Akahu](../user-guide/bank-sync/providers/akahu.md) in the user guide covers their side. The app contacts only Akahu's own server, so no setting adds another.

- [`BANK_SYNC_AKAHU_OFFERED`](environment-variables.md#bank_sync_akahu_offered) closes Akahu, and [`BANK_SYNC_AKAHU_ENABLED`](environment-variables.md#bank_sync_akahu_enabled) turns it off, as [Closing or turning off a provider](#closing-or-turning-off-a-provider) describes.
- [`BANK_SYNC_AKAHU_DAILY_REQUESTS`](environment-variables.md#bank_sync_akahu_daily_requests) caps how many times each connection imports, syncs or lists its accounts in any 24 hours. The default is 24.

## Pluggy {#pluggy}

Pluggy is on by default. People connect it with the keys and item IDs of their own Pluggy application, and [Pluggy](../user-guide/bank-sync/providers/pluggy.md) in the user guide covers their side. The app contacts only Pluggy's own server, so no setting adds another.

- [`BANK_SYNC_PLUGGY_OFFERED`](environment-variables.md#bank_sync_pluggy_offered) closes Pluggy, and [`BANK_SYNC_PLUGGY_ENABLED`](environment-variables.md#bank_sync_pluggy_enabled) turns it off, as [Closing or turning off a provider](#closing-or-turning-off-a-provider) describes.
- [`BANK_SYNC_PLUGGY_DAILY_REQUESTS`](environment-variables.md#bank_sync_pluggy_daily_requests) caps how many times each connection imports, syncs or lists its accounts in any 24 hours. The default is 24.

## Enable Banking {#enable-banking}

Enable Banking is on by default. People connect it with their own Enable Banking application and sign in at their bank, and [Enable Banking](../user-guide/bank-sync/providers/enable-banking.md) in the user guide covers their side. The app contacts only Enable Banking's own server, so no setting adds another.

After signing in at their bank, people are sent back to the address they use to open the app, followed by `/settings/bank-authorization`. Because they add that address to their Enable Banking application's redirect URLs, they need to open the app at the same address every time.

- [`BANK_SYNC_ENABLE_BANKING_OFFERED`](environment-variables.md#bank_sync_enable_banking_offered) closes Enable Banking, and [`BANK_SYNC_ENABLE_BANKING_ENABLED`](environment-variables.md#bank_sync_enable_banking_enabled) turns it off, as [Closing or turning off a provider](#closing-or-turning-off-a-provider) describes.
- [`BANK_SYNC_ENABLE_BANKING_DAILY_REQUESTS`](environment-variables.md#bank_sync_enable_banking_daily_requests) caps how many times each connection imports, syncs or lists its accounts in any 24 hours. The default is 4, since banks let an app read an account without the person present only a few times a day.
