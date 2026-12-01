---
title: Exporting a long history
description: Choose a date range for the export of all your data, and cap how many rows one export may carry.
---

Settings has an Export all data item that downloads everything a person owns as one ZIP of CSV files. It opens a dialogue first, with Export all ticked and the From and To dates greyed out at the first and last day of your data. Leaving it ticked exports all time. Unticking it unlocks the dates, and either can be left empty to run from the first day or up to the last.

## What a date range keeps

A date range keeps only the rows that sit on a day: transactions, budget periods and bank items. Everything else, such as accounts, categories, merchants and the profile, is in every file, so each file of a history split into ranges stands on its own. A refund whose original expense falls outside the range is kept, and names no expense. A bank item the bank gave no day is kept in every range.

The file is named for the range: `lumina-finance-export-2024-01-01-to-2024-12-31.zip`, or `-from-` or `-until-` followed by the one date given. An export of all time is named for the day it was made.

## Capping the size of one export

By default there is no cap, and every range is served however long the history. The stock image sets none. A ceiling in rows is set with `set_export_ceilings`, once, before the app serves its first request:

```python
from app.extension import set_export_ceilings

set_export_ceilings(full_export_rows=500_000, csv_export_rows=100_000)
```

`full_export_rows` caps the export of all data, counting the transactions, budget periods and dated bank items its range keeps. `csv_export_rows` caps the transactions CSV export from the Transactions page, counting the transactions its filters match. Leave one out to leave that export uncapped. A value below 1 is refused when you set it. Exporting only the transactions someone has ticked is never capped, since they chose each one.

An export over its ceiling is refused before anything downloads. The message says "This export is too large" and, where one helps, the latest end date that fits from the chosen start, such as "please choose an end date of Jun 14, 2014 or earlier, or a shorter range". The dialogue stays open with that message beside Export, so the person can shorten the range and try again. The page writes that date in the person's own date format. A client calling the API gets the sentence as `detail` and the date as `export_too_large.latest_end`, in `YYYY-MM-DD` form or null when no end date helps. A history longer than the ceiling is exported as several ranges, one after another, each in its own file.
