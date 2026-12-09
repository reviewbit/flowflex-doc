---
description: "Manage the custom fields your contacts carry, and use list fields to keep many items, such as a customer's orders, a patient's appointments or a parent's children, on one contact."
---

# Fields

A field holds one extra detail about a contact, such as a `city` or a `last_order_date`. The **Fields** tab lists every field in the branch: the custom fields you or your imports and flows created, and the fields that come from integrations such as Shopify. You use fields in filters, segments, flows and broadcast variables.

Most fields hold one value per contact. A **list field** holds many **items** per contact, each with its own fields, such as a customer's orders, a patient's appointments or a parent's children. See [List fields](fields.md#list-fields).

Bluebell Goods keeps each customer's city in a custom field named `city`, which first came from an import. When the team decides `city` should read `City` everywhere, Jordan Brown renames it in the Fields tab, and FlowFlex updates the contacts, the segments and the flows that use it.

Go to **Audience** → **Fields** to see every field in the selected branch.

## The Fields tab

The table shows each field's **Name**, its **Key**, its **Type** (**Text**, **Number**, or **List** with the number of item fields) and its **Source**. **Custom** fields are the ones you can change. Fields from an integration show the integration's name, such as **Shopify**, and are read-only. Use **Search fields** to find a field by name or key.

Adding, editing and deleting fields needs edit access to Audience in the branch. Without it, the buttons are hidden.

You can also get to this tab from **Contacts** → **Columns** → **Manage fields**.

## Add a custom field

