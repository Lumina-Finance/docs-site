---
title: Splits and refunds
sidebar_position: 4
description: Split one purchase across categories, and link a refund to the purchase it came from.
---

Some purchases don't fit in one category, and sometimes money comes back after it's spent. A split handles the first by dividing one transaction into parts, each with its own category. A refund link handles the second by tying the money that came back to the purchase it came from, so the purchase shows how much of it is still unrefunded.

## Splitting a transaction {#splitting-a-transaction}

Split a transaction when one payment covers more than one kind of spending, such as a supermarket trip with groceries and toiletries.

<GuideClip
  name="review-split"
  dark
  label="Opening a $120.61 Golden Pantry purchase, choosing Split, giving $96.49 to Groceries and the remaining $24.12 to Personal Care, then saving"
  caption="Walkthrough of splitting a supermarket trip into groceries and personal care."
/>

To split a transaction:

1. Open the transaction and choose <UiElement>Split</UiElement> at the top of the window.
2. Give each part a category and an amount. To add another part, choose <UiElement>Add part</UiElement>.
3. Keep going until the line under the parts shows nothing left to split.
4. Choose <UiElement>Save</UiElement>.

Each part shows as its own row in the transaction list, and budgets and insights count each part in its own category. The account's balance will still stay the same, because the purchase is still one payment. Every part shares the transaction's merchant, but opening a part gives it its own notes and tags.

If <UiElement>Split</UiElement> is greyed out, hover over it or tap it to see why. For example, a bank transaction waiting for review needs to be [added to the ledger](bank-sync/reviewing-transactions.md#adding-a-new-transaction) before it can be split.

To turn the parts back into one transaction, open it, choose <UiElement>Remove split</UiElement> and save.

:::example[Example: splitting a supermarket trip]
For example, a $120.61 trip to Golden Pantry might spend $96.49 on food and $24.12 on toiletries. A split then puts $96.49 under "Groceries" and $24.12 under "Personal Care". The groceries budget counts $96.49, and the account's balance still drops by $120.61.
:::

## Refunds {#refunds}

When money comes back for a purchase, link the refund to that purchase. The purchase then shows <UiElement>Partly refunded</UiElement> or <UiElement>Refunded in full</UiElement>, and its window lists every refund against it. A purchase can have several refunds, as long as together they don't go over its full amount.

### Adding a refund {#adding-a-refund}

To add a refund to a purchase entered by hand:

1. Open the purchase and choose <UiElement>Refund</UiElement> at the top of the window.
2. Check the amount and the date. The form starts with what's left to refund, today's date, and the purchase's merchant and category.
3. Choose <UiElement>Save</UiElement>.

:::tip[On a linked account, link the bank's refund instead]
On an account [linked to its bank](bank-sync/index.md), the refund comes in with the other bank transactions, so please [link it](#linking-a-refund) once it's in the ledger.
:::

### Linking a refund that's already in the ledger {#linking-a-refund}

A refund from the bank or from an imported file is already in the ledger, so instead of adding it again, link it to the purchase.

<GuideClip
  name="refund-link"
  dark
  label="Opening an $89.49 Shopporium purchase, choosing Link an existing refund, picking the $34.50 Shopporium return under Likely matches, choosing Link and saving, then reopening the purchase to show Partly refunded"
  caption="Walkthrough of linking a $34.50 return to the purchase it came from."
/>

To link a refund that's already in the ledger:

1. Open the purchase and choose <UiElement>Link an existing refund</UiElement>. From the refund, choose <UiElement>Link to an expense</UiElement> instead.
2. Pick the matching transaction and choose <UiElement>Link</UiElement>.
3. Choose <UiElement>Save</UiElement>.

To undo a link, open either transaction, choose the unlink icon next to the other transaction, and save.

### How refunds count {#how-refunds-count}

Every balance, budget and insight will still stay the same after the link, because the refund already counts like any money coming in, in its own category. When the refund is in the same category as the purchase, the refund reduces that category's spending.

:::example[Example: returning part of an order]
For example, an $89.49 order at Shopporium might buy a desk lamp and a bookshelf, filed under "Shopping". Two days later the bookshelf goes back, and $34.50 comes back to the card, also under "Shopping". Once the $34.50 is linked, the purchase shows <UiElement>Partly refunded</UiElement> with $54.99 left to refund, and the month's shopping spending goes down by $34.50.
:::

## Splits and refunds together

A refund links to one part of a split, not to the whole transaction. For a return from a split purchase, please link the refund to the part it belongs to.

A refund can't be split, and neither can a purchase with refunds linked to it. To split a purchase that has refunds, please unlink the refunds first, split the purchase, then link each refund to its part.
