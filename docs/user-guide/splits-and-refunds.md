---
title: Splits and refunds
sidebar_position: 4
description: Divide one transaction across several categories, and link a refund to the purchase it paid back.
---

Some purchases don't fit in one category, and some money comes back later. A split divides one transaction into parts, each with its own category. A refund link ties money you got back to the purchase it came from, so you can see how much of that purchase is still unrefunded.

## Splitting a transaction {#splitting-a-transaction}

Split a transaction when one payment covers more than one kind of spending, such as a supermarket trip with groceries and household goods.

<GuideClip
  name="review-split"
  label="Adding a bank item to the ledger, then opening it, choosing Split and giving each part a category and an amount until nothing is left to split"
  caption="Adding an item from review, then splitting it into two parts."
/>

1. Please open the transaction and choose <UiElement>Split</UiElement> at the top of the window.
2. Give each part a category and an amount. To add another part, choose <UiElement>Add part</UiElement>.
3. Keep going until the line under the parts shows nothing left to split.
4. Choose <UiElement>Save</UiElement>.

Each part shows as its own row in the transaction list, and budgets and insights count each part in its own category. The account's balance doesn't change, since it's still one payment. Every part shares the transaction's merchant, but you can open a part to give it its own notes and tags.

If <UiElement>Split</UiElement> is greyed out, hover over it or tap it to see why. A bank transaction waiting for review needs to be added to your ledger first.

To turn the parts back into one transaction, open it, choose <UiElement>Remove split</UiElement> and save.

:::example[A supermarket trip]
You spend $96.40 at Golden Pantry, $71.15 of it on food and $25.25 on cleaning supplies. You split it into $71.15 under "Groceries" and $25.25 under "Household". Your groceries budget counts $71.15, and the account's balance still drops by $96.40.
:::

## Refunds {#refunds}

When you get money back for a purchase, link the refund to that purchase. The purchase then shows <UiElement>Partly refunded</UiElement> or <UiElement>Refunded in full</UiElement>, and its window lists every refund against it. A purchase can have several refunds, up to its full amount.

### Adding a refund {#adding-a-refund}

If you enter transactions yourself, add the refund from the purchase:

1. Please open the purchase and choose <UiElement>Refund</UiElement> at the top of the window.
2. Check the amount and the date. The form starts with what's left to refund, today's date, and the purchase's merchant and category.
3. Choose <UiElement>Save</UiElement>.

On an account linked to your bank, the refund comes from the bank, so please link it once you've added it to your ledger.

### Linking a refund that's already in your ledger {#linking-a-refund}

A refund from your bank or from an imported file is already in your ledger, so you link it to the purchase:

1. Please open the purchase and choose <UiElement>Link an existing refund</UiElement>. From the refund, choose <UiElement>Link to an expense</UiElement> instead.
2. Pick the matching transaction. The likeliest matches are at the top.
3. Choose <UiElement>Save</UiElement>.

To undo a link, open either transaction, choose the unlink icon next to the other one, and save.

### How refunds count {#how-refunds-count}

The link itself doesn't change any balance, budget or insight. The refund counts like any money coming in, in its own category. When it's in the same category as the purchase, it reduces that category's spending.

:::example[Returning part of an order]
You pay $180.00 at Northwind Outfitters for a jacket and a pair of boots, filed under "Clothing". A week later you return the boots, and $60.00 comes back to your card. You link the $60.00 to the purchase. The purchase now shows <UiElement>Partly refunded</UiElement> with $120.00 left to refund. Your clothing spending for the month is $120.00.
:::

## Splits and refunds together

A refund links to one part of a split, not to the whole transaction. If you return something from a split purchase, please link the refund to the part it belongs to.

A refund can't be split, and neither can a purchase with refunds linked to it. To split a purchase that has refunds, please unlink them first, split the purchase, then link each refund to its part.
