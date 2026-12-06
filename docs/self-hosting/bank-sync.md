---
title: Bank sync
description: Set up bank sync on your instance, turn providers on or off, and set the worker's limits, with a section for each provider.
---

Bank sync lets everyone on your instance bring in transactions from their banks through a provider, instead of importing files. The fetching runs in the background inside the app's container, so you add no extra service. This page covers what to check on an existing install, how to close or turn off a provider, and the settings that shape the workload of bank sync. Each provider has its own section at the end, with its settings and its permitted servers.

## How bank sync runs {#how-it-runs}

When the app's container starts, the container also starts a background worker, as long as a bank provider is on. A standard install has one on by default, so it needs no setup. The worker uses the same `.env` file and the same `/data` volume as the app.

The worker looks for accounts that are due a sync every 5 minutes. The worker also runs each account's first import, the syncs people start with <UiElement>Sync now</UiElement>, the retries after a failed attempt, and the emails that tell people when a connection needs them.

When the worker hasn't checked in for 15 minutes, the app holds back adding connections, linking accounts and <UiElement>Sync now</UiElement>, and says "Bank sync isn't set up on this server yet." in their place. Reviewing transactions that are already waiting stays available.

## Updating an existing install {#existing-installs}

Your `.env` file needs no change, since every bank sync setting has a default. Your compose file needs one line in the `app` service. When the container stops, the worker finishes the sync in progress first, and that can take a few minutes. Add `stop_grace_period` so Docker waits for the worker:

```yaml
services:
  app:
    stop_grace_period: 6m
```

Then recreate the app to apply the change:

```bash
docker compose up -d
```

Bank sync needs two-factor sign-in on each account that uses it. After the update, people who already had connections with only a password see bank sync paused until they add an authenticator app or a passkey, and nothing is lost meanwhile. See [Two-factor sign-in](../user-guide/bank-sync/connecting-and-linking.md#two-factor-sign-in).

## Closing or turning off a provider {#closing-or-turning-off-a-provider}

Every provider has two settings. Closing a provider stops new connections and keeps the existing ones. Turning a provider off stops the provider completely.

When you close a provider, <UiElement>Add a connection</UiElement> becomes unavailable for that provider. If no provider is open, Settings says "No bank provider is open to new connections right now. Existing connections carry on as before." People who already connected can still link more accounts, and can reconnect or disconnect connections.

When you turn a provider off, the app stops offering the provider and no account on it syncs until you turn the provider back on. When no provider is on, the worker stays off. Transactions people already brought in stay in their accounts, and linked accounts still show their link. Those accounts show <UiElement>Provider unavailable</UiElement> as their status.

The provider's section below names its two settings. Apply either change by recreating the app:

```bash
docker compose up -d --force-recreate app
```

## Worker concurrency {#worker-concurrency}

[`BANK_SYNC_WORKER_CONCURRENCY`](environment-variables.md#bank_sync_worker_concurrency) sets how many connections the worker syncs at the same time. The default is 2.

The app checks this setting, and each provider's settings, when it starts and won't start with an unusable value. Recreate the app after changing any of them, as shown in [Closing or turning off a provider](#closing-or-turning-off-a-provider).

## Emails and keys {#emails-and-keys}

The worker sends its emails through the same [email settings](email.md) as the app. With the default `logging` backend, the emails go to the app's log, so find them with `docker compose logs app`. Three emails exist, and each tells a connection's owner that the connection needs a reconnection, a bank sign-in, or a new choice of bank account.

Each connection's access is stored encrypted under your [application encryption key](environment-variables.md#app_encryption_key), and [rotating the key](encryption-keys.md#rotate-the-key) re-encrypts that access along with your other stored secrets.

Bank sync also identifies each bank transaction by a keyed hash made with your [bank transaction hash key](encryption-keys.md#bank-transaction-hash-key). Back the key up with your database. If you reset the key, the next sync sends back everything it fetches for review, including transactions people approved earlier.

## SimpleFIN {#simplefin}

SimpleFIN is on by default, and the app always allows SimpleFIN Bridge's servers. [SimpleFIN](../user-guide/bank-sync/providers/simplefin.md) in the user guide covers the people's side.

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
- [`BANK_SYNC_SIMPLEFIN_DAILY_REQUESTS`](environment-variables.md#bank_sync_simplefin_daily_requests) caps the requests each connection makes in any 24 hours. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> all share the cap, and people can see how many requests they have left under <UiElement>Requests, 24 hours</UiElement> in the connection's details. The default is 20 and the highest value is 24.
