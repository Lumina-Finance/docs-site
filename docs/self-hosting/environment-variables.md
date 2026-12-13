---
title: Environment variables
description: Look up the public environment variables, their defaults, and what they configure.
---

import EnvironmentVariable from '@site/src/components/environment-reference/EnvironmentVariable';

Environment variables are the settings you put in `.env` to configure your Lumina Finance instance. This reference lists the available variables, their defaults, and what each one does.

## Container and database

<dl>
<EnvironmentVariable name="APP_IMAGE_TAG" type="Text" defaultValue={<code>latest</code>}>

The Lumina Finance Docker image tag. You can pin a version, or set it to `nightly` to try [nightly builds](nightly-builds.md).

</EnvironmentVariable>

<EnvironmentVariable name="DB_HOST" type="Hostname or IP address" defaultValue="None" required="Always" example="postgres">

The hostname or IP address of your PostgreSQL server.

</EnvironmentVariable>

<EnvironmentVariable name="DB_PORT" type="Port" defaultValue="None" required="Always" example="5432">

The port the app uses to connect to PostgreSQL.

</EnvironmentVariable>

<EnvironmentVariable name="DB_NAME" type="Text" defaultValue="None" required="Always" example="lumina">

The database the app connects to.

</EnvironmentVariable>

<EnvironmentVariable name="DB_USER" type="Text" defaultValue="None" required="Always" example="lumina">

The PostgreSQL admin role the app uses at startup to create its separate migration and application roles. This role doesn't need to be a superuser, but it does need permission to create roles, and it must either own the database and its `public` schema or hold their privileges with the grant option.

</EnvironmentVariable>

<EnvironmentVariable name="DB_PASSWORD" type="Secret" defaultValue="None" required="Always">

The password for the PostgreSQL admin role.

For an existing database, this value must match its **admin** password.

</EnvironmentVariable>

<EnvironmentVariable name="MIGRATOR_DB_PASSWORD" type="Secret" defaultValue="Generated if absent">

The password for `lumina_migrator`, the role that owns the app's database schema and runs migrations. If you leave it unset, the app generates a password and saves it in `/data/secrets/migrator_db_password` to reuse on later starts. If that file is lost, it generates a new password and updates the role the next time it starts.

</EnvironmentVariable>

<EnvironmentVariable name="APP_DB_PASSWORD" type="Secret" defaultValue="Generated if absent">

The password for `lumina_app`, the role the app uses to handle requests. This role follows the database's row-level security rules to keep each user's data separate.

If you leave it unset, the app generates a password and saves it in `/data/secrets/app_db_password`. If that file is lost, it generates a new password and updates the role the next time it starts.

</EnvironmentVariable>

<EnvironmentVariable name="PGSSLMODE" type="Text" defaultValue={<code>prefer</code>} example="verify-full">

