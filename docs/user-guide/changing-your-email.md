---
title: Changing your email
description: Change the email address you sign in with, confirm it from the new address, and see what happens to your signed-in devices.
---

The email address on your account is the one you sign in with. You change it in <UiPath>Settings → Security</UiPath>, and the change takes effect only once you open a link sent to the new address. Until then, you sign in with the old one.

## Asking for the change

1. Please type the new address in the <UiElement>Email</UiElement> field of <UiElement>Email and password</UiElement>.
2. Please choose <UiElement>Save</UiElement>.
3. Please confirm it's you. The <UiElement>Confirm it's you</UiElement> dialogue asks for your <UiElement>Current password</UiElement>. If you use a second factor, please choose <UiElement>Continue</UiElement> and confirm that too. Please choose <UiElement>Send email</UiElement> to finish.

An account with no password confirms it with a linked sign-in provider instead. The <UiElement>Confirm it's you</UiElement> dialogue lists your providers when you have several. Please choose one, and the app sends you there and back. An account with neither a password nor a linked provider has no way to confirm, and <UiElement>Save</UiElement> says "Confirming it's you needs a password or a linked sign-in provider this server offers".

The app then says "We've sent a confirmation email to" the new address. The address in the field stays as it was until you use the link.

<UiElement>Save</UiElement> is greyed out with a reason while the address isn't shaped like one, and says "Enter a valid email address to save". It is also greyed out while a new password is typed, and says "Save the email and the password changes one at a time". Please save one change, then the other.

## Confirming from the new address

The link in the email opens <UiElement>Confirm your new email</UiElement>. The link itself changes nothing, so a mail program that previews links can't use it up. Please choose <UiElement>Confirm email</UiElement> to make the change.

- The link works for 15 minutes.
- Each request replaces the one before, so only the newest link works.
- The link works whether or not you are signed in.
- The page says "Link not valid" when the link is spent or has expired, or when the address is unavailable.

The app doesn't say whether another account already uses an address. A request for such an address looks the same as any other, and no email comes. If no email arrives, please check the address and try a different one.

### What the change ends

When you confirm, the app signs you out of every device, this browser included. Please sign in again with the new address. The old address gets a short email that says the account's address has changed. It has no link to act on.

## How often you can ask

The app limits how many changes an account can request within a day and within a month. When you reach a limit, <UiElement>Save</UiElement> is greyed out and the reason reads "You can change your email address again on" followed by a day. If you ask for the address you already have, the app refuses with "This is already your email address."

:::tip[Keep the old address a little longer]
Your old address stays your sign-in until the new one is confirmed. If the email doesn't arrive, you can still sign in the usual way.
:::
