---
title: Import rules
sidebar_position: 1
description: Set a merchant, a category and tags on imported transactions with rules you write once, and let auto-match fill in the rest.
---

Import rules fill in a transaction's merchant, category and tags as it arrives, so you don't pick "Costco" and "Groceries" by hand every time. They work on the files you import and on new bank transactions. Where no rule matches a bank transaction, auto-match fills it in from how you filed similar ones.

<GuideFlow
  steps={[
    {title: 'A transaction arrives', note: 'From a file or from your bank.'},
    {title: 'Your rules check it', note: 'From the top of the list down.'},
    {title: 'Fields are filled in', note: 'Merchant, category and tags.'},
    {title: 'Auto-match fills the rest', note: 'From how you filed similar ones.'},
  ]}
/>

## Creating a rule

1. Please open <UiPath>Settings → Import rules</UiPath> and choose <UiElement>Create rule</UiElement>.
2. Give the rule a name.
3. Under <UiElement>When</UiElement>, add the conditions a transaction must meet, such as a description that contains "costco".
4. Under <UiElement>Then</UiElement>, choose the merchant, the category and any tags the rule sets.
5. Choose <UiElement>Create rule</UiElement>.

<GuideClip
  name="import-rule"
  dark
  label="Creating an import rule: naming it, adding a description condition and choosing the merchant and category it sets"
  caption="Creating a rule that files Golden Pantry under Groceries."
/>

## Order matters

Rules run from the top of the list down. A transaction takes its merchant and its category from the first matching rule that sets each one, and it collects the tags of every rule that matches. Drag a rule by its grip to move it.

:::example[Two rules for one shop]
"Large Costco trips" sets the category "Home" for Costco purchases of $200.00 or more. Below it, "Costco" sets the merchant "Costco" and the category "Groceries". A $250.00 Costco purchase is filed under "Home", and an $80.00 one under "Groceries". Both get the merchant "Costco".
:::

## When rules apply

<UiElement>When rules apply</UiElement>, at the top of <UiPath>Settings → Import rules</UiPath>, has three choices:

- <UiElement>Apply rules myself</UiElement>. Nothing is filled in on its own, and imports wait for your review.
- <UiElement>Apply rules automatically</UiElement>. Rules and auto-match fill in each transaction as it arrives, and bank transactions still wait for your review.
- <UiElement>Apply rules and skip review</UiElement>. The same, and a new bank transaction that your rules gave both a merchant and a category goes straight to your ledger.

After you change a rule, <UiElement>Reapply updated rules</UiElement> above the waiting items fills them in again.

## Auto-match {#matching-from-your-past-transactions}

Auto-match fills in a new bank transaction's merchant, category and tags from how you filed similar bank transactions before. It starts once you have added 50 bank transactions to your ledger, and it fills in a field only when your closest past matches agree on it.

Your rules always come first, so please write a rule for a shop you want filed the same way every time. A transaction that only auto-match filled in always waits for your review.