1. Click **Add field**. The **Add field** dialog opens.
2. Enter a **Name**, such as `City`. Flows, segments and imports refer to the field by this name.
3. Pick a **Type**: **Text**, **Number** or **List**. For a list, see [Create a list field](fields.md#create-a-list-field).
4. Click **Create field**.

| Rule | Limit |
| ---- | ----- |
| Name | Required, up to 60 characters, and unique in the branch. Names of built-in fields, such as phone or email, can't be used. |
| Number of fields | Your plan may limit how many custom fields a branch can have. If you reach it, a message says so when you save. |

Custom fields are also created for you when an [import](import-export.md#keep-other-data-as-custom-fields) maps a column as **New custom field**, or when a flow's **Save audience** step saves to a new column. Those fields appear here too.

## Edit a field

Click the pencil icon at the end of the field's row. The **Edit field** dialog opens.

* **Change the type** between **Text** and **Number**, then click **Save changes**. Values already saved on contacts are kept as they are. A list field can't become another type, and a text or number field can't become a list.
* **Rename the field.** See below.

### Rename a field

A rename moves every contact's value to the new name and updates the segments and flows that use the field, so FlowFlex shows you what it will change before you confirm.

1. Change the **Name**, such as `city` to `City`, and click **Rename field**.
2. FlowFlex checks where the field is used and lists it in a table: the **Contacts** whose values move, each **Segment** whose rule is updated, and each **Flow**, with **What changes** for each.
3. Read the notes under the table, then click **Confirm rename**. Click **Back** to change the name again.

After the rename:

* The old name is free for another field.
* On a large audience, contacts' values finish moving a little later, in the background. See [Changes that run in the background](fields.md#changes-that-run-in-the-background).
* If flows use the field, the dialog lists them. Under **Publish these flows, then update their Workers**, their drafts already use the new name: open each one and publish it. Under **Update these flows by hand**, choose the new name in the steps that still use the old one, then publish. Click **Done** when you've noted them.

> \[!WARNING] Published flows keep using the old name until you publish them and update their Workers. Until then, they save to and read from the old name.

## Delete a field

1. Click the bin icon at the end of the field's row. The **Delete field** dialog opens and checks where the field is used.
2. Read what it found:
   * How many contacts have a value for the field, or how many items a list has. Counts above 1,000 show as **1,000+**.
   * The flows that use the field. They'll show it as blank, and a published flow that saves to it creates the field again.
3. Type the field's name in **Type *name* to confirm**.
4. Click **Delete field**.

If a segment uses the field, you can't delete it. The dialog names the segments: remove the field from their conditions first, then delete it again.

> \[!WARNING] Deleting a field removes its values from every contact permanently. This can't be undone. Exports you already downloaded keep their values.

## Changes that run in the background

Renaming a field, changing a list's item fields or its ID field, and deleting a field update every contact, which can take a while on a large audience. While it runs, the field's row shows a tag instead of its buttons:

* **Updating values…** after a rename or an item field change.
* **Matching items…** while a list's items are matched to a new ID field.
* **Deleting…** while a deleted field's values are removed.

You can change the field again when it's finished. The tab checks back on its own, and the tag clears by itself.

## List fields

A list field keeps many items on one contact. Each item is a row with its own **item fields**. An `Orders` list on a customer, for example, can hold one item per order, each with an order ID, a product, an amount and a date. The same works for anything a contact can have more than one of: a patient's appointments, a member's bookings or a parent's children.

Use a list field whenever one contact has more than one of something. An ordinary field holds one value, so a second order or a second booking would replace the first. See [Example: one parent, several children](fields.md#example-one-parent-several-children).

### Create a list field

1. In **Fields**, click **Add field**.
2. Enter a **Name** for the list, such as `Orders`, `Appointments` or `Children`, and pick the **Type** **List**.
3. Under **Item fields**, give each item field a **Name** and a **Type**:
   * **Text**, such as a name, a product or a status.
   * **Number**, such as an amount or a quantity.
   * **Date**, such as an order date or a due date.
4. Click **+ Add item field** for each extra field.
5. In **Identify each item by**, pick the item field that's different for every item, such as an order ID, or **None**. See [The ID field](fields.md#the-id-field).
6. Click **Create field**.

For example, Bluebell Goods wants each customer's contact to list their orders. It creates a list named `Orders` with the item fields `Order ID` (Text), `Product` (Text), `Amount` (Number), `Order date` (Date) and `Payment status` (Text), and identifies each item by `Order ID`.

Item fields hold plain values only: there are no lists or groups of fields inside an item. Each item field name must be unique in the list.

### The ID field

**Identify each item by** names the item field that's different for every item of a contact, such as an order ID, a booking number or a student ID. It's called the list's ID field.

* **With an ID field:** when an import or a flow saves an item whose ID the contact already has, that item is updated. A new ID adds a new item. Fields the update leaves out keep their value.
* **With None:** every import row and every flow save adds a new item. A flow can still update or remove the items it picks with a filter. See [Choose items from a list](list-items.md).

Without an ID field, FlowFlex can't tell that two updates are about the same item, so sending the same item twice keeps two copies. Pick an ID field whenever your data has one.

On a contact, the ID field is required for every item and must be different from the contact's other items.

#### Change the ID field later

You can set, change or remove the ID field on a list that already has items. FlowFlex shows how many items will be matched before you click **Confirm changes**. Then:

* Items are matched in the background, and the field shows **Matching items…**. Saving to this list from imports and flows pauses for a few minutes while this runs, and picks up again by itself.
* An item with no value for the new ID field, or with the same value as another item of the same contact, is marked on its contact's page and in **View items**: **No *ID field*** or **Duplicate *ID field***. Imports and flows can't find these items until you fix the value.

Setting or changing the ID field works on lists of up to 250,000 items. For a larger list, create a new list instead. Removing the ID field (choosing **None**) works at any size.

### Edit a list field

Click the pencil icon on the list's row. In the **Edit field** dialog you can:

* **Rename the list.** This works like any [rename](fields.md#rename-a-field).
* **Rename an item field.** Only the name changes. The values stay.
* **Add an item field** with **+ Add item field**. A list can have up to 20 item fields.
* **Remove an item field** with its bin icon. Its values stop showing on every item.
* **Change the ID field** in **Identify each item by**. See above.

Other changes save with **Save changes**. Renaming the list, removing an item field or changing the ID field first shows a table of what will change: check it, then click **Confirm changes** (**Confirm rename** for a rename), or **Back** to go on editing.

> \[!WARNING] A removed item field can't be brought back. Its values are removed from every item.

To remove the item field that is the ID field, first set **Identify each item by** to another field or **None**. An item field that a segment uses can't be removed, and a list that a segment uses can't be deleted.

### Items on a contact's page

Open a contact and go to the **Custom data** tab. Each list field has its own card with the contact's items, newest first, and the number of items. If there are more than 50, click **Load more**.

* **Add an item:** click **Add item**, fill in the item fields in **Add to *list***, and click **Save**. A date field opens a date picker.
* **Edit an item:** click **Edit** on its row, change the values, and click **Save**. Clearing a value removes it.
* **Delete an item:** click **Delete** on its row and confirm with **Delete**.

Editing items needs edit access to Audience. Lists that an integration keeps up to date, such as Shopify orders, are read-only here, and so is a list while its items are being matched to a new ID field.

### See every item in a list

On the list's row in **Fields**, click **View items**. The page lists every item of that list across the branch, newest first, with the **Contact** it belongs to, each item field, and the date it was **Added**. Click a contact to open their page, and **Load more** to see more items.

To narrow the list, click **Filters**, pick an item field, an operator and a value, and click **Apply**. Click **Add filter** to combine up to 10 filters; an item must match them all. The operators are the same as in [Choose items from a list](list-items.md#filters-which-items-count). Click **×** on a filter chip to remove it.

On very large lists, a filtered search stops after a few seconds and shows the matches found so far. Click **Load more** to keep searching, or narrow the filters.

### Fill a list from a file

To add many items at once, import a file **Into a list field**. Each row adds or updates one item on the contact whose phone number is in the row. See [Import items into a list field](import-export.md#import-items-into-a-list-field).

Items also come from a flow's **Save audience** step and from integrations.

### Use list items

When you use a list somewhere, you say which items you mean: any item, no item, or one item picked by a sort and filters. See [Choose items from a list](list-items.md).

* **Segments:** find customers with an unpaid order, or customers with no order in the last 90 days. See [Conditions on list fields](segments.md#conditions-on-list-fields).
* **Broadcasts:** fill a template variable from one item, such as the latest order's product or the amount due. See [Send a broadcast](../broadcasts/send-broadcast.md).
* **Flows:** **Save audience** adds, updates or removes items, and **Get audience** reads one item into the flow. See [Audience actions](../flows/nodes/audience-actions.md).

### Limits

| Limit | Value |
| ----- | ----- |
| Item fields per list | 20 |
| Item field types | Text, Number, Date |
| Text item values | Up to 1,000 characters |
| Items per contact, per list | 500. Updates to existing items always work. |
| Items per branch, across all lists | 1,000,000. Updates to existing items still work. |
| Setting or changing the ID field | Lists of up to 250,000 items |

When a limit stops an item from being saved, FlowFlex skips that item and says why, for example in the import's errors and warnings file. Other items are still saved.

### Example: one parent, several children

This example is about a school, but the same steps work for any contact with many items, such as a customer's orders or a patient's appointments.

Greenfield School sends student details to FlowFlex from its school system. Each update is about one student and carries a parent's phone number. In FlowFlex, one phone number is one contact.

**The problem.** Suppose the school saves each update into ordinary fields such as `Student name` and `Grade`. An update for Aisha (Grade 5) arrives with her mother's number, so her mother's contact reads: Aisha, Grade 5. Then an update for her brother Omar (Grade 8) arrives with the same number. It's the same contact, so the same fields are written again: Omar, Grade 8. Aisha is gone. A message to Grade 5 parents now misses this family, and a fee reminder may use the wrong child's name.

An ordinary field holds one value, and whatever arrives last replaces it.

**The fix.** With a `Students` list whose ID field is `Student ID`, the mother stays one contact and each child is one item:

| Student ID | Name | Grade | Division | Status |
| ---------- | ---- | ----- | -------- | ------ |
| S-1024 | Aisha | Grade 5 | B | Active |
| S-1031 | Omar | Grade 8 | A | Active |

When an update arrives:

* **The Student ID is already in the list:** that child's item is updated. When Aisha moves to Grade 6, only her item changes.
* **The Student ID is new for this parent:** a new item is added, for example when a younger sibling joins.
* **Fields the update leaves out** keep their value.

Details about the parent, such as the father's name, describe the contact, not a child: keep them in ordinary fields.

**Set it up:**

1. Create the `Students` list with the item fields above and `Student ID` as the ID field. See [Create a list field](fields.md#create-a-list-field).
2. In the flow that receives student updates, use a **Save audience** step: the phone is the parent's number from the update, and under the `Students` list, **Add item** fills each item field from the update. On a list with an ID field, **Add item** updates the child if the ID is there and adds them if not. See [Audience actions](../flows/nodes/audience-actions.md).
3. To fill the list with the children you already have, export students with their parent's phone number from your school system and [import them into the list field](import-export.md#import-items-into-a-list-field). Importing the same students again updates them instead of adding copies.

**Use it:**

* **Message the parents of one grade:** a segment condition `Students` → **Any item** where `Grade` **is** `Grade 5` and `Status` **is** `Active`. A parent with one child in Grade 5 and another in Grade 8 is in the segment once, and gets one message.
* **Use the right child's name in a broadcast:** a variable from `Students` → `Name`, choosing the **First** item sorted by **Name, A to Z**, where `Grade` **is** `Grade 5`. This family gets Aisha's name, because Omar is in Grade 8. Set a fallback, such as `your child`, for parents with no matching child.
* **Look up a child in a flow:** when another event names a student but leaves out their details, a **Get audience** step with the filter `Student ID` **is** the student ID from the event returns that child's grade and division for the next steps.

Good to know:

* A broadcast sends one message per contact, so a parent with three children still gets one message. The item rule decides whose details fill it.
* Children are listed on the contact whose number the update carries. If only the father's number is sent, only the father's contact has the list.
* When a student leaves, the item stays. Have your next update change its `Status`, and filter on `Status` wherever only current students should count.

## See also

* [Choose items from a list](list-items.md): the sentence, sorts and filters that pick list items.
* [Segments](segments.md): use custom fields and list fields in conditions.
* [Import and export](import-export.md): create custom fields from a file, or import items into a list.
* [Contacts](contacts.md): see a contact's custom data.
* [Audience actions](../flows/nodes/audience-actions.md): save and read fields in a flow.
