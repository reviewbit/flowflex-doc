---
description: "Say which items of a list field you mean, with one short sentence, a sort and optional filters, in segments, broadcasts and flows."
---

# Choose items from a list

A [list field](fields.md#list-fields) can hold many items per contact, such as a customer's orders, a patient's appointments or a parent's children. Wherever you use a list, in a segment, a broadcast variable or a flow step, you tell FlowFlex which item you mean. You do it the same way everywhere: a short sentence that picks one item, and filters that decide which items count.

For example, Bluebell Goods keeps an `Orders` list on each customer, with the item fields `Order ID` (Text), `Product` (Text), `Amount` (Number), `Order date` (Date) and `Payment status` (Text). To remind each customer about their oldest unpaid order, it fills its template from the item picked by this rule:

> Choose the **First** item sort by **Order date, oldest first**, where `Payment status` **is** `Unpaid`

## The sentence: which item

When you pick a list where one item is needed, you see a sentence of pills:

> Choose the **\[First ▾]** item sort by **\[Order date, newest first ▾]**

* **Which item:** click the first pill and choose **First**, **Last** or **Specific**. For **Specific**, type a position from 1 to 500: the pill then reads **3rd**, for example. If a contact has fewer matching items than that, their last matching item is used.
* **Sort by:** the items are put in order before one is taken, so taking one item always needs a sort. Click the pill, point to an item field, and choose a direction:
  * Text fields: **A to Z** or **Z to A**
  * Number fields: **Lowest first** or **Highest first**
  * Date fields: **Oldest first** or **Newest first**

  Clicking the field itself uses its usual direction: newest first for a date, A to Z or lowest first otherwise.

A new rule starts sorted by the list's first date field, newest first. A list without a date field starts sorted by its first item field, A to Z. If the sort pill reads **Choose a sort** in red, pick one before you save.

In a flow's **Save audience** step, which updates or removes items, the first pill also offers **Every**: it reads **Choose Every item** and needs no sort.

## Filters: which items count

Filters keep only the items you care about before one is picked. Click **Filter** at the end of the sentence, or under it, to open **Filter items**. When you close it, a short summary shows what you chose, such as **Where Payment status is Unpaid**. Click the summary to change it.

Each filter is an item field, an operator and a value:

| Field type | Operators |
| ---------- | --------- |
| Text | **is**, **is not**, **contains**, **does not contain**, **starts with**, **ends with**, **is empty**, **has any value** |
| Number | **=**, **!=**, **>**, **<**, **>=**, **<=**, **is empty**, **has any value** |
| Date | **is**, **is not**, **before**, **after**, **on or before**, **on or after**, **is empty**, **has any value** |

Good to know:

* Text filters ignore capital letters: `Unpaid` matches `unpaid`.
* **on or before** and **on or after** include the day itself. **before** and **after** don't.
* **is empty** and **has any value** take no value.
* **is not**, **does not contain** and **!=** also match items where that field is blank.
* The value box follows the field: a number field takes only numbers, and a date field opens a date picker.
* A filter row without a field or value is removed when you close the popup.

In a flow, a filter value can also be a variable, such as the amount from the trigger. A number filter must then hold a number when the step runs.

### Filter groups

Click **+ Filter** to add another filter. With two or more, choose **Match** **All** (an item must match every filter) or **Any** (one is enough).

For a rule that mixes "and" and "or", click **+ Filter group**. Each group, **Filter group 1**, **Filter group 2** and so on, has its own **Match** **All** or **Any** once it holds two or more filters, and the top row reads **Match** **All** or **Any** **of these filter groups**. To remove a group, click its **×**.

For example, Bluebell Goods wants unpaid orders that are either large or placed before December:

* **Filter group 1**: `Payment status` **is** `Unpaid`
* **Filter group 2**, **Match Any**: `Amount` **>** `5000`, `Order date` **on or before** `30 Nov 2026`
* Top row: **Match All of these filter groups**

The summary reads: Where Payment status is Unpaid and (Amount > 5000 or Order date on or before 30 Nov 2026).

| Limit | Value |
| ----- | ----- |
| Filters, in all groups together | 10 |
| Filter groups | 3 |
| Position for **Specific** | 1 to 500 |
| Items per contact, per list | 500 |

## Where you use it

### Segments

A segment condition on a list chooses how the items apply. See [Conditions on list fields](segments.md#conditions-on-list-fields).

* **Any item:** the contact has at least one item that matches the filters. Filters are optional: with none, any item at all counts.
* **No item:** the contact has no item that matches the filters, including contacts with no items.
* **One item:** the sentence picks one item, such as "The **First** item sort by **Order date, newest first** must match", and the contact is in the segment only if that item matches the filters. It needs at least one filter.

### Broadcasts

A template variable can use an item field, such as `Orders` → `Amount`. The sentence and optional filters sit under the field you picked, and each variable has its own. Each contact gets one message, filled from the item the rule picks. If a contact has no matching item, the variable uses its fallback value, so always set one. See [Send a broadcast](../broadcasts/send-broadcast.md).

### Flows

* **Get audience** reads one item of a list into the flow. Its item fields become variables for the next steps, and they're empty when the contact has no matching item.
* **Save audience** can **Add item** (**Add or update item** on a list with an ID field), **Update item** or **Remove item**. To update or remove, the sentence and filters pick the items, and at least one filter is needed.

See [Audience actions](../flows/nodes/audience-actions.md).

## Questions

**Why did a contact get the fallback value?**
None of their items matched the filters, or they have no items in that list yet.

**The position I typed is higher than the number of items. What happens?**
The last matching item is used.

**Can I find items where a field is blank?**
Yes. Use **is empty** to find them, or **has any value** to skip them.

**Why does my rule ask for a sort?**
Taking the first, last or a specific item only makes sense once the items are in order. Pick the field that decides which item comes first, such as the order date.

## See also

* [Fields](fields.md#list-fields): create list fields and their item fields.
* [Segments](segments.md#conditions-on-list-fields): group contacts by their list items.
* [Send a broadcast](../broadcasts/send-broadcast.md): fill template variables from a list item.
* [Audience actions](../flows/nodes/audience-actions.md): read, add, update and remove items in a flow.
