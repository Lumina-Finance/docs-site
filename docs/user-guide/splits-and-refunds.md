---
title: Splits and refunds
sidebar_position: 4
description: Split one purchase across categories, and link a refund to the purchase it came from.
---

Some purchases don't fit in one category, and sometimes money comes back after you've spent it. A split handles the first by dividing one transaction into parts, each with its own category. A refund link handles the second by tying the money you got back to the purchase it came from, so you can see how much of that purchase is still unrefunded.

## Splitting a transaction {#splitting-a-transaction}

Split a transaction when one payment covers more than one kind of spending, such as a supermarket trip with groceries and toiletries.

<GuideClip
  name="review-split"
  dark
  label="Opening a $120.61 Golden Pantry purchase, choosing Split, giving $96.49 to Groceries and the remaining $24.12 to Personal Care, then saving"
  caption="This supermarket trip gets split into groceries and personal care."
/>

1. Please open the transaction and choose <UiElement>Split</UiElement> at the top of the window.
2. Give each part a category and an amount. To add another part, choose <UiElement>Add part</UiElement>.
3. Keep going until the line under the parts shows nothing left to split.
4. Choose <UiElement>Save</UiElement>.

Each part shows as its own row in the transaction list, and budgets and insights count each part in its own category. The account's balance stays the same, though, since it's still one payment. Every part shares the transaction's merchant, but you can open a part to give it its own notes and tags.

If <UiElement>Split</UiElement> is greyed out, hover over it or tap it to see why. For example, a bank transaction waiting for review needs to be [added to your ledger](bank-sync/reviewing-transactions.md#adding-a-new-transaction) before you can split it.

To turn the parts back into one transaction, open it, choose <UiElement>Remove split</UiElement> and save.

:::example[A supermarket trip]
You spend $120.61 at Golden Pantry, $96.49 of it on food and $24.12 on toiletries. You split it into $96.49 under "Groceries" and $24.12 under "Personal Care". Your groceries budget counts $96.49, and the account's balance still drops by $120.61.
:::

## Refunds {#refunds}

When you get money back for a purchase, link the refund to that purchase. The purchase then shows <UiElement>Partly refunded</UiElement> or <UiElement>Refunded in full</UiElement>, and its window lists every refund against it. A purchase can have several refunds, as long as together they don't go over its full amount.

### Adding a refund {#adding-a-refund}

If you enter transactions yourself, add the refund from the purchase:

1. Please open the purchase and choose <UiElement>Refund</UiElement> at the top of the window.
2. Check the amount and the date. The form starts with what's left to refund, today's date, and the purchase's merchant and category.
3. Choose <UiElement>Save</UiElement>.

:::note[On a linked account, link the bank's refund instead]
On an account [linked to your bank](bank-sync/index.md), the refund comes in with your other bank transactions, so please [link it](#linking-a-refund) once you've added it to your ledger.
:::

### Linking a refund that's already in your ledger {#linking-a-refund}

A refund from your bank or from an imported file is already in your ledger, so instead of adding it again, you link it to the purchase.

<GuideClip
  name="refund-link"
  dark
  label="Opening an $89.49 Shopporium purchase, choosing Link an existing refund, picking the $34.50 Shopporium return under Likely matches, choosing Link and saving, then reopening the purchase to show Partly refunded"
  caption="This $34.50 return gets linked to the purchase it came from."
/>

1. Please open the purchase and choose <UiElement>Link an existing refund</UiElement>. From the refund, choose <UiElement>Link to an expense</UiElement> instead.
2. Pick the matching transaction and choose <UiElement>Link</UiElement>.
3. Choose <UiElement>Save</UiElement>.

To undo a link, open either transaction, choose the unlink icon next to the other one, and save.

### How refunds count {#how-refunds-count}

The link itself doesn't change any balance, budget or insight. Instead, the refund counts like any money coming in, in its own category, so when it's in the same category as the purchase, it reduces that category's spending.

:::example[Returning part of an order]
You pay $89.49 at Shopporium for a desk lamp and a bookshelf, filed under "Shopping". Two days later you return the bookshelf, and $34.50 comes back to your card, also under "Shopping". You link the $34.50 to the purchase. The purchase now shows <UiElement>Partly refunded</UiElement> with $54.99 left to refund. Your shopping spending for the month goes down by $34.50.
:::

## Splits and refunds together

A refund links to one part of a split, not to the whole transaction. If you return something from a split purchase, please link the refund to the part it belongs to.

A refund can't be split, and neither can a purchase with refunds linked to it. To split a purchase that has refunds, please unlink them first, split the purchase, then link each refund to its part.
