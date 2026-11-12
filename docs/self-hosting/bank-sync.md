---
title: Bank sync
description: Set up bank sync on your instance, choose which SimpleFIN servers it can reach, and set its limits.
---

Bank sync lets everyone on your instance bring in transactions from their banks through SimpleFIN, instead of importing files. The fetching runs in the background inside the app's container, so there is no extra service to add. This page covers what to check on an existing install, the servers the app can contact, and the settings that shape how much work bank sync does.

## How bank sync runs {#how-it-runs}

When the app's container starts, it also starts a background worker, as long as a bank provider is on. SimpleFIN is on by default, so a standard install needs no setup. The worker uses the same `.env` file and the same `/data` volume as the app.

The worker looks for accounts that are due a sync every 5 minutes. It also runs each account's first import, the syncs people start with <UiElement>Sync now</UiElement>, the retries after a failed attempt, and the emails that tell people when a connection needs them.

While the worker hasn't checked in for 15 minutes, the app holds back adding connections, linking accounts and <UiElement>Sync now</UiElement>, and says "Bank sync isn't set up on this server yet." in their place. Reviewing transactions that are already waiting keeps working.

## Updating an existing install {#existing-installs}

Your `.env` file needs no change, since every bank sync setting has a default. Your compose file needs one line in the `app` service. When the container stops, the worker finishes the sync it is running first, and that can take a few minutes. Add `stop_grace_period` so Docker waits for it:

```yaml
services:
  app:
    stop_grace_period: 6m
```

Then recreate the app to apply it:

```bash
docker compose up -d
```

## Choosing which SimpleFIN servers to allow {#allowing-simplefin-servers}

The app always allows SimpleFIN Bridge's servers. If you run your own SimpleFIN server, add its address to [`BANK_SYNC_SIMPLEFIN_ORIGINS`](environment-variables.md#bank_sync_simplefin_origins):

```dotenv
BANK_SYNC_SIMPLEFIN_ORIGINS=https://simplefin.example.com
```

A setup token points to an address chosen by whoever created it, so every request to SimpleFIN goes through a few checks that keep it from reaching anything else on your network:

- The address must use HTTPS and match an allowed server.
- The server must resolve to public addresses only, so the app can't reach a server on a private network.
- The app follows no redirects.

The checks run on every request, so removing a server from the list stops the connections that use it.

## Closing or turning off bank sync {#turning-simplefin-off}

To stop new connections and keep the existing ones, set [`BANK_SYNC_SIMPLEFIN_OFFERED`](environment-variables.md#bank_sync_simplefin_offered) to `false`. <UiElement>Add a connection</UiElement> becomes unavailable, and Settings says "No bank provider is open to new connections right now. Existing connections carry on as before." People who already connected can still link more accounts, reconnect and disconnect.

To turn bank sync off, set [`BANK_SYNC_SIMPLEFIN_ENABLED`](environment-variables.md#bank_sync_simplefin_enabled) to `false`. The app stops offering it, the worker doesn't start, and no account syncs until you turn it back on. Transactions people already brought in stay in their accounts, and linked accounts still show their link.

Apply either change by recreating the app:

```bash
docker compose up -d --force-recreate app
```

## History, requests and concurrency {#limits}

Three settings shape how much work bank sync does:

- [`BANK_SYNC_SIMPLEFIN_HISTORY_MONTHS`](environment-variables.md#bank_sync_simplefin_history_months) sets how far back an import can start. With the default of 12, someone linking an account on October 9, 2026 can start as early as October 1, 2025. A change applies to imports started afterwards.
- [`BANK_SYNC_SIMPLEFIN_DAILY_REQUESTS`](environment-variables.md#bank_sync_simplefin_daily_requests) caps the requests each connection makes in any 24 hours. Imports, daily syncs, retries and <UiElement>Sync now</UiElement> all share the cap, and people can see how many they have left under <UiElement>Requests, 24 hours</UiElement> in the connection's details. The default is 20 and the highest value is 24.
- [`BANK_SYNC_WORKER_CONCURRENCY`](environment-variables.md#bank_sync_worker_concurrency) sets how many connections the worker syncs at the same time. The default is 2.

The app checks each setting when it starts and won't start with a value it can't use. Recreate the app after changing any of them, as shown in the previous section.

## Emails and keys {#emails-and-keys}

The worker sends its emails through the same [email settings](email.md) as the app. With the default `logging` backend, the emails go to the app's log, so find them with `docker compose logs app`. Three emails exist, and each tells a connection's owner that it needs a reconnection, a bank sign-in, or a new choice of bank account.

Each connection's access is stored encrypted under your [application encryption key](environment-variables.md#app_encryption_key), and [rotating the key](encryption-keys.md#rotate-the-key) re-encrypts it along with your other stored secrets.

Bank sync also identifies each bank transaction by a keyed hash made with your [bank transaction hash key](encryption-keys.md#bank-transaction-hash-key). Back the key up with your database. If you reset it, the next sync sends back everything it fetches for review, including transactions people already approved.
