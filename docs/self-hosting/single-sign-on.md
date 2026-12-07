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

:::warning[Incomplete SSO settings stop the app from starting]
Once `OIDC_GENERIC_CLIENT_ID` is set, the app checks the rest of the SSO settings when it starts. If the issuer, client secret or `APP_URL` is missing, the issuer doesn't use `https://`, the scopes don't include `openid`, or `OIDC_GENERIC_ENDPOINT_HOSTS` lists anything but plain hostnames, it won't start. Check the logs with `docker compose logs app` to see which setting needs fixing.
:::

:::example

```dotenv
APP_URL=https://lumina-finance.example.com
OIDC_GENERIC_ISSUER=https://identity.example.com
OIDC_GENERIC_CLIENT_ID=replace-with-your-client-id
OIDC_GENERIC_CLIENT_SECRET='replace-with-your-client-secret'
OIDC_GENERIC_DISPLAY_NAME='Single sign-on'
OIDC_GENERIC_SCOPES='openid email profile'
OIDC_REQUIRE_VERIFIED_EMAIL=true
```
:::

### Setting the provider name and scopes

`OIDC_GENERIC_DISPLAY_NAME` sets the provider's name on the sign-in button. When the name matches Authelia, Authentik, Casdoor, Kanidm, Keycloak, Pocket ID, Rauthy or Zitadel, the button also shows that app's logo. The logos come with the app, so showing one makes no request to another site.

The scopes, defined in `OIDC_GENERIC_SCOPES`, tell the provider what information the app requests. The default, `openid email profile`, requests your email address and profile information alongside the required `openid` scope.

You can remove `profile` if you'd rather not share your name, and enter it on the sign-up form instead. Keep `openid` and `email`, though. The app won't start without `openid`, and it needs an email address from your provider to create an account or link one. Most providers only send the email address when `email` is requested, so without it, new sign-ups and new links fail, although people who have already linked their account can still sign in.

### Provider addresses on another host {#endpoint-hosts}

The app reads the provider's sign-in, token, key and user information addresses from its discovery document. It only uses addresses on the issuer's own host. If your provider publishes one of them on another host, add that host to `OIDC_GENERIC_ENDPOINT_HOSTS` as a plain hostname, without `https://`, a port or a path. Separate several with commas:

```dotenv
OIDC_GENERIC_ENDPOINT_HOSTS=auth.example.com,keys.example.com
```

Without it, the app refuses the provider, sign-in fails and the logs name the address and its host. Recreate the app after adding the host.

### Requiring a verified email address

By default, the app requires the provider to confirm that your email address is verified before it sends the link that creates a user account through single sign-on. Some self-hosted providers may not verify email addresses, or may not report them as verified. If new sign-ups show <UiElement>Sign-in failed</UiElement> with "Identity provider did not verify the email address", set [`OIDC_REQUIRE_VERIFIED_EMAIL`](environment-variables.md#oidc_require_verified_email) to `false`.

With the setting off, someone with an account at your provider can type any email address as their own, and the app will email a link to that address. The account is created only when the address's owner opens the link and signs in with that same provider account, so someone who types an address they don't own gets no account. The address's owner gets emails they can ignore, up to the [daily limit of sign-up emails](email.md#signup-confirmation).

One risk remains with the setting off. If someone can get the address's owner signed in at the provider with their own provider account, opening the link creates an account that person can sign in to.

## Creating an account {#creating-an-account}

Once single sign-on is on, the login and sign-up pages show a button for the provider below their form. When someone without an account uses it, the app confirms their email address before it creates the account:

1. They choose the provider's button and sign in at the provider.
2. The app asks for their name, base currency and timezone. They select <UiElement>Create account</UiElement>, and the app shows <UiElement>Check your email to finish creating your account</UiElement>.
3. They open the link in the email. The app shows <UiElement>Thanks for confirming your email</UiElement> and takes them to the provider, where they sign in with the same account again. The app then creates their account and signs them in.

Nothing exists until the last step, so someone who leaves at any point before it has no account. The link works for 24 hours and can also be opened in a browser that's signed in to another account. If someone signs in with a different account at the provider that has no account here, the app asks them to continue with the account they signed up with.

The app sends this email the same way it sends [sign-up confirmation emails](email.md#signup-confirmation), so [email delivery](email.md#configure-smtp) must work before anyone can create an account through the provider. The same daily limit applies, and an address that already has an account is sent nothing.

## Existing accounts

The app never links a provider sign-in to an existing account automatically, even when the email addresses match. If someone who already has an account signs in through the provider for the first time and the provider has verified their email address, they'll see <UiElement>Account already exists</UiElement> instead. An address the provider hasn't verified is never matched against accounts, so it gets the same result as a new address.

To use the provider from then on, they sign in with their password, go to <UiPath>Settings → Security</UiPath>, choose <UiElement>Link</UiElement> next to the provider under <UiElement>Sign-in providers</UiElement>, and complete any MFA steps as required.

The email address the provider reports must match the account's email address. If the addresses differ, the link is refused with "The identity provider's email address must match your account's email address" and nothing is linked.

## Changing the provider's issuer {#changing-the-issuer}

If you change `OIDC_GENERIC_ISSUER`, for example to move to a different identity provider, accounts linked under the old issuer no longer sign in through the provider's button. Changing the client ID, client secret, display name or scopes keeps every link.

After the change, each person signs in another way and links the provider again from <UiPath>Settings → Security</UiPath>. Someone whose account has no password or passkey first selects <UiElement>Forgot password?</UiElement> on the login page, which sets a password and removes the account's old links. If you change the issuer back, links from before the change sign in again, except on accounts that reset their password in between.

## Removing the provider {#removing-the-provider}

When you remove the provider, switch it off or change its issuer, the app signs out everyone who signed in through it the next time the server starts. Sessions started with a password or a passkey stay signed in. If you offer the provider again, its people can sign in through it again.

## Closing registration {#closing-registration}

Anyone who can sign in to your provider and open the confirmation email sent to the address it reports can create an account in the app. [Closing registration](closing-registration.md) stops that as well as the sign-up form. People whose accounts already have the provider linked keep signing in with it, and anyone with an account can still link it from their security settings.
