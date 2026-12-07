---
title: Signing keys and JWKS
description: Use your own signing keys and find the public keys Lumina Finance publishes for token verification.
---

Lumina Finance uses signing keys to verify that your session tokens came from your instance and haven't been altered. These keys are separate from [`APP_ENCRYPTION_KEY`](environment-variables.md#app_encryption_key), which encrypts secrets stored in the database.

The first time it starts, the app generates these keys and saves them as `access_private.pem` and `refresh_private.pem` under `/data/keys`. It checks both keys every time it starts, and if either one is missing or invalid, it generates a replacement.

## Using your own keys

To use your own keys, replace `access_private.pem` and `refresh_private.pem` in the app's `/data/keys` directory with two separate RSA private keys in PEM format, without a passphrase. We recommend 4096-bit keys, which is what the app generates:

```bash
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:4096 -out access_private.pem
openssl genpkey -algorithm RSA -pkeyopt rsa_keygen_bits:4096 -out refresh_private.pem
```

Keep the existing filenames. You don't need to change any mounts or environment variables when using these default paths. With the packaged `compose.yml`, the app makes user 65532 the owner of everything under `/data` each time it starts, so files you copy in need no permission change.

:::warning[Invalid key files are deleted]
When the app starts, it deletes a key file that's empty, protected by a passphrase or can't be read as a private key, and generates a new key in its place. This applies to files at a custom path too, so keep a copy of your keys outside the container. Other key types, such as EC keys, pass this check but stop the app from starting, since only RSA keys are supported.
:::

Once you've replaced the files, restart the app to load the keys.

## Replacing the keys later

You can replace either key at any time, the same way as above. Back up the current files first and keep them until you're sure the new keys work, because the app deletes a key file it can't read. The two keys do different jobs, so what people notice depends on which one you replace:

| Key replaced | What happens when the app restarts |
|-|-|
| Access key | Every access token stops working. Signed-in browsers ask for a new one with their refresh token, so most people notice nothing. Anyone halfway through a two-factor sign-in, a single sign-on sign-up or an emailed sign-up link has to start again. |
| Refresh key | Access tokens already issued keep working until they expire, which takes [15 minutes by default](environment-variables.md#jwt_access_token_expire_seconds). After that, everyone has to sign in again. |
| Both | Every access and refresh token stops working, and everyone has to sign in again. |

Replacing the signing keys doesn't touch your stored data. To undo a replacement, put the old files back and restart the app.

## Using another directory or filename

If you'd like to use another directory or different filenames, set [`JWT_ACCESS_PRIVATE_KEY_PATH`](environment-variables.md#jwt_access_private_key_path) and [`JWT_REFRESH_PRIVATE_KEY_PATH`](environment-variables.md#jwt_refresh_private_key_path) in `.env` to the full paths inside the app container. The app runs as user 65532, so that user needs to be able to read both files, and the app only takes ownership of files under `/data`. Double-check both paths, since a path that points to a missing file gets a newly generated key rather than an error.

:::example
To use `access.pem` and `refresh.pem` in `/data/signing-keys`, set:

```dotenv
JWT_ACCESS_PRIVATE_KEY_PATH=/data/signing-keys/access.pem
JWT_REFRESH_PRIVATE_KEY_PATH=/data/signing-keys/refresh.pem
```
:::

## Verifying JWT signatures

The app exposes its public keys as a JSON Web Key Set (JWKS) at `/api/auth/.well-known/jwks.json`. Gateways and reverse proxies that support JWT verification can use these keys to verify JWT signatures before forwarding requests to the application. For details on how to configure this, please refer to the documentation of the gateway or reverse proxy that you are using.

Some verifiers find the keys through a discovery document instead, and require each token's issuer to equal the one in that document exactly. To publish the document, set [`JWT_ISSUER`](environment-variables.md#jwt_issuer) to the public address of the app's `/auth` routes, such as `https://lumina.example.com/api/auth` behind the bundled web server. The app then serves the document at that address followed by `/.well-known/openid-configuration`, to any caller, with no access token needed. It names the issuer, the address of the key set and the RS256 algorithm. An address without a trailing slash is the safer choice, since some verifiers join paths without allowing for one.

Point the verifier's issuer at that same value, and make it require the audience `access`. The app's other tokens, such as the refresh token and sign-up confirmation links, carry the same issuer, and only the audience tells them apart from an access token. Changing the issuer signs everyone out.

### Changing the access key

A gateway that caches the key set can keep an old copy for a while, two hours in some cases. If you swap the access key in one go, the gateway refuses every token the new key signs until it fetches the key set again. To avoid that, publish the new key before the app signs with it, using a second access key. The app lists the second key in the key set and accepts tokens it signed, but never signs with it.

1. Create the new key, give it an identifier no other key uses, and set it as the second key with [`JWT_ACCESS_SECOND_PRIVATE_KEY_PATH`](environment-variables.md#jwt_access_second_private_key_path) and [`JWT_ACCESS_SECOND_KID`](environment-variables.md#jwt_access_second_kid). Restart the app. Then wait at least as long as your gateway keeps the key set, counting from when the last copy of the app restarted.
2. Swap the keys. Point [`JWT_ACCESS_PRIVATE_KEY_PATH`](environment-variables.md#jwt_access_private_key_path) and [`JWT_ACCESS_KID`](environment-variables.md#jwt_access_kid) at the new key and its identifier, and the two second-key settings at the old key and its identifier. If you never set an identifier, the old one is `access-kid`. Restart the app. It now signs with the new key, and tokens the old key signed keep working.
3. Wait until the tokens the old key signed have expired, counting from when the last copy of the app restarted. Sign-up email links last 24 hours, the longest by default. Then remove both second-key settings and restart.

Check the paths before each restart. With the bundled image, a signing key path that points to a missing file gets a newly generated key, and no gateway has seen that key. A second key path that points to a missing file stops the app instead.

If the old key may have leaked, skip these steps and replace it at once, as [Replacing the keys later](#replacing-the-keys-later) describes, since the old key stays trusted for as long as it's the second key. Until your gateway fetches the key set again, it refuses the tokens the new key signs.