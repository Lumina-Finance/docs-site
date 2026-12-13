---
title: Single sign-on
description: Configure an OpenID Connect provider for your Lumina Finance instance.
---

Single sign-on lets you use an existing identity provider to sign in to Lumina Finance. This page explains how to connect an OpenID Connect (OIDC) provider to your instance.

## Registering the app with your provider {#register-lf-with-the-provider}

Before you begin, make sure your [instance's URL](instance-url.md) is set correctly and opens in your browser. The app uses this address to bring you back from the provider after you sign in.

To get started, first register the app as an OIDC client with your provider, using your instance's address followed by `/auth/oidc/callback` as the redirect URI.

:::example
For an instance at `https://lumina-finance.example.com`, the redirect URI is `https://lumina-finance.example.com/auth/oidc/callback`.
:::

## Configuring the provider {#configure-lf}

Once it's registered as a client, add the provider's values to your `.env` file. Setting [`OIDC_GENERIC_CLIENT_ID`](environment-variables.md#oidc_generic_client_id) turns SSO on, so add `OIDC_GENERIC_ISSUER`, `OIDC_GENERIC_CLIENT_SECRET` and `APP_URL` at the same time.

```dotenv
APP_URL=https://lumina-finance.example.com
OIDC_GENERIC_ISSUER=https://identity.example.com
OIDC_GENERIC_CLIENT_ID=replace-with-your-client-id
OIDC_GENERIC_CLIENT_SECRET='replace-with-your-client-secret'
OIDC_GENERIC_DISPLAY_NAME='Single sign-on'
OIDC_GENERIC_SCOPES='openid email profile'
OIDC_REQUIRE_VERIFIED_EMAIL=true
```

:::warning[Check the logs if the app won't start]
If an SSO setting is missing or invalid, the app won't start. Please run `docker compose logs app` to see which setting needs to be fixed.
:::

### Setting the provider name and scopes

`OIDC_GENERIC_DISPLAY_NAME` sets the provider's name on the sign-in button. If you use the name of a common identity provider, the button shows its logo next to the name.

The scopes, defined in `OIDC_GENERIC_SCOPES`, tell the provider what information the app requests. The default, `openid email profile`, requests your email address and profile information alongside the required `openid` scope.

You can remove `profile` if you'd rather not share your name, and enter it on the sign-up form instead. Keep `openid` and `email`, though. The app won't start without `openid`, and it needs an email address from your provider to create an account or link one. Most providers only send the email address when `email` is requested, so without it, new sign-ups and new links fail, although people who have already linked their account can still sign in.

### Provider addresses on another host {#endpoint-hosts}

If your provider serves some of its addresses from a host other than your issuer's, please add each of those hosts to `OIDC_GENERIC_ENDPOINT_HOSTS`, separated by commas, and then recreate the app:

```dotenv
OIDC_GENERIC_ENDPOINT_HOSTS=auth.example.com,keys.example.com
```

### Requiring a verified email address

By default, the app requires the provider to confirm that your email address is verified before it can create a user account through single sign-on. Some identity providers may not verify email addresses, or may not tell the app that they're verified. If new sign-ups show <UiElement>Sign-in failed</UiElement> with "Identity provider did not verify the email address", set [`OIDC_REQUIRE_VERIFIED_EMAIL`](environment-variables.md#oidc_require_verified_email) to `false`.

## Existing accounts

The app never links a provider sign-in to an existing account automatically, even when the email addresses match. If someone who already has an account signs in through the provider for the first time and the provider has verified their email address, they'll see <UiElement>Account already exists</UiElement> instead. An address the provider hasn't verified is never matched against accounts, so it gets the same result as a new address.

To use the provider from then on, they sign in with their password, go to <UiPath>Settings → Security</UiPath>, choose <UiElement>Link</UiElement> next to the provider under <UiElement>Sign-in providers</UiElement>, and complete any MFA steps as required.

The email address your provider gives the app must match the account's email address. If the addresses differ, the link is refused with "The identity provider's email address must match your account's email address" and nothing is linked.

## Changing the provider's issuer {#changing-the-issuer}

If you change `OIDC_GENERIC_ISSUER`, for example to move to a different identity provider, you'll need to link your account to the provider again. Please sign in with your password or passkey, then link the provider from <UiPath>Settings → Security</UiPath>. If your account has no password or passkey, please select <UiElement>Forgot password?</UiElement> on the login page to set a password first.

## Closing registration {#closing-registration}

Anyone who can sign in to your provider can create an account in the app. If you'd rather nobody new signs up, you can [close registration](closing-registration.md). Closing registration stops sign-ups through both your provider and the sign-up form, but accounts already linked to your provider will still sign in with it.
