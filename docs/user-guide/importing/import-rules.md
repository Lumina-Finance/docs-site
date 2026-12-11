---
title: Import rules
sidebar_position: 1
description: Set a merchant, a category and tags on imported transactions with rules you write once, and choose when the rules apply.
---

Import rules automatically assign a merchant, category and tags to matching transactions so you don't have to pick "Costco" and "Groceries" by hand every time. Rules run on both imported files and new bank transactions, and you can manage them in <UiPath>Settings → Import rules</UiPath>.

<GuideFlow
  caption="Your When rules apply setting decides whether the app does this on its own."
  steps={[
    {icon: 'file', title: 'A transaction arrives', note: 'From a file you import or from a linked bank account.'},
    {icon: 'funnel', title: 'Your rules check it', note: 'Conditions on the description, the amount, the account and more.'},
    {icon: 'tag', title: 'A rule fills in fields', note: 'A merchant, a category and tags, in the order your rules run.'},
    {icon: 'sparkle', title: 'Auto-match fills the rest', note: 'Where no rule matches, it follows how you filed similar transactions.'},
  ]}
/>

## Creating a rule

Please choose <UiElement>Create rule</UiElement>. A rule has three parts.

- <UiElement>Name</UiElement> is up to 100 characters, and each rule needs a name no other rule has. Capital letters don't make a name different.
- <UiElement>When</UiElement> holds the conditions a transaction must meet. Please choose whether <UiElement>All</UiElement> or <UiElement>Any</UiElement> of them must match, then use <UiElement>Add condition</UiElement>.
- <UiElement>Then</UiElement> holds what the rule sets: <UiElement>Set merchant</UiElement>, <UiElement>Set category</UiElement> and <UiElement>Add tags</UiElement>. A rule needs at least one of the three. A merchant that has a default category brings that category along, and you can change it.

A condition compares one thing about the transaction:

| Condition | How it compares |
|-|-|
| <UiElement>Description</UiElement> | "contains", "doesn't contain", "is", "isn't", "starts with" or "ends with" the text you type, up to 200 characters |
| <UiElement>Note</UiElement> | The same, for the note |
| <UiElement>Amount</UiElement> | "is", "is at least" or "is at most" an amount in one currency |
| <UiElement>Direction</UiElement> | "is" <UiElement>Money in</UiElement> or <UiElement>Money out</UiElement> |
| <UiElement>Account</UiElement> | "is" or "isn't" one of your accounts |

Text comparisons ignore capital letters and extra spaces. <UiElement>Amount</UiElement> compares the size of the amount, so "is at least 200.00" matches money in and money out alike. It matches only transactions in the currency you choose. For a file row, the description is the merchant name the file gives. For a bank transaction, it is the description the bank sends.

<UiElement>Add group</UiElement> adds a set of conditions with its own <UiElement>All</UiElement> or <UiElement>Any</UiElement>. A group lets one rule ask for all of some conditions and any of others, such as money out at either of two shops. All your rules together can hold up to 100 conditions. When your rules hold that many, <UiElement>Create rule</UiElement> is greyed out with the reason.

A rule leaves transfers alone, and it can't set a transfer category.

## Order matters

Rules run from top to bottom. A transaction takes its merchant from the first matching rule that sets one, and its category from the first matching rule that sets one. Tags work cumulatively: every matching rule adds its tags, alongside any tags already in the imported file.

You can drag a rule by its grip, or open its actions menu and choose <UiElement>Move up</UiElement> or <UiElement>Move down</UiElement>. Please clear the search first, because rules can't be moved while the list is filtered.

:::example[Two rules for one shop]
You keep two rules, in this order.

1. "Large Costco trips" matches when <UiElement>Description</UiElement> contains "costco" and <UiElement>Amount</UiElement> is at least 200.00 CAD. It sets the category "Home".
2. "Costco" matches when <UiElement>Description</UiElement> contains "costco". It sets the merchant "Costco", the category "Groceries" and the tag "Warehouse".

A 250.00 CAD row from "COSTCO WHOLESALE #1234" matches both. The merchant comes from rule 2, because rule 1 sets none. The category is "Home", because rule 1 comes first. The tag is "Warehouse". An 80.00 CAD row matches only rule 2, so it is filed under "Groceries".
:::

