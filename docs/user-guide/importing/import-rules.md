---
title: Import rules
sidebar_position: 1
description: Fill in the merchant, category and tags of new transactions with rules you write once, and let auto-match handle the rest.
---

Import rules fill in a transaction's merchant, category and tags as it comes in, so there's no need to pick "Costco" and "Groceries" every time. They work on both imported files and new [bank transactions](../bank-sync/index.md), and when no rule matches a bank transaction, auto-match fills it in based on how your similar transactions were filed.

<GuideFlow
  steps={[
    {title: 'A transaction comes in', note: 'From a file or from the bank.'},
    {title: 'The rules check it', note: 'From the top of the list down.'},
    {title: 'Details are filled in', note: 'Merchant, category and tags.'},
    {title: 'Auto-match fills the rest', note: 'Based on similar transactions.'},
  ]}
/>

## Creating a rule

A rule pairs what a transaction needs to match with the details to fill in.

<GuideClip
  name="import-rule"
  dark
  label="Creating an import rule: naming it, adding a description condition and choosing the merchant and category it sets"
  caption="Walkthrough of creating a rule that files Golden Pantry under Groceries."
/>

To create a rule:

1. Open <UiPath>Settings → Import rules</UiPath> and choose <UiElement>Create rule</UiElement>.
2. Give the rule a name.
3. Under <UiElement>When</UiElement>, add what a transaction needs to match, such as a description that contains "costco".
4. Under <UiElement>Then</UiElement>, choose the merchant, category and any tags to set.
5. Choose <UiElement>Create rule</UiElement>.

## Order matters

Rules are checked from the top of the list down, so a transaction gets its merchant and category from the first matching rule that sets them. Tags work differently, and a transaction gets the tags from every rule that matches. To change the order, drag a rule by its handle.

:::example[Example: two rules for one shop]
For example, a rule called "Large Costco trips" might set the category "Home" for Costco purchases of $200.00 or more, while a rule below it, "Costco", sets the merchant "Costco" and the category "Groceries". A $250.00 Costco purchase goes under "Home", and an $80.00 Costco purchase goes under "Groceries". Both get the merchant "Costco" from the second rule, since "Large Costco trips" doesn't set a merchant.
:::

## When rules apply

<UiElement>When rules apply</UiElement>, at the top of <UiPath>Settings → Import rules</UiPath>, has three options:

- <UiElement>Apply rules myself</UiElement>. Nothing is filled in automatically, and imports wait for review.
- <UiElement>Apply rules automatically</UiElement>. Rules and auto-match fill in each transaction as it comes in, and bank transactions still wait for [review](../bank-sync/reviewing-transactions.md).
- <UiElement>Apply rules and skip review</UiElement>. Rules and auto-match fill in each transaction as it comes in, and a new bank transaction goes straight to your ledger if your rules gave it a merchant and a category.

Whichever option is set, a change to a rule leaves transactions already waiting for review as they were, but <UiElement>Reapply updated rules</UiElement> above those transactions fills them in again with the new rule.

## Auto-match {#matching-from-your-past-transactions}

Auto-match fills in a new bank transaction's merchant, category and tags based on how similar bank transactions were filed. It starts working once your ledger holds 50 bank transactions, and it only fills in a detail when the closest matches agree on it. Only a rule can let a transaction skip [review](../bank-sync/reviewing-transactions.md), though, so a transaction filled in by auto-match alone always waits there.

:::tip[A rule keeps a shop filed the same way every time]
Rules always come first, so for a shop that should be filed the same way every time, a rule makes sure of it.
:::
