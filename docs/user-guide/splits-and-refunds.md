---
title: Splits and refunds
sidebar_position: 4
description: Split one purchase across categories, and link a refund to the purchase it came from.
---

Some purchases don't fit in one category, and sometimes money comes back after a purchase. A split divides one transaction into parts, each with its own category. A refund link ties the money that came back to the purchase it came from, so the purchase shows how much of its amount is still unrefunded.

## Splitting a transaction {#splitting-a-transaction}

A split helps when one payment covers more than one kind of spending, such as a supermarket trip with groceries and toiletries.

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

Budgets and insights then count each part in its own category, but the account's balance will still stay the same, because the purchase is still one payment.

Every part shares the transaction's merchant, and opening a part gives it its own notes and tags.

If <UiElement>Split</UiElement> is greyed out, hovering over it or tapping it shows why. For example, a bank transaction waiting for review needs to be [added to your ledger](bank-sync/reviewing-transactions.md#adding-a-new-transaction) before it can be split.

To turn the parts back into one transaction, open it, choose <UiElement>Remove split</UiElement> and save.

:::example[Example: splitting a supermarket trip]
For example, a $120.61 trip to Golden Pantry might spend $96.49 on food and $24.12 on toiletries. A split then puts $96.49 under "Groceries" and $24.12 under "Personal Care". The groceries budget counts $96.49, and the account's balance still drops by $120.61.
:::

## Refunds {#refunds}

When money comes back for a purchase, linking the refund to that purchase keeps track of it. The purchase then shows <UiElement>Partly refunded</UiElement> or <UiElement>Refunded in full</UiElement>, and its window lists every refund against it. A purchase can have several refunds, as long as together they don't go over its full amount.

### Adding a refund {#adding-a-refund}

:::tip[On a linked account, link the bank's refund instead]
On an account [linked to your bank](bank-sync/index.md), the refund will come in with your other bank transactions, so please [link it](#linking-a-refund) once it's in your ledger.
:::

To add a refund that isn't in your ledger yet:

1. Open the purchase and choose <UiElement>Refund</UiElement> at the top of the window.
2. Enter the refund's amount and date as usual. The form starts with what's left to refund, today's date, and the purchase's merchant and category.
3. Choose <UiElement>Save</UiElement>.

### Linking a refund that's already in your ledger {#linking-a-refund}

A refund from your bank or from an imported file is already in your ledger, so linking it to the purchase avoids adding it a second time.

<GuideClip
  name="refund-link"
  dark
  label="Opening an $89.49 Shopporium purchase, choosing Link an existing refund, picking the $34.50 Shopporium return under Likely matches, choosing Link and saving, then reopening the purchase to show Partly refunded"
  caption="Walkthrough of linking a $34.50 return to the purchase it came from."
/>

To link the refund:

1. Open the purchase and choose <UiElement>Link an existing refund</UiElement>. From the refund, choose <UiElement>Link to an expense</UiElement> instead.
2. Pick the matching transaction and choose <UiElement>Link</UiElement>.
3. Choose <UiElement>Save</UiElement>.

To undo a link, open either transaction, choose the unlink icon next to the other transaction, and save.

### How refunds count {#how-refunds-count}

A refund counts like any money coming in, in its own category. When the refund shares the purchase's category, it lowers that category's spending as soon as it's in your ledger. The link itself will still leave every balance, budget and insight as it was, and only adds the refund to the purchase's record.

:::example[Example: returning part of an order]
For example, an $89.49 order at Shopporium might buy a desk lamp and a bookshelf, filed under "Shopping". If the bookshelf goes back two days later, $34.50 will come back to the card under "Shopping", like the purchase. The month's shopping spending will drop by $34.50 right away, and once the $34.50 is linked, the purchase will show <UiElement>Partly refunded</UiElement> with $54.99 left to refund.
:::

## Splits and refunds together

A refund links to one part of a split, not to the whole transaction, so the return joins the part it belongs to.

A refund can't be split, and neither can a purchase with refunds linked to it, because each link joins one whole refund to one purchase or one part of it. To split a purchase that has refunds, please unlink the refunds first, split the purchase, then link each refund to its part.
