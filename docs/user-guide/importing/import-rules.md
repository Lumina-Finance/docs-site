---
title: Import rules
sidebar_position: 1
description: Fill in the merchant, category and tags of new transactions with rules you write once, and let auto-match handle the rest.
---

Import rules fill in a transaction's merchant, category and tags as it comes in, so you don't have to pick "Costco" and "Groceries" every time. They work on both files you import and new [bank transactions](../bank-sync/index.md), and when no rule matches a bank transaction, auto-match fills it in based on how you've filed similar ones.

<GuideFlow
  steps={[
    {title: 'A transaction comes in', note: 'From a file or from your bank.'},
    {title: 'Your rules check it', note: 'From the top of the list down.'},
    {title: 'Details are filled in', note: 'Merchant, category and tags.'},
    {title: 'Auto-match fills the rest', note: 'Based on similar transactions.'},
  ]}
/>

## Creating a rule

<GuideClip
  name="import-rule"
  dark
  label="Creating an import rule: naming it, adding a description condition and choosing the merchant and category it sets"
  caption="This rule files Golden Pantry under Groceries."
/>

1. Please open <UiPath>Settings → Import rules</UiPath> and choose <UiElement>Create rule</UiElement>.
2. Give the rule a name.
3. Under <UiElement>When</UiElement>, add what a transaction needs to match, such as a description that contains "costco".
4. Under <UiElement>Then</UiElement>, choose the merchant, category and any tags to set.
5. Choose <UiElement>Create rule</UiElement>.

## Order matters

Rules are checked from the top of the list down, so a transaction gets its merchant and category from the first matching rule that sets them. Tags work differently, and a transaction gets the tags from every rule that matches. To change the order, drag a rule by its handle.

:::example[Two rules for one shop]
"Large Costco trips" sets the category "Home" for Costco purchases of $200.00 or more. Below it, "Costco" sets the merchant "Costco" and the category "Groceries". A $250.00 Costco purchase goes under "Home", and an $80.00 one goes under "Groceries". Both get the merchant "Costco" from the second rule, since the first one doesn't set a merchant.
:::

## When rules apply

<UiElement>When rules apply</UiElement>, at the top of <UiPath>Settings → Import rules</UiPath>, has three options:

- <UiElement>Apply rules myself</UiElement>. Nothing is filled in automatically, and imports wait for your review.
- <UiElement>Apply rules automatically</UiElement>. Rules and auto-match fill in each transaction as it comes in, and bank transactions still wait for your [review](../bank-sync/reviewing-transactions.md).
- <UiElement>Apply rules and skip review</UiElement>. Rules and auto-match fill in each transaction as it comes in, and a new bank transaction goes straight to your ledger if your rules gave it a merchant and a category.

If you change a rule while transactions are waiting for review, choose <UiElement>Reapply updated rules</UiElement> above them to fill them in again.

## Auto-match {#matching-from-your-past-transactions}

Auto-match fills in a new bank transaction's merchant, category and tags based on how you've filed similar bank transactions. It starts working once you've added 50 bank transactions to your ledger, and it only fills in a detail when your closest matches agree on it.

A rule can also let a transaction skip review, but one filled in only by auto-match always waits for your review.

:::tip[Write a rule for shops you always file the same way]
Your rules always come first, so if you want a shop filed the same way every time, a rule makes sure of it.
:::
