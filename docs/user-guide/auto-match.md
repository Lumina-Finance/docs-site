---
title: Auto-match
description: Let Lumina Finance fill in a new bank transaction's merchant, category and tags from how you filed similar ones before.
---

Auto-match fills in a new bank transaction's merchant, category and tags for you. It looks at how you filed similar bank transactions before and suggests the same values, so you don't pick "Blue Bottle" and "Coffee" by hand every week. Nothing it fills in reaches your ledger until you add it, and you can change any value first.

## Turning auto-match on

Auto-match works alongside [import rules](import-rules.md) and follows the same setting. In <UiElement>Settings</UiElement>, open <UiElement>Import rules</UiElement> and choose how rules apply:

| Setting | What auto-match does |
|-|-|
| <UiElement>Apply rules myself</UiElement> | Nothing. New transactions wait with only what the bank sent. |
| <UiElement>Apply rules automatically</UiElement> | Fills in each new bank transaction that no import rule matches. |
| <UiElement>Apply rules and skip review</UiElement> | The same as <UiElement>Apply rules automatically</UiElement>. A transaction that auto-match fills in waits for your review, and only a transaction your rules gave both a merchant and a category can skip review. |

Auto-match runs as new transactions arrive from your bank. It also runs when you choose <UiElement>Reapply updated rules</UiElement> in <UiElement>Waiting for review</UiElement> after you change your import rules, so transactions already waiting get filled in too. The press replaces what the app filled in before. With <UiElement>Apply rules myself</UiElement> the choice reads <UiElement>Apply rules</UiElement> and runs your rules only.

Auto-match works on bank transactions from a linked account. It leaves the rows of an imported file to your rules.

## Import rules come first

Your import rules always win. When a rule matches a transaction, the transaction gets only what the rule sets, and auto-match leaves it alone, even if the rule leaves the category or tags empty. Auto-match fills in only the transactions none of your rules matches.

If you want a shop filed the same way every time, whatever auto-match would suggest, write an import rule for it.

## Before auto-match starts

Auto-match needs enough of your own history to learn from. It starts once you've filed 50 imported transactions, meaning bank transactions in your own personal accounts that you've added to your ledger with a merchant and a category. Transactions filed as transfers don't count. Until then, a line above the transactions in <UiElement>Waiting for review</UiElement> reads "Auto-match starts once you've filed 50 imported transactions." The line goes away once auto-match starts.

## What auto-match learns from

Auto-match learns only from bank transactions you've added to your own ledger. It doesn't learn from transactions you entered by hand or imported from a file, or from transfers between your accounts.

It compares the bank's own description of each new transaction with the descriptions of your past ones. It ignores case, punctuation and numbers, so a store number doesn't make two descriptions differ. For the category, it gives extra weight to past transactions from the same account and with a similar amount, and it compares only with past transactions that moved money the same way. It looks at your most recent 5,000 bank transactions.

## What gets filled in

Auto-match judges the merchant, the category and each tag on its own. It needs at least two past transactions that read alike, and it fills a value in only when your closest ones, up to five, all agree on it. When they disagree, it leaves that field empty for you to choose. So a transaction might arrive with a category but no merchant, or with a merchant and no tags.

- **Merchant.** The closest past transactions must all hold the same merchant.
- **Category.** The closest past transactions must all hold the same category, and the category must fit the transaction. An income category never goes on money out, and an expense category never goes on money in.
- **Tags.** Auto-match adds the tags that every one of the closest past transactions holds.

When the closest past transactions agree on a merchant but not on a category, auto-match uses that merchant's default category, if the merchant has one and it fits the transaction.

## Seeing what it filled in, and changing it

A waiting transaction shows the category and merchant that auto-match filled in, in place of "Uncategorized" and the bank's description. Open the transaction to see each field it filled. Each one says "Matched from your past transactions" underneath. Change anything that's wrong, then choose <UiElement>Add to ledger</UiElement>. The line goes away from a field once you change its value, and the form saves nothing until you add the transaction.

<UiElement>Approve all</UiElement> adds every waiting transaction that holds both a merchant and a category, auto-matched ones included. Please check what auto-match filled in before you press it. [Adding many at once](bank-sync/reviewing-transactions.md#approve-all) explains what the button adds.

:::tip[Corrections teach auto-match]
Auto-match learns from your transactions as they are now. If you change a past transaction's category, later matches follow your correction.
:::
