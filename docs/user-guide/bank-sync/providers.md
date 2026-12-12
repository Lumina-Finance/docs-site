---
title: Providers
sidebar_position: 5
description: What to set up with each bank sync provider, and what to paste into the app to connect it.
---

A provider connects to your banks and shares your transactions with apps you allow. Because you sign in to your banks through the provider, Lumina Finance never sees your bank login. Each section on this page covers one provider, with how to set it up and what to paste into the app. They're all still marked <UiElement>Beta</UiElement> in the app, and whoever runs your server decides which ones you can use.

<GuideCards
  cards={[
    {title: 'SimpleFIN', to: '#simplefin', note: 'A setup token. Up to 12 months of history.'},
    {title: 'Lunch Flow', to: '#lunch-flow', note: 'An API key. Up to 3 months of history.'},
    {title: 'Akahu', to: '#akahu', note: 'Two tokens from a personal app. Up to 24 months of history.'},
    {title: 'Pluggy', to: '#pluggy', note: 'Brazilian banks. Two keys and an ID for each bank. Up to 12 months of history.'},
    {title: 'Enable Banking', to: '#enable-banking', note: 'European banks, one per connection. Up to 24 months of history.'},
  ]}
/>

These are the most each provider allows, and some banks keep less history than that. Once you've connected a provider, [link your accounts](connecting-and-linking.md#linking-an-account).

## SimpleFIN {#simplefin}

1. Please add your banks on SimpleFIN Bridge and create a setup token there. SimpleFIN Bridge's help explains how.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>SimpleFIN</UiElement> and paste the whole token.

A setup token only works once, so please create it right before you paste it. After that, any banks you add on SimpleFIN Bridge later show up on the same connection.

## Lunch Flow {#lunch-flow}

1. Please connect your banks in Lunch Flow, then add an API destination there to get an API key. Lunch Flow's help explains how.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Lunch Flow</UiElement> and paste the whole key.

Banks you connect in Lunch Flow later show up on the same connection.

## Akahu {#akahu}

1. Please create a personal app on my.akahu.nz and connect your banks to it. Akahu's help explains how.
2. Copy the personal app's app ID token and user access token.
3. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Akahu</UiElement> and paste both tokens.

Banks you connect to the personal app later show up on the same connection.

## Pluggy {#pluggy}

Pluggy calls each bank you connect an item, and each item has its own ID.

1. Please create an application on pluggy.ai and connect your banks to it. Pluggy's help explains how.
2. Copy the application's client ID and client secret, and the item ID of each bank you want to sync.
3. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Pluggy</UiElement>.
4. Paste the client ID and client secret, then the item IDs separated by commas.

A connection only covers the item IDs you give it, so if you connect another bank to your application later, please add a new connection with that bank's item ID.

## Enable Banking {#enable-banking}

Each Enable Banking connection covers one bank, and you sign in at the bank itself.

1. Please register a production application with Enable Banking and download its private key as a `.pem` file. Enable Banking's help explains how.
2. Add the address shown in the app's connection dialogue to your application's redirect URLs. Your bank sends you back to that address after you sign in.
3. In Enable Banking, link the accounts you want to your application. While the application is in restricted mode, it can only reach those accounts.
4. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Enable Banking</UiElement>.
5. Paste the application ID and the private key, or drop the `.pem` file onto the key's field.
6. Enter the bank's country as a two-letter code, such as FI or DE, and the bank's name as Enable Banking lists it.
7. Choose <UiElement>Go to your bank</UiElement>, sign in and share your accounts.

Many banks only share older history for about an hour after you sign in, so please link your accounts right away. Since each connection covers one bank, please add a new connection for each of your other banks.
