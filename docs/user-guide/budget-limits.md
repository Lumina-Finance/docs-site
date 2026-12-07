---
title: Budget limits
description: How many budgets you can keep, how many categories a budget tracks, and how far back a recurring budget can start.
---

Budgets have three limits. Each one is checked when you create or change a budget, and the app says why when you reach it.

| Limit | What the app says |
|-|-|
| 100 budgets | "You can keep up to 100 budgets. Please delete one to add another." on <UiElement>New budget</UiElement> |
| 100 categories in one budget | "A budget can track up to 100 categories. Please untick one to pick another." in the category picker |
| 1,200 periods in one budget | "A budget can go back at most 1,200 periods." with the earliest start date you can choose |

Archived budgets count toward the 100.

## How far back a budget can start

A recurring budget has a period for each repeat from its start date to today. A weekly budget that starts in 1990 would have more than 1,200 periods, so the app asks for a later date. The message names the earliest date that keeps the budget within the limit, such as "Please choose a date on or after" that date.

A recurring budget that already holds 1,200 periods keeps going. Each new period removes the oldest one, without a notice.

A one-off budget can be switched to recurring only when its periods back to its start stay within 1,200. Otherwise the repeat is held off, and the reason reads "This budget can't repeat: a budget can go back at most 1,200 periods."

:::example[Weekly and monthly budgets]
A weekly budget reaches 1,200 periods after about 23 years, so a start date in 1990 is too early today. A monthly budget needs 100 years to get there, so the limit rarely matters for it.
:::

## Moving budgets over from another app

A migration from <UiElement>Firefly III</UiElement> or <UiElement>Actual Budget</UiElement> counts toward the same limits. When the budgets you picked would pass 100, the page says how many you can still select, and it asks you to unselect the rest before you migrate.
