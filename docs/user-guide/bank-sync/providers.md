---
title: Providers
sidebar_position: 5
description: What to set up with each bank sync provider, and what to paste into the app to connect it.
---

A provider connects to your banks and shares their transactions with the apps you allow. You sign in to your banks with the provider, so Lumina Finance never sees your bank login. Each section below covers what to set up with one provider and what to paste into the app. The app marks every provider as <UiElement>Beta</UiElement>, and whoever runs your server decides which ones you see.

<GuideCards
  cards={[
    {title: 'SimpleFIN', to: '#simplefin', note: 'A setup token. Up to 12 months of history.'},
    {title: 'Lunch Flow', to: '#lunch-flow', note: 'An API key. Up to 3 months of history.'},
    {title: 'Akahu', to: '#akahu', note: 'Two tokens from a personal app. Up to 24 months of history.'},
    {title: 'Pluggy', to: '#pluggy', note: 'Brazilian banks. Two keys and an ID for each bank. Up to 12 months of history.'},
    {title: 'Enable Banking', to: '#enable-banking', note: 'European banks, one per connection. Up to 24 months of history.'},
  ]}
/>

Some banks keep less history than their provider allows. Once a connection is in place, [link your accounts](connecting-and-linking.md#linking-an-account) to it.

## SimpleFIN {#simplefin}

1. Please add your banks on SimpleFIN Bridge and create a setup token there. SimpleFIN Bridge's own help explains how.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>SimpleFIN</UiElement> and paste the whole token.

A setup token works only once, so please create it when you are ready to paste it. Banks you add on SimpleFIN Bridge later appear on the same connection.

## Lunch Flow {#lunch-flow}

1. Please connect your banks in Lunch Flow and add an API destination there to get an API key. Lunch Flow's own help explains how.
2. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Lunch Flow</UiElement> and paste the whole key.

Banks you connect in Lunch Flow later appear on the same connection.

## Akahu {#akahu}

1. Please create a personal app on my.akahu.nz and connect your banks to it. Akahu's own help explains how.
2. Copy the personal app's app ID token and its user access token.
3. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement>, pick <UiElement>Akahu</UiElement> and paste both tokens.

Banks you connect to the personal app later appear on the same connection.

## Pluggy {#pluggy}

Pluggy calls each bank you connect an item, and gives each item an ID.

1. Please create an application on pluggy.ai and connect your banks to it. Pluggy's own help explains how.
2. Copy the application's client ID and client secret, and the item ID of each bank you want.
3. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Pluggy</UiElement>.
4. Paste the client ID and the client secret, and list the item IDs separated by commas.

A connection covers only the item IDs you give it. For a bank you connect to your application later, please add another connection with that bank's item ID.

## Enable Banking {#enable-banking}

Each Enable Banking connection covers one bank, and you sign in at the bank itself.

1. Please register a production application with Enable Banking and download its private key as a `.pem` file. Enable Banking's own help explains how.
2. Add the address the app shows in the connection dialogue to your application's redirect URLs. Your bank sends you back to that address after you sign in.
3. Link the accounts you want on your application in Enable Banking. Until Enable Banking lifts its restricted mode, the application reaches only those accounts.
4. Open <UiPath>Settings → Bank connections</UiPath>, choose <UiElement>Add a connection</UiElement> and pick <UiElement>Enable Banking</UiElement>.
5. Paste the application ID and the private key, or drop the `.pem` file onto the key's field.
6. Enter the bank's country as a two-letter code, such as FI or DE, and the bank's name as Enable Banking lists it.
7. Choose <UiElement>Go to your bank</UiElement>, sign in and share your accounts.

Many banks share a long history only for about an hour after you sign in, so please link your accounts soon afterwards. For another bank, please add another connection.
