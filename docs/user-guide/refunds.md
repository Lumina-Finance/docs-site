---
title: Refunds
description: Record money you got back for an expense, link it to the expense, and follow how much is left to refund.
---

A refund is a transaction of money coming in that you link to the expense it gives back. The transaction window shows the expense and its refunds together as one chain, so you can see how much came back and how much is left.

## Recording a refund

On an expense, please choose <UiElement>Refund</UiElement> in the transaction window. The button is for money that went out in an expense category. It is greyed out with a reason in two cases:

- "This expense is already fully refunded" when nothing is left to refund.
- "You have no account in" the expense's currency "to hold this refund". A refund goes to an account in the same currency as the expense.

## Linking a refund you already have

You can also link two transactions you recorded on their own.

- On the expense, the <UiElement>Refunds</UiElement> section has <UiElement>Link an existing refund</UiElement>.
- On the money that came in, the <UiElement>Refund of</UiElement> section has <UiElement>Link to an expense</UiElement>.

Only money that came in can be a refund, and a transfer can't be one. A transaction that already refunds an expense can't refund another. If nothing fits, the section says why, for example "No expense has room for this refund." The picker greys out candidates that can't be linked and counts them, such as "2 can't be linked".

<UiElement>Unlink</UiElement> beside a row takes a link off again. A link you have added but not saved shows <UiElement>Unsaved</UiElement> in a dashed border, and it is made when you save the transaction.

## Reading the chain

The chain lists the expense, then each refund from the oldest to the newest. A badge over the refunds says <UiElement>Partly refunded</UiElement> or <UiElement>Refunded in full</UiElement>, and the foot of the chain shows <UiElement>Left to refund</UiElement>.

:::example[Two refunds for one purchase]
You paid 120.00 CAD for a jacket and returned it in two parts. The first 50.00 CAD arrives, and the expense reads <UiElement>Partly refunded</UiElement> with 70.00 CAD <UiElement>Left to refund</UiElement>. The second, 70.00 CAD, leaves nothing to refund, so the badge reads <UiElement>Refunded in full</UiElement> and <UiElement>Refund</UiElement> is greyed out.
:::

## Deleting a linked transaction

When you delete a transaction that is linked to others, the dialogue says how many and offers "Also delete the" linked transactions. The box starts unticked, so deleting one transaction alone leaves the others in place and removes only the link.
