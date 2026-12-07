---
title: Exporting a long history
description: Choose a date range for the export of all your data, and see how a long history is served.
---

Settings has an Export all data item that downloads everything a person owns as one ZIP of CSV files. It opens a dialogue first, with Export all ticked and the From and To dates greyed out at the first and last day of your data. Leaving it ticked exports all time. Unticking it unlocks the dates, and either can be left empty to run from the first day or up to the last.

## What a date range keeps

A date range keeps only the rows that sit on a day: transactions, budget periods and bank items. Everything else, such as accounts, categories, merchants and the profile, is in every file, so each file of a history split into ranges stands on its own. A refund whose original expense falls outside the range is kept, and names no expense. A bank item the bank gave no day is kept in every range.

The file is named for the range: `lumina-finance-export-2024-01-01-to-2024-12-31.zip`, or `-from-` or `-until-` followed by the one date given. An export of all time is named for the day it was made.

## Long histories

The app sets no cap on the size of an export, so every range is served however long the history. An export reaches the browser in parts, and the browser joins them into one file. Each part is its own request, so your reverse proxy has to pass the export headers on, as [Setting the instance URL](getting-started.md#setting-the-instance-url) explains.
