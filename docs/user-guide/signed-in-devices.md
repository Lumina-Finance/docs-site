---
title: Signed-in devices
description: See how many devices can stay signed in, sign out of all the others, and learn which security changes end other sessions.
---

Each browser or app you sign in on holds its own session. A session stays alive while you use it and ends after 30 days at the most, even if you keep using it.

## How many devices

An account can hold 10 live sessions. When you sign in on an 11th device, the app ends the session that was renewed longest ago to make room. That device asks you to sign in again the next time you open it.

## Signing out of the others

<UiElement>Sign out of all other devices</UiElement> sits under <UiElement>Other devices</UiElement> in <UiPath>Settings → Security</UiPath>. It signs out everywhere else your account is signed in, and you stay signed in on this browser. Please confirm it's you in the <UiElement>Confirm it's you</UiElement> dialogue, then choose <UiElement>Sign out</UiElement>. The dialogue warns that every other browser and app will need to sign in again. The app confirms with "Signed out of all other devices".

To confirm it's you, the app asks for a password or a linked sign-in provider. An account with neither, such as one that signs in only with a passkey, has no way to confirm. The button is greyed out and says "Confirming it's you needs a password or a linked sign-in provider this server offers".

## What else ends sessions

Some changes to your security sign out your other devices on their own, so a device that held the old setting doesn't stay signed in. Your current browser stays signed in for these:

- You change your password, or set one for the first time.
- You turn on two-factor sign-in.
- You add or remove a passkey.
- You unlink a sign-in provider.

These sign out every device, including this one:

- You [confirm a new email address](changing-your-email.md).
- You reset a forgotten password.
- You [delete your profile](deleting-your-profile.md).
- You run out of attempts at the <UiElement>Confirm it's you</UiElement> step. Before that, the dialogue counts down with "You have 2 attempts remaining." and says "You've been signed out everywhere." when the last one is used.

## Passkeys and sign-in providers

An account can hold up to 20 passkeys. At the limit, adding another says "You've reached the limit of 20 passkeys". When you add a passkey to an account that already has recovery codes, <UiElement>Passkey added</UiElement> says your existing recovery codes also cover it, so there are no new codes to save. Otherwise the app shows a fresh set of recovery codes to save.

<UiElement>Sign-in providers</UiElement> lists the ways to sign in that your server offers, each with <UiElement>Link</UiElement> or <UiElement>Unlink</UiElement>. A provider you linked that the server stopped offering shows "No longer offered by this server", and <UiElement>Unlink</UiElement> stays beside it.
