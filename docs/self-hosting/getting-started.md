---
title: Getting started
description: Copy the Docker Compose and environment files, set your database password, and start Lumina Finance.
---

import {DeploymentFiles} from '@site/src/components/deployment-files/DeploymentFiles';

Thanks for giving Lumina Finance a try! Getting your own instance running is pretty straightforward. If you've used Docker Compose before, you'll feel right at home, and if you haven't, don't worry, we'll take it one step at a time.

## Checking the compatibility of your system

The app runs on 64-bit systems only, though it comes with images for both `x86` (`linux/amd64`) and `ARM` (`linux/arm64`). That covers most modern computers and servers, including a Raspberry Pi running the 64-bit version of Raspberry Pi OS.

## Getting the necessary files

Before you begin, make sure Docker and the Docker Compose plugin are installed. Then, create a new directory, and copy the compose file below into the directory:

<DeploymentFiles />

## Setting up the environment

### Setting a database password

At the minimum, you should change the database password in the example env file to something secure. Using OpenSSL for example, you can generate a random phrase by running:

```bash
openssl rand -hex 24
```

Then, replace `DB_PASSWORD` with the generated password.

### Setting encryption keys and db role passwords

:::danger[Persisting the secrets directory]
If you let the app generate the encryption key, the db role passwords or the bank transaction hash key for you, you must persist the `/data/secrets` directory inside the container, since that's where the generated secrets are stored. If you lose the encryption key, everyone is permanently locked out of your instance, and you may lose all your data. The app also won't start without the bank transaction hash key, and starting over with a new one has a cost. Lost database role passwords are the exception, since the app generates new ones. More is explained in [Encryption and hash keys](encryption-keys.md).
:::

The app runs as user 65532 inside its container, and each time it starts it makes that user the owner of everything in `/data`, keeping each file's permissions. If you mount a folder from your machine at `/data` in place of a Docker volume, its files on your machine change owner too, so keep only the app's data in that folder. If the app can't take the folder over, for example on a network share that refuses a change of owner, it stops at start with a message naming the folder and how to fix it.

Besides the database password, the app uses 3 secrets you can set here: `APP_ENCRYPTION_KEY`, `MIGRATOR_DB_PASSWORD`, and `APP_DB_PASSWORD`. They are used to encrypt sensitive data like the OIDC client secrets and for enforcing RLS for db level user data separation. [The bank transaction hash key](#the-bank-transaction-hash-key) covers a fourth.

Before you start using the app, we recommend setting your application encryption key and database role passwords explicitly. If you leave them unset, the app will generate them and save them in `/data/secrets` inside its container. 

If you'd like to set the encryption key after the app has generated one, copy the generated key from `/data/secrets/app_encryption_key` into `.env`. It won't start with a different key, so to change it, follow the steps in [Encryption and hash keys](encryption-keys.md#rotate-the-key) instead.

#### Generating the key and passwords

For encrypting things like OIDC client secrets, the app uses a Fernet key. You can either generate your own or use the built-in generator:

```bash
docker compose run --rm --no-deps app generate-app-encryption-key
```
For the two database role passwords, you can generate your own or run `openssl rand -hex 24` separately for each value.

#### Saving the key and passwords

The example `.env` file doesn't include these entries, so add all three values to it as new lines:

```dotenv
APP_ENCRYPTION_KEY=replace-with-the-generated-fernet-key
MIGRATOR_DB_PASSWORD=replace-with-a-generated-password
APP_DB_PASSWORD=replace-with-another-generated-password
```

Without these settings, the generated values are saved as `app_encryption_key`, `migrator_db_password`, and `app_db_password` under `/data/secrets`.

#### The bank transaction hash key

The app also keeps a fourth secret, [`BANK_TRANSACTION_HASH_KEY`](environment-variables.md#bank_transaction_hash_key). It lets the app skip transactions you already have when you import an OFX or QFX statement again, without storing your account numbers or the bank's transaction IDs. The example `.env` file lists it commented out. If you leave it unset, the app generates it on first start and saves it as `bank_transaction_hash_key` under `/data/secrets`, so back that directory up with your database. [The bank transaction hash key](encryption-keys.md#bank-transaction-hash-key) explains how to set, back up and reset it.

### Setting the instance URL

Set [`APP_URL`](environment-variables.md#app_url) to the address you'll use to open the app, such as `https://lumina-finance.example.com`. It's needed for passkeys, single sign-on, and sign-up and password reset emails. [Setting the instance URL](instance-url.md) explains the format and what it's used for.

The app doesn't serve HTTPS on its own, so you'll want to put it behind a reverse proxy. Keep in mind that passkeys won't work without HTTPS, even with `APP_URL` set.

Once your reverse proxy is in place, set [`TRUSTED_PROXIES`](environment-variables.md#trusted_proxies) to its address. The app ignores the visitor's address and the HTTPS a proxy passes along until it's named there, so sign-in cookies aren't marked Secure and [fail2ban](blocking-abuse.md) would ban your proxy.

The app sends the browser security headers itself, apart from `Strict-Transport-Security`. That header tells browsers to open your address only over HTTPS, and HTTPS ends at your reverse proxy, so please add the header there. The app also refuses to open inside a frame on another page, so a dashboard that embeds the app shows a browser error where the app would be. Please open the app in its own tab or window instead.

Exports reach the browser in parts, and the browser joins them into one file. Each part is its own request, so your reverse proxy has to pass the `Export-Part` request header, and the `Export-Next-Part`, `Export-Part-Index` and `Export-Last-Part` response headers, unchanged. An export stops without a file when any of them is missing. The `Export-Rows-Done` and `Export-Rows-Total` response headers drive the export's progress bar. Without them the file still saves, but the bar shows no progress.

### Setting up email

Until you set up email, sign-up and password reset emails go to the app's log, links included, and the app warns about this every time it starts. Anyone who can read that log can use those links to get into an account, so please set `EMAIL_BACKEND` to `smtp` as [Email](email.md) explains before inviting anyone else.

## Starting the app

To start the app, simply run `docker compose up -d`, and open `http://localhost:8080` once it is ready. The container checks `/api/health` every 30 seconds, so `docker compose ps` shows the app as healthy once that answers.

When you stop or recreate the container, a running bank sync worker finishes the sync in progress first. The packaged `compose.yml` gives it 6 minutes to do that with `stop_grace_period`. If your `compose.yml` lacks that line, [Updating an existing install](bank-sync.md#existing-installs) shows it.

## Closing registration

Once the app is running, anyone who can reach it can create an account. After you and everyone else who'll use the app have created accounts, you can [close registration](closing-registration.md) so nobody else can.

## Where to go from here

Check out the guides under Common configurations and Advanced configurations in the sidebar for further available config options. A full list of env vars are also provided in the [environment variables page](environment-variables.md) as reference.

If you have any questions, feedback, or feature requests, please feel free to share your thoughts and reach out to us at [r/LuminaFinance](https://reddit.com/r/LuminaFinance) and [GitHub discussions](https://github.com/Lumina-Finance/lumina-finance/discussions).

If Lumina Finance is useful to you, you can support its development by [sponsoring it on GitHub](https://github.com/sponsors/Lumina-Finance) or [buying us a coffee](https://www.buymeacoffee.com/lumina.finance).

Happy tinkering and we hope you enjoy using Lumina Finance!