How the app secures its connection to PostgreSQL. This setting takes PostgreSQL's own `sslmode` values, and the default, `prefer`, uses TLS whenever your server offers it. With `verify-full`, the app also checks that your server's certificate comes from the authority in [`PGSSLROOTCERT`](#pgsslrootcert) and matches `DB_HOST`. Please refer to PostgreSQL's documentation for the other values.

</EnvironmentVariable>

<EnvironmentVariable name="PGSSLROOTCERT" type="File path" defaultValue="None" required={<>When <code>PGSSLMODE=verify-full</code></>} dependsOn="PGSSLMODE" example="/certs/database-ca.pem">

The path to the certificate authority bundle that `PGSSLMODE=verify-full` checks your server's certificate against, such as your database provider's bundle. Please mount the file read-only by adding a line like this under the `app` service's `volumes` in `compose.yml`, and make sure user 65532 can read it:

```yaml
      - ./database-ca.pem:/certs/database-ca.pem:ro
```

</EnvironmentVariable>

<EnvironmentVariable name="DB_POOL_SIZE" type="Number" defaultValue={<code>5</code>} example="20">

How many database connections the app keeps open to handle requests, at least 1. Please make sure your PostgreSQL server's `max_connections` allows twice the sum of `DB_POOL_SIZE` and [`DB_POOL_MAX_OVERFLOW`](#db_pool_max_overflow), because the app keeps two pools of this size.

</EnvironmentVariable>

<EnvironmentVariable name="DB_POOL_MAX_OVERFLOW" type="Number" defaultValue={<code>10</code>} example="30">

How many extra connections the app may open while all of its [`DB_POOL_SIZE`](#db_pool_size) connections are busy, at least 0. You can set it to `0` to keep the app to the pool's size.

</EnvironmentVariable>

<EnvironmentVariable name="DB_POOL_TIMEOUT_SECONDS" type="Duration in seconds" defaultValue={<code>30</code>} example="10">

How many seconds a request waits for a free database connection before failing, at least 1.

</EnvironmentVariable>
</dl>

## Instance URL and update checks

<dl>
<EnvironmentVariable name="APP_URL" type="URL" defaultValue="Blank" example="https://example.com">

The full address you use to open the app, including `https://` and any port, without a path or trailing slash. The app uses it for sign-up confirmation and password-reset links, the single sign-on callback, and default passkey settings.

See [Setting the URL](instance-url.md#setting-the-url) for the matching `.env` configuration.

</EnvironmentVariable>

<EnvironmentVariable name="UPDATE_CHECKS_ENABLED" type="Boolean" defaultValue={<code>true</code>} values={<><code>true</code> · <code>false</code></>} example="false">

Controls whether the app checks GitHub releases and Docker Hub for a newer version. You can set it to `false` to turn off [the checks and their notices](update-checks.md).

</EnvironmentVariable>
</dl>

## Logging

<dl>
<EnvironmentVariable name="LOG_LEVEL" type="DEBUG, INFO, WARNING or ERROR" defaultValue="INFO" example="DEBUG">

How much the app writes to its log. `ERROR` writes only server errors, `WARNING` adds warnings, and `INFO` adds the lines [fail2ban](blocking-abuse.md) reads. `DEBUG` adds a line for each request with its method, route, status and duration, and no values from the request. The app's startup lines, such as whether single sign-on or ValKey is configured, are written at `INFO`, so `WARNING` and `ERROR` leave them out. The container's own startup messages, such as generating a missing token signing key, and the bank sync worker's log are written at every level.

</EnvironmentVariable>
</dl>

## Proxies

<dl>
<EnvironmentVariable name="TRUSTED_PROXIES" type="Addresses or ranges, separated by spaces" defaultValue="Blank" example="172.18.0.0/16">

The reverse proxies the app trusts to pass on each visitor's address and protocol. If you run the app behind a reverse proxy, please name it here, so sign-in cookies are marked Secure and [fail2ban](blocking-abuse.md#behind-a-reverse-proxy) bans visitors rather than your proxy.

</EnvironmentVariable>
</dl>

## Registration

<dl>
<EnvironmentVariable name="REGISTRATION_ENABLED" type="Boolean" defaultValue={<code>true</code>} values={<><code>true</code> · <code>false</code></>} example="false">

Controls whether anyone can create a new account on your instance, through the sign-up form or a first-time single sign-on sign-in. Set it to `false` once everyone who'll use the app has an account. [Closing registration](closing-registration.md) explains what changes when you do.

</EnvironmentVariable>
</dl>

## Stored secrets and token signing

<dl>
<EnvironmentVariable name="APP_ENCRYPTION_KEY" type="Secret" defaultValue="Generated on a new installation">

The Fernet key the app uses to encrypt stored secrets, such as authenticator secrets and OIDC client secrets. If you don't supply one, the app generates it on first start and saves it in `/data/secrets/app_encryption_key`.

Keep this key safe, since losing it permanently locks everyone out of your instance. The app checks the key every time it starts, and won't start if it's missing or doesn't match the one your stored secrets were encrypted with. To replace an existing key, follow the steps in [Encryption and hash keys](encryption-keys.md#rotate-the-key).

</EnvironmentVariable>

<EnvironmentVariable name="BANK_TRANSACTION_HASH_KEY" type="Secret" defaultValue="Generated on first start">

The key the app uses to hash your bank account numbers and the bank's transaction IDs whenever you import an OFX or QFX statement or sync a bank. The app keeps only those hashes, and that's enough for it to recognize transactions you already have. The key must be 64 lower-case hex characters, such as the output of `openssl rand -hex 32`. If you leave it unset, the app generates it on first start and saves it in `/data/secrets/bank_transaction_hash_key`.

Back this key up with your database. The app checks it every time it starts, and won't start if it's missing or doesn't match the one your saved transactions were hashed with. If you've lost it, follow [Resetting a lost key](encryption-keys.md#reset-the-bank-transaction-hash-key).

</EnvironmentVariable>

<EnvironmentVariable name="JWT_ACCESS_PRIVATE_KEY_PATH" type="File path" defaultValue={<code>/data/keys/access_private.pem</code>} example="/data/keys/access_private.pem">

The path inside the app container to the RSA private key used to sign access tokens. The app generates a key at this location if the file is missing or invalid, and deletes an invalid file first. To use your own file, see [Signing keys and JWKS](signing-keys.md#using-your-own-keys).

</EnvironmentVariable>

<EnvironmentVariable name="JWT_REFRESH_PRIVATE_KEY_PATH" type="File path" defaultValue={<code>/data/keys/refresh_private.pem</code>} example="/data/keys/refresh_private.pem">

The path inside the app container to the RSA private key used to sign refresh tokens. The app generates this key separately from the access-token key, in the same way. Both files need to remain available when you recreate the container, since replacing the refresh key signs everyone out.

</EnvironmentVariable>

<EnvironmentVariable name="JWT_ACCESS_TOKEN_EXPIRE_SECONDS" type="Duration in seconds" defaultValue={<code>900</code>}>

How long an access token is valid.

</EnvironmentVariable>

<EnvironmentVariable name="JWT_REFRESH_TOKEN_EXPIRE_SECONDS" type="Duration in seconds" defaultValue={<code>86400</code>}>

How long a refresh token is valid.

</EnvironmentVariable>

<EnvironmentVariable name="JWT_REFRESH_ROTATION_GRACE_SECONDS" type="Duration in seconds" defaultValue={<code>5</code>}>

How long a refresh token keeps working after the app replaces it with a new one. The short overlap means that a request made at the same moment, for example from another open tab, doesn't sign you out.

</EnvironmentVariable>

<EnvironmentVariable name="JWT_ISSUER" type="Text" defaultValue={<code>lumina-finance</code>}>

The issuer the app includes in its signed tokens. You only need to set it when a gateway or other token verifier in front of the app needs it.

Please set it to the `https://` address you reach the app on, ending in `/auth`, such as `https://lumina-finance.example.com/api/auth`. The app then publishes a discovery document at that address, so [your gateway can find the app's signing keys](signing-keys.md#verifying-jwt-signatures).

</EnvironmentVariable>

<EnvironmentVariable name="JWT_ACCESS_KID" type="Text" defaultValue={<code>access-kid</code>}>

The identifier for the access-token signing key, included in token headers and the public JWKS. It doesn't need to match the key filename, and changing it doesn't generate a new key.

</EnvironmentVariable>

<EnvironmentVariable name="JWT_REFRESH_KID" type="Text" defaultValue={<code>refresh-kid</code>}>

The identifier for the refresh-token signing key, included in token headers and the public JWKS. As with the access-key identifier, this labels the key without replacing its file.

</EnvironmentVariable>
</dl>

## Passkeys and second factors

<dl>
<EnvironmentVariable name="WEBAUTHN_RP_ID" type="Domain name" defaultValue={<>Hostname from <code>APP_URL</code></>} example="example.com">

The domain your passkeys are tied to, called the relying-party ID. Specify a domain name without a connection scheme, port, or path. You usually don't need to set it separately from `APP_URL`.

**Existing passkeys remain tied to their original ID, so check the guidance on [changing an existing URL](instance-url.md#changing-an-existing-url) before changing it.**

</EnvironmentVariable>

<EnvironmentVariable name="WEBAUTHN_ORIGINS" type="Comma-separated list" defaultValue={<code>APP_URL</code>} example="https://example.com">

The browser origins the app accepts for passkey registration and sign-in. Values given here will replace the `APP_URL` default.

</EnvironmentVariable>

<EnvironmentVariable name="WEBAUTHN_CHALLENGE_EXPIRE_SECONDS" type="Duration in seconds" defaultValue={<code>300</code>}>

How long a passkey prompt stays valid.

</EnvironmentVariable>

<EnvironmentVariable name="MFA_CHALLENGE_TOKEN_EXPIRE_SECONDS" type="Duration in seconds" defaultValue={<code>120</code>}>

How long you have to complete the second-factor step after entering your password during sign-in, or after choosing a new password during a password reset.

</EnvironmentVariable>

<EnvironmentVariable name="TWO_FACTOR_STAGING_EXPIRE_SECONDS" type="Duration in seconds" defaultValue={<code>1800</code>}>

How long you have to confirm an MFA setup. This covers authenticator apps and passkeys that were added but not confirmed, and recovery codes that haven't been saved yet. Once a setup is older than this, it can't be confirmed, and you'll need to start it again.

</EnvironmentVariable>
</dl>

## Password reset and email

<dl>
<EnvironmentVariable name="EMAIL_BACKEND" type="Choice" defaultValue={<code>logging</code>} values={<><code>logging</code> · <code>smtp</code></>} example="smtp">

How the app handles its outgoing emails, such as sign-up confirmation, password reset and email change links. The default, `logging`, writes each message and its links to the app's log, and you can set it to `smtp` to send them through your email provider.

</EnvironmentVariable>

<EnvironmentVariable name="SMTP_HOST" dependsOn="EMAIL_BACKEND" type="Hostname" defaultValue="Blank" required={<>When <code>EMAIL_BACKEND=smtp</code></>} example="smtp.example.com">

The hostname of your provider's SMTP server.

</EnvironmentVariable>

<EnvironmentVariable name="SMTP_USERNAME" conditionLabel="SMTP authentication" type="Text" defaultValue="Blank" required="When your SMTP provider requires authentication" example="email@example.com">

The username your provider supplies for SMTP authentication. This may be your email address or a separate username, depending on the provider.

</EnvironmentVariable>

<EnvironmentVariable name="SMTP_PASSWORD" conditionLabel="SMTP authentication" type="Secret" defaultValue="Blank" required="When your SMTP provider requires authentication">

The password your provider supplies for SMTP authentication.

</EnvironmentVariable>

<EnvironmentVariable name="SMTP_PORT" type="Port" defaultValue={<code>587</code>} usedWith={<code>EMAIL_BACKEND=smtp</code>} example="587">

The port the app connects to on your SMTP server.

</EnvironmentVariable>

<EnvironmentVariable name="SMTP_USE_TLS" type="Boolean" defaultValue={<code>true</code>} values={<><code>true</code> · <code>false</code></>} usedWith={<code>EMAIL_BACKEND=smtp</code>} example="true">

Whether the app encrypts its connection to the SMTP server. On port 465 it uses TLS, and on other ports it uses STARTTLS. If you set it to `false`, emails are sent unencrypted.

</EnvironmentVariable>

<EnvironmentVariable name="MAIL_FROM" type="Email address" defaultValue={<code>SMTP_USERNAME</code>} usedWith={<code>EMAIL_BACKEND=smtp</code>} example="email@example.com">

The sender address for outgoing emails. It defaults to `SMTP_USERNAME`, and messages will always use the display name "Lumina Finance (Self-Hosted)".

</EnvironmentVariable>

:::info[Email rate limiter]
The app has a built-in rate limiter for the number of emails that can be sent in a given period, which is controlled by the following env vars. If you ever have any issues receiving sign-up or reset links, please make sure you have set a sensible value for them.
:::

<EnvironmentVariable name="PASSWORD_RESET_TOKEN_EXPIRE_SECONDS" type="Duration in seconds" defaultValue={<code>900</code>}>

How long a password-reset link remains valid.

</EnvironmentVariable>

<EnvironmentVariable name="PASSWORD_RESET_DAILY_EMAIL_LIMIT" type="Number" defaultValue={<code>3</code>}>

The maximum number of password-reset emails a user account can receive in a rolling 24-hour period. Note that increasing this limit won't allow another email to be sent while an unused, unexpired link exists.

</EnvironmentVariable>

<EnvironmentVariable name="SIGNUP_DAILY_EMAIL_LIMIT" type="Number" defaultValue={<code>3</code>}>

The maximum number of sign-up confirmation emails one email address can receive in a rolling 24-hour period. After that, the sign-up form still shows its usual confirmation message, but no further email is sent until the period passes. [Sign-up confirmation emails](email.md#signup-confirmation) explains how sign-up links work.

</EnvironmentVariable>
</dl>

## Single sign-on

:::warning[Set the required SSO settings together]
Once `OIDC_GENERIC_CLIENT_ID` is set, `OIDC_GENERIC_ISSUER`, `OIDC_GENERIC_CLIENT_SECRET` and `APP_URL` must be set too. The issuer must use `https://`, `OIDC_GENERIC_SCOPES` must include `openid`, and `OIDC_GENERIC_ENDPOINT_HOSTS` may list only hostnames. If any of these is missing or invalid, the app won't start.
:::

<dl>
<EnvironmentVariable name="OIDC_GENERIC_CLIENT_ID" type="Text" defaultValue="Blank" example="lumina-finance">

The client ID you receive when you register the app with your identity provider. Setting it turns SSO on.

</EnvironmentVariable>

<EnvironmentVariable name="OIDC_GENERIC_ISSUER" dependsOn="OIDC_GENERIC_CLIENT_ID" type="URL" defaultValue="None" required={<>When <code>OIDC_GENERIC_CLIENT_ID</code> is set</>} example="https://auth.example.com/application/o/lumina-finance/">

The issuer URL published by your provider. Copy it exactly from your OIDC provider, including any trailing slash. It must use `https://`, unless the provider runs on `localhost`.

</EnvironmentVariable>

<EnvironmentVariable name="OIDC_GENERIC_CLIENT_SECRET" dependsOn="OIDC_GENERIC_CLIENT_ID" type="Secret" defaultValue="None" required={<>When <code>OIDC_GENERIC_CLIENT_ID</code> is set</>}>

The client secret issued with your client ID.

</EnvironmentVariable>

<EnvironmentVariable name="OIDC_GENERIC_DISPLAY_NAME" type="Text" defaultValue={<code>OIDC</code>} usedWith={<>An enabled OIDC provider</>} example="'Authentik'">

The provider name on the sign-in button, up to 100 characters. If you use the name of a common identity provider, the button shows its logo next to the name.

</EnvironmentVariable>

<EnvironmentVariable name="OIDC_GENERIC_ENDPOINT_HOSTS" type="Comma-separated list" defaultValue="Blank" usedWith={<>An enabled OIDC provider</>} example="auth.example.com">

The hosts, other than your issuer's, that your provider serves some of its addresses from, separated by commas. Please list each host by its hostname only, without `https://`, a port or a path. You can learn more in [Provider addresses on another host](single-sign-on.md#endpoint-hosts).

</EnvironmentVariable>

<EnvironmentVariable name="OIDC_GENERIC_SCOPES" type="Space-separated list" defaultValue={<code>openid email profile</code>} usedWith={<>An enabled OIDC provider</>} example="'openid email profile'">

The information the app requests from your provider. The default includes your email address and profile information. **Keep `openid` and `email`.** The app won't start without `openid`, and it needs an email address from your provider to create or link an account.

</EnvironmentVariable>

<EnvironmentVariable name="OIDC_REQUIRE_VERIFIED_EMAIL" type="Boolean" defaultValue={<code>true</code>} values={<><code>true</code> · <code>false</code></>} example="true">

Whether creating an account through single sign-on needs an email address that your provider has verified. If your provider doesn't verify email addresses, you can set this to `false`.

</EnvironmentVariable>

<EnvironmentVariable name="OIDC_AUTHORIZATION_REQUEST_EXPIRE_SECONDS" type="Duration in seconds" defaultValue={<code>600</code>}>

How long a pending sign-in, user account linking, or reauthentication request stays valid while you visit the provider and return to the app.

</EnvironmentVariable>

<EnvironmentVariable name="OIDC_ONBOARDING_TOKEN_EXPIRE_SECONDS" type="Duration in seconds" defaultValue={<code>600</code>}>

How long you have to finish signing up after a successful first sign-in through the provider.

</EnvironmentVariable>

<EnvironmentVariable name="OIDC_REAUTH_STEPUP_TOKEN_EXPIRE_SECONDS" type="Duration in seconds" defaultValue={<code>300</code>}>

How long a fresh confirmation with your provider remains valid for a sensitive action, such as setting your first password or managing linked providers.

</EnvironmentVariable>
</dl>

## Bank sync

<dl>
<EnvironmentVariable name="BANK_SYNC_WORKER_CONCURRENCY" type="Number" defaultValue={<code>2</code>} example="4">

How many bank connections the app syncs at the same time, at least 1.

</EnvironmentVariable></dl>

## Exchange rates

:::note[Instances with no access to Frankfurter]
If the app cannot access any Frankfurter servers **and** you have accounts in multiple currencies, pages that convert between currencies may load more slowly while the app retries. You may also see an increase in the bandwidth used by the app, as data involving FX conversions are not cached when FX requests fail. This is an expected behaviour and currently we do not have an option to disable FX completely.
:::

<dl>
<EnvironmentVariable name="FRANKFURTER_URL" type="URL" defaultValue={<code>https://api.frankfurter.dev/v2</code>} example="https://api.frankfurter.dev/v2">

The URL the app uses to retrieve exchange rates. To use your own Frankfurter instance, set this to its API address including the version path, such as `/v2`. It must provide a compatible API, and the value can't be blank.

</EnvironmentVariable>

<EnvironmentVariable name="VALKEY_URL" type="URL" defaultValue="Blank" example="valkey://valkey:6379">

The address of the cache the app keeps exchange rates in. Leave it blank to turn the cache off, and the app asks Frankfurter for rates every time it needs them. The example `.env` file points it at the `valkey` service in the packaged `compose.yml`.

The expected format is `valkey://host:port`, or `valkeys://host:port` for a TLS connection.

If your `compose.yml` has no `valkey` service, add it under `services`, next to `app` and `postgres`:

```yaml
valkey:
  image: valkey/valkey:9-alpine
  restart: unless-stopped
  command: ["valkey-server", "--save", "", "--appendonly", "no", "--maxmemory", "128mb", "--maxmemory-policy", "allkeys-lru"]
  healthcheck:
    test: ["CMD", "valkey-cli", "ping"]
    interval: 5s
    timeout: 5s
    retries: 5
```

</EnvironmentVariable>
</dl>
