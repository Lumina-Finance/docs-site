---
title: Providers
sidebar_position: 5
description: What to set up with each bank sync provider, and what to paste into the app to connect it.
---

A provider connects to your banks and shares their transactions with the apps you allow, such as Lumina Finance. Because the sign-in to your banks happens through the provider, Lumina Finance never sees your bank login.

Each provider imports a different amount of history, but an import can't reach further back than your bank keeps, so some banks bring in less. Once a provider is connected, you can [link your accounts](connecting-and-linking.md#linking-an-account) to start importing.

:::info[Some of this page may only apply to self-hosted users]
Each server chooses which providers it offers, so some providers on this page may not show up under <UiPath>Settings → Bank connections</UiPath> in your app.
:::

## SimpleFIN {#simplefin}

SimpleFIN imports up to 12 months of history, and any banks added on SimpleFIN Bridge later will show up on the same connection.

:::tip[Create the token right before pasting it]
A setup token only works once, so an older token won't connect.
:::

To connect SimpleFIN:

1. Add your banks on SimpleFIN Bridge and create a setup token.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>SimpleFIN</UiElement> and paste the whole token.

## Lunch Flow {#lunch-flow}

Lunch Flow imports up to 3 months of history, and any banks connected in Lunch Flow later will show up on the same connection.

To connect Lunch Flow:

1. Connect your banks in Lunch Flow, then add an API destination to get an API key.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Lunch Flow</UiElement> and paste the whole key.

## Akahu {#akahu}

Akahu imports up to 24 months of history through a personal app, and any banks connected to that app later will show up on the same connection.

To connect Akahu:

1. Create a personal app on my.akahu.nz and connect your banks to it.
2. Copy the personal app's app ID token and user access token.
3. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Akahu</UiElement> and paste both tokens.

## Pluggy {#pluggy}

Pluggy connects to Brazilian banks and imports up to 12 months of history. Pluggy gives each connected bank its own ID, called an item ID, so a Pluggy connection only covers the banks whose item IDs were pasted into that connection.

To connect Pluggy:

1. Create an application on pluggy.ai and connect your banks to it.
2. Copy the application's client ID and client secret, and the item ID of each bank to sync.
3. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Pluggy</UiElement>.
4. Paste the client ID and client secret, then the item IDs separated by commas.

To sync a bank connected to the application later, please add a new connection with that bank's item ID.

## Enable Banking {#enable-banking}

Enable Banking connects to European banks and imports up to 24 months of history. Each connection covers a single bank, and the sign-in happens at your bank itself rather than on Enable Banking's site.

:::warning[Link your accounts right after signing in]
Many banks only share older history for a short time after the sign-in, so linking your accounts as soon as the connection is made brings in the most history.
:::

To connect Enable Banking:

1. Register a production application with Enable Banking and download its private key as a `.pem` file.
2. Add the address shown in the app's connection dialogue to the application's redirect URLs, so the bank can send you back to Lumina Finance after the sign-in.
3. In Enable Banking, link the accounts that should sync to the application, because an application in restricted mode can only reach linked accounts.
4. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Enable Banking</UiElement>.
5. Paste the application ID and the private key, or drop the `.pem` file onto the key's field.
6. Enter the bank's country as a two-letter code, such as FI or DE, and the bank's name as Enable Banking lists it.
7. Choose <UiElement>Go to your bank</UiElement>, sign in and share your accounts.

To sync another bank, please add a new connection for that bank.
