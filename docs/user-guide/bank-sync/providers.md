---
title: Providers
sidebar_position: 5
description: What to set up with each bank sync provider, and what to paste into the app to connect it.
---

A provider connects to your banks and shares their transactions with apps that have your permission. Because the sign-in to your banks happens through the provider, Lumina Finance never sees your bank login.

<GuideCards
  cards={[
    {title: 'SimpleFIN', to: '#simplefin', note: 'A setup token. Up to 12 months of history.'},
    {title: 'Lunch Flow', to: '#lunch-flow', note: 'An API key. Up to 3 months of history.'},
    {title: 'Akahu', to: '#akahu', note: 'Two tokens from a personal app. Up to 24 months of history.'},
    {title: 'Pluggy', to: '#pluggy', note: 'Brazilian banks. Two keys and an ID for each bank. Up to 12 months of history.'},
    {title: 'Enable Banking', to: '#enable-banking', note: 'European banks, one per connection. Up to 24 months of history.'},
  ]}
/>

Each card shows the most history its provider allows, though some banks keep less than that. Once a provider is connected, the next step is to [link your accounts](connecting-and-linking.md#linking-an-account).

## SimpleFIN {#simplefin}

SimpleFIN connects through a setup token from SimpleFIN Bridge.

To connect SimpleFIN:

1. Add your banks on SimpleFIN Bridge and create a setup token there. SimpleFIN Bridge's help explains how.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>SimpleFIN</UiElement> and paste the whole token.

Banks added on SimpleFIN Bridge later show up on the same connection.

:::info[A setup token only works once]
Please create the token right before pasting it.
:::

## Lunch Flow {#lunch-flow}

Lunch Flow connects through an API key.

To connect Lunch Flow:

1. Connect your banks in Lunch Flow, then add an API destination there to get an API key. Lunch Flow's help explains how.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Lunch Flow</UiElement> and paste the whole key.

Banks connected in Lunch Flow later show up on the same connection.

## Akahu {#akahu}

Akahu connects through two tokens from a personal app.

To connect Akahu:

1. Create a personal app on my.akahu.nz and connect your banks to it. Akahu's help explains how.
2. Copy the personal app's app ID token and user access token.
3. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Akahu</UiElement> and paste both tokens.

Banks connected to the personal app later show up on the same connection.

## Pluggy {#pluggy}

Pluggy calls each connected bank an item, and each item has its own ID.

To connect Pluggy:

1. Create an application on pluggy.ai and connect your banks to it. Pluggy's help explains how.
2. Copy the application's client ID and client secret, and the item ID of each bank to sync.
3. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Pluggy</UiElement>.
4. Paste the client ID and client secret, then the item IDs separated by commas.

A connection only covers the item IDs it was given, so for a bank connected to the application later, please add a new connection with that bank's item ID.

## Enable Banking {#enable-banking}

Each Enable Banking connection covers one bank, and the sign-in happens at your bank itself.

:::warning[Link your accounts right after signing in]
Many banks only share older history for a short time after the sign-in, so linking your accounts as soon as the connection is made brings in the most history.
:::

To connect Enable Banking:

1. Register a production application with Enable Banking and download its private key as a `.pem` file. Enable Banking's help explains how.
2. Add the address shown in the app's connection dialogue to the application's redirect URLs. The bank sends the browser back to that address after the sign-in.
3. In Enable Banking, link the accounts that should sync to the application. While the application is in restricted mode, it can only reach those accounts.
4. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Enable Banking</UiElement>.
5. Paste the application ID and the private key, or drop the `.pem` file onto the key's field.
6. Enter the bank's country as a two-letter code, such as FI or DE, and the bank's name as Enable Banking lists it.
7. Choose <UiElement>Go to your bank</UiElement>, sign in and share your accounts.

Since each connection covers one bank, please add a new connection for each of your other banks.
