---
title: Auto-match
description: Let Lumina Finance fill in a new bank transaction's merchant, category and tags from how you filed similar ones before.
---

Auto-match fills in a new bank transaction's merchant, category and tags for you. It looks at how you filed similar bank transactions before and suggests the same values, so you don't pick "Blue Bottle" and "Coffee" by hand every week. You still review every transaction it fills in before the transaction reaches your ledger.

## Turning auto-match on

Auto-match works alongside import rules and follows the same setting. In <UiElement>Settings</UiElement>, open <UiElement>Import rules</UiElement> and choose how rules apply:

| Setting | What auto-match does |
|-|-|
| <UiElement>Apply rules myself</UiElement> | Nothing. New transactions wait with only what the bank sent. |
| <UiElement>Apply rules automatically</UiElement> | Fills in each new bank transaction that no import rule matches. |
| <UiElement>Apply rules and skip review</UiElement> | The same as <UiElement>Apply rules automatically</UiElement>. A transaction that auto-match fills in waits for your review, and only a transaction your rules fill in can skip review. |

Auto-match runs as new transactions arrive from your bank. It also runs when you choose <UiElement>Apply rules</UiElement> in <UiElement>Waiting for review</UiElement>, so transactions already waiting get filled in too.

## Import rules come first

Your import rules always win. When a rule matches a transaction, the transaction gets only what the rule sets, and auto-match leaves it alone, even if the rule leaves the category or tags empty. Auto-match fills in only the transactions none of your rules matches.

If you want a shop filed the same way every time, whatever auto-match would suggest, write an import rule for it.

## Before auto-match starts

Auto-match needs enough of your own history to learn from. It starts once you've filed 50 imported transactions, meaning bank transactions you've added to your ledger with a merchant and a category. Until then, a line above the transactions in <UiElement>Waiting for review</UiElement> reads "Auto-match starts once you've filed 50 imported transactions." The line goes away once auto-match starts.

## What auto-match learns from

Auto-match learns only from bank transactions you've added to your own ledger. It doesn't learn from transactions you entered by hand or imported from a file, or from transfers between your accounts.

It compares the bank's own description of each new transaction with the descriptions of your past ones, and gives extra weight to transactions from the same account and with a similar amount. It looks at your most recent 5,000 bank transactions.

## What gets filled in

Auto-match judges the merchant, the category and each tag on its own. It fills one in only when your closest past transactions agree on it. When they disagree, it leaves that field empty for you to choose. So a transaction might arrive with a category but no merchant, or with a merchant and no tags.

When the closest past transactions agree on a merchant but not on a category, auto-match uses that merchant's default category, if the merchant has one.

Open a transaction in <UiElement>Waiting for review</UiElement> to see what auto-match filled in. Each field it filled says "Matched from your past transactions" underneath. Change anything that's wrong, then choose <UiElement>Add to ledger</UiElement>.

:::tip[Corrections teach auto-match]
Auto-match learns from your transactions as they are now. If you change a past transaction's category, later matches follow your correction.
:::