You can't delete a merchant, category or tag while a rule uses it. The app names the rule and asks you to choose another record to take its place first.

## What happens in an import

When you import a CSV, OFX/QFX or Quicken 3.0 (QIF) file with <UiElement>Apply rules automatically</UiElement> or <UiElement>Apply rules and skip review</UiElement>, the preview lists each rule that changed rows, such as "The rule "Costco" changed 12 rows." The merchant matching step leaves out a merchant name when your rules set the merchant of all its rows. A rule's merchant and category replace the ones the file gave, and its tags join the file's. The rules run again when you choose <UiElement>Commit import</UiElement>, so a rule you change in between changes the result.

A bank transaction that a rule filled in says "Filled in by" and the rule's name under each field it set. A rule's category can only fill a bank transaction when its type fits the money. An expense category fits money out, and an income category fits money in. When it doesn't fit, the field stays empty and says why.

## When rules apply

<UiElement>When rules apply</UiElement> sits at the top of <UiPath>Settings → Import rules</UiPath>. It saves as soon as you choose an option, and the app confirms with "Import rules setting saved."

| Choice | What it does |
|-|-|
| <UiElement>Apply rules myself</UiElement> | Nothing is filled in on its own. Imported file rows and new bank transactions wait in <UiElement>Waiting for review</UiElement> with only what the file or the bank gave. |
| <UiElement>Apply rules automatically</UiElement> | Rules fill in each file row as it is imported and each bank transaction as it arrives. Bank transactions still wait for your review. |
| <UiElement>Apply rules and skip review</UiElement> | The same, and a new bank transaction that your rules gave both a merchant and a category goes straight to your ledger. |

With <UiElement>Apply rules myself</UiElement>, an imported file lands in <UiElement>Waiting for review</UiElement> and not in your ledger, so nothing counts toward a balance until you add it. While some waiting items haven't been through your current rules, a line above the list says "Some items here haven't been through your current import rules." Please choose <UiElement>Apply rules</UiElement> to run your rules over them. In the CSV import, the category matching step also offers <UiElement>Leave for review</UiElement>, so a row can wait without a category.

With the other two choices, the line reads "Your import rules changed after these items arrived." once you have edited a rule since. Please choose <UiElement>Reapply updated rules</UiElement> to fill in the waiting items again. <UiElement>Approve all</UiElement> adds every waiting item that holds a merchant and a category to your ledger.

The skip-review choice applies only to a scheduled sync and to <UiElement>Sync now</UiElement>. A bank link's first import, a reconnection and a date range you ask for keep every transaction waiting, so you see what a new history brought. A transaction that only [auto-match](#matching-from-your-past-transactions) filled in always waits for your review. [Reviewing bank transactions](../bank-sync/reviewing-transactions.md) covers what you can do with the items that wait.

## Matching from your past transactions {#matching-from-your-past-transactions}

Auto-match pre-fills a new bank transaction's merchant, category and tags based on how you filed similar bank transactions in the past, saving you from picking "Blue Bottle" and "Coffee" every week. It follows your <UiElement>When rules apply</UiElement> setting: it stays off with <UiElement>Apply rules myself</UiElement>, and under the other two choices it fills in new bank transactions that don't match any rule. Your rules always take priority, so please write a rule if you want a specific shop filed the same way every time.

Auto-match needs enough of your own history to learn from. It starts once you've added 50 bank transactions to your ledger with a merchant and a category, and until then a line above <UiElement>Waiting for review</UiElement> says "Auto-match starts once you've filed 50 imported transactions." It compares the bank's description of a new transaction with your past ones, and it fills in a merchant, a category or a tag only when your closest matches agree on it. When they disagree, the field stays empty for you to choose. Auto-match never learns from transactions you entered by hand, imported from a file or split into parts, and it leaves the rows of an imported file to your rules.

A field that auto-match filled in says "Matched from your past transactions" underneath. You can change any value before you choose <UiElement>Add to ledger</UiElement>, and nothing reaches your ledger until you do. A transaction that auto-match filled in always waits for your review, even with <UiElement>Apply rules and skip review</UiElement>. <UiElement>Reapply updated rules</UiElement> runs auto-match again on the items already waiting. If you change a past transaction's category, later matches follow your correction.
