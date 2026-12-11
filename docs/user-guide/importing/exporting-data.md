---
title: Exporting your data
sidebar_position: 2
description: Choose a date range to export your data, and see how a long history is served.
---

In Settings, <UiElement>Export all data</UiElement> downloads everything you own as a ZIP archive of CSV files. Selecting it opens a dialogue with <UiElement>Export all</UiElement> ticked and the <UiElement>From</UiElement> and <UiElement>To</UiElement> fields greyed out at the first and last days of your data. Leave it ticked to export everything, or untick it to pick a date range (leaving either field empty exports from the very first day or up to the very last).

<GuideFacts
  items={[
    {label: 'Where', value: 'Settings, under Export all data'},
    {label: 'What you get', value: 'A ZIP archive of CSV files'},
    {label: 'How much', value: 'Everything you own, or the dates you choose'},
  ]}
/>

## What a date range keeps

Filtering by date affects only dated items: transactions, budget periods and bank items. Everything else (accounts, categories, merchants and your profile) is included in every export so that each range stands on its own. Refunds whose original expense falls outside the range are still included without naming the expense, and bank items with no date appear in every range.

Each archive is named for its range, such as `lumina-finance-export-2024-01-01-to-2024-12-31.zip`, or uses `-from-` or `-until-` when only one date is set. A full export is named for the day you created it.

## Long histories

The app sets no size limit on exports, so any range succeeds no matter how long your history is. Large exports stream to the browser in parts and are joined into one archive on your device. If an export stops without saving a file behind a reverse proxy, ask whoever runs your server to check the export headers in [Setting the instance URL](../../self-hosting/getting-started.md#setting-the-instance-url).
