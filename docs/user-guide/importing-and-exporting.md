---
title: Importing and exporting
description: Bring in files you already have, move over from another app, undo an import, and download your data as CSV files.
---

You can bring transactions in from files, move a whole history over from another app, and take your data out as CSV files. This page covers what each of them does with your data, so the numbers you see afterwards hold no surprises.

## Importing files

<UiElement>Import</UiElement> on <UiElement>Transactions</UiElement>, and on an account's page, opens <UiElement>Import transactions</UiElement>. It reads these kinds of file:

| Source | Used for |
|-|-|
| <UiElement>CSV</UiElement> | A spreadsheet export from your bank |
| <UiElement>OFX/QFX</UiElement> | A bank or credit card statement |
| <UiElement>Quicken 3.0 (QIF)</UiElement> | A Quicken 3.0 file (in beta) |

Before you add a file, a <UiElement>What to expect</UiElement> card says what the import does with that kind of file. <UiElement>Figures will differ</UiElement> names the one thing that can make your balance disagree with your bank's, <UiElement>Left behind</UiElement> lists what the import doesn't read, and a collapsed group lists what arrives in a different form. Please read the card before you commit, because it differs for each source.

:::example[A statement and a QIF file]
You import last month's OFX statement. This month's statement starts a week before the first one ended, and you import it too. The import lists the transactions your account already holds and skips them, so the overlap isn't counted twice.

A QIF file has no transaction IDs, so the same overlap would add those transactions again. If that happens, please choose <UiElement>Undo import</UiElement> and import a file that doesn't overlap.
:::

### Committing an import

When the preview looks right, please choose <UiElement>Commit import</UiElement>. The import first uploads your files, then saves them. The server does the saving, so a large import finishes even when it takes a while. The screen says "Your import is being added to your ledger, and nothing is saved until it finishes."

- While your files upload, <UiElement>Stop import</UiElement> gives the import up. Once saving starts, the import lands whole or not at all, and the button goes away.
- If the save ends with no answer, the screen says "Save interrupted". Please choose <UiElement>Try again</UiElement> and stay on the import page. Nothing is added twice while you stay. If you leave, please check your transactions before you import again.
- Afterwards, <UiElement>Review skipped rows</UiElement> lists the rows the import left out, with a reason for each.

A note can hold up to 500 characters. An import keeps a row whose note is longer and cuts the note to its first 500 characters. The preview lists those rows under "rows worth a look" with the note's length, and the summary afterwards says how many notes were cut.

With <UiElement>Apply rules myself</UiElement> chosen, an imported file waits in <UiElement>Waiting for review</UiElement> instead of going to your ledger. [Import rules](import-rules.md#when-rules-apply) explains the choice.

### Undoing an import

After an import, a card shows the last one with <UiElement>Undo import</UiElement> and the time it can be undone until. You can undo only the last import, within 24 hours, and only while nothing else has changed your data. The button asks "Undo this import?" and says what it deletes: the transactions, and any accounts, categories, merchants, tags and budgets the import created. After an undo, your files and answers are back on the page, so you can change them and import again.

## Moving over from another app

<UiElement>Migrate</UiElement> in the settings menu opens <UiElement>Migrate your data</UiElement> for <UiElement>Firefly III</UiElement> and <UiElement>Actual Budget</UiElement>, both in beta. A migration moves a whole history, including budgets, so it has a page of its own and doesn't appear on the import page. It also has its own undo, so <UiElement>Undo migration</UiElement> never offers to undo a CSV import.

Both migrations convert some of your data into another form, such as a transfer that becomes two transactions. The <UiElement>What to expect</UiElement> card lists each conversion and what stays behind. Please read it first.

## Exporting your transactions

On <UiElement>Transactions</UiElement>, the export button saves a CSV file named `lumina-finance-transactions-` and the day. It follows what the list shows:

- <UiElement>Export all</UiElement> saves every transaction, after asking "Download all your transactions?" and <UiElement>Download all</UiElement>.
- <UiElement>Export filtered</UiElement> saves what your search and filters keep.
- <UiElement>Export selected</UiElement> saves the transactions you ticked. Items waiting for review aren't in your ledger yet, so they aren't exported.

## Exporting all your data

<UiElement>Export all data</UiElement> in the settings menu downloads everything you own as one ZIP file of CSV files. The ZIP holds a file for your profile, accounts, transactions, categories, merchants, tags, budgets, budget categories, budget periods, tax-advantaged categories and their limits, saved Insights ranges, bank connections, bank links, bank items and imports. No password or bank credential is in it. Text that would run as a formula in a spreadsheet starts with an apostrophe, so it shows as written.

The dialogue opens with <UiElement>Export all</UiElement> ticked and the <UiElement>From</UiElement> and <UiElement>To</UiElement> dates greyed out at the first and last day of your data. To download part of your history, please untick <UiElement>Export all</UiElement> and choose your own dates. Either date can stay empty. A range limits only the transactions, budget periods and bank items that have a date. Everything else is in every file, so each file of a long history stands on its own. A range's file is named `lumina-finance-export-` followed by its dates.

While the export runs, the dialogue shows its progress, the time left and <UiElement>Cancel export</UiElement>, and asks you to keep the page open until the file saves. <UiElement>Cancel export</UiElement> and Escape stop the export without a file. The file arrives in parts, so a long history needs no long wait on one request. If your data changes during the export, the export stops without a file and says "Your data changed during the export, so the export stopped without a file. Please export again." If it takes too long, the message suggests a shorter date range.
