---
description: "Group contacts by what they do and who they are, and let FlowFlex keep the group up to date for you."
---

# Segments

A segment is a set of conditions, such as "tagged repeat-buyer and read the Winter broadcast". FlowFlex finds every contact who matches, and keeps the membership current as tags, groups, contact details, list items and broadcast results change. To pick contacts by hand instead, use a [group](lists.md).

The day after its Winter broadcast, Bluebell Goods creates a segment of repeat buyers who clicked **Shop now**. It sends them a "last day of the sale" reminder, and leaves everyone else alone. More customers click over the next few hours, and the segment picks them up on its own.

Some segments businesses build:

* **Follow up a broadcast:** contacts who **Clicked**, or who **Read** a broadcast but **Not replied**.
* **Reward loyal customers:** tag is `repeat-buyer` or `vip`.
* **Welcome newcomers:** contacts created in the last week, or tagged `new`.
* **Run a local offer:** a city custom field equals `London`.
* **Fix your audience:** contacts whose message **Failed** with **Message undeliverable**.
* **Reach customers with an unpaid order:** an `Orders` list field with **Any item** where `Payment status` is `Unpaid`. See [Conditions on list fields](segments.md#conditions-on-list-fields).

Go to **Audience** → **Segments** to create and manage segments.

## Create a segment

1. Click **Create segment**. The **Create segment** drawer opens.
2. Enter a **Title**, such as `London repeat buyers who clicked the Winter sale`. It needs 2 to 100 characters and must be unique in the branch.
3. Build the conditions. See [Build conditions](segments.md#build-conditions).
4. Click **Create**.

FlowFlex then works out who matches. See [While a segment computes](segments.md#while-a-segment-computes).

## Build conditions

<figure><img src="../.gitbook/assets/segment-builder.png" alt="Create segment drawer for a segment titled Manchester repeat buyers, with an empty condition group set to match all conditions"><figcaption><p>Building a repeat buyers segment</p></figcaption></figure>

Conditions sit inside groups, shown as cards named **Group 1**, **Group 2** and so on. Each condition has three parts: a property, a condition, and a value.

1. In **Group 1**, click **Select property** and pick a field, such as **Tags**.
2. Click **Enter condition** and pick an operator, such as **Contains**.
3. Enter or pick the value, such as `repeat-buyer`.
4. Click **Add condition** to add another condition to the same group, or **Add condition group** to start a new group.

To remove a condition, click its bin icon (**Remove condition**). With two or more groups, each group has a bin icon too (**Remove group**). Click **Clear all** at the top to start over.

Contact filters in **Contacts** and condition steps in flows use the same builder.

### Combine conditions with and and or

You set the logic in two places:

* **Inside a group:** **Match** on the group card decides how its conditions combine. **All** means a contact must meet every condition, and **Any** means one is enough.
* **Between groups:** the top row reads **Match** **All** or **Any** **of these groups**. **All** means a contact must match every group, and **Any** means one group is enough.

The builder shows **and** or **or** between conditions and between groups, so you can read the logic at a glance.

> \[!TIP] To mix "and" and "or", put the "or" conditions in their own group set to **Any**, and leave the top row on **Match All of these groups**. The example below does this.

### Fields

| Field                   | Type               | Notes                                                                                                       |
| ----------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------- |
| **Created At**          | Date               | The date the contact was added                                                                              |
| **Name**                | Text               |                                                                                                             |
| **Tags**                | Tags               | Pick one or more tags. Type a new name and click **Create : name** to create a tag.                         |
| **Group**               | Groups             | Pick one or more groups                                                                                     |
| **Broadcast**           | Broadcast activity | What happened to a broadcast sent to the contact. See [Broadcast activity](segments.md#broadcast-activity). |
| **Phone**               | Text               |                                                                                                             |
| **Email subscribed**    | Yes/No             | Email marketing consent                                                                                     |
| **Sms subscribed**      | Yes/No             | SMS marketing consent                                                                                       |
| **WhatsApp subscribed** | Yes/No             | WhatsApp marketing consent                                                                                  |
| **Email**               | Text               |                                                                                                             |
| **Country**             | Country            | Pick from the list of countries                                                                             |
| **Assigned to**         | User               | The contact's owner                                                                                         |
| Custom fields           | Text or number     | Your custom fields and fields from integrations. The source shows under the name, such as **Custom**. Set a field's type in [Fields](fields.md). |
| List fields             | Items              | Under **Lists**. See [Conditions on list fields](segments.md#conditions-on-list-fields).                     |

Once you pick a field, the condition list shows only the operators for its type. Type in **Select property** to search the fields.

### Operators

**Text** fields (Name, Phone, Email and text custom fields) offer **Equals to**, **Not Equal to**, **Contains**, **Does Not Contain**, **Starts With**, **Does Not Start With**, **Ends With** and **Does Not End With**. Each comes in a **Case Sensitive** and a **Case Insensitive** version. Case Insensitive treats `London`, `london` and `LONDON` as the same, so use it unless capitals matter.

**Number** custom fields offer **Less than**, **Less than or Equal**, **Equals**, **Not Equals**, **Greater than** and **Greater than or equal**.

**Date** fields (Created At and date custom fields) offer **Before**, **On or Before**, **Equals**, **After** and **On or After**. Pick the day in the date picker.

**Yes/No** fields (the three consent fields) offer **Is True** and **Is False**. No value is needed.

**Tags** and **Group** offer **Contains** (has at least one of the selected), **Does not contains** (has none of them), **Is null** and **Is empty** (has no tags, or is in no group) and **Is not null**.

**Assigned to** and **Country** offer **Equals**, **Not Equals**, **In** and **Not In**. Use **In** or **Not In** to pick several values. For **Assigned to**, the value list includes **Not assigned** for contacts without an owner.

### Broadcast activity

Choose **Broadcast**, pick what happened, then pick the broadcast in **Select broadcast**.

| Operator      | Matches contacts whose message…                                                            |
| ------------- | ------------------------------------------------------------------------------------------ |
| **Sent**      | was sent. Includes delivered and read messages.                                            |
| **Delivered** | was delivered. Includes read messages.                                                     |
| **Read**      | was read                                                                                   |
| **Failed**    | failed. In **Optional failure reason(s)**, you can pick reasons; each shows how many messages failed for it. |
| **Replied**   | got a reply from the contact. In **Optional reply button**, you can pick one of the template's reply buttons. |
| **Clicked**   | had a tracked link clicked by the contact. In **Optional link**, you can pick one of the template's links. |
| **Not sent**, **Not delivered**, **Not read** | wasn't sent, delivered or read                              |
| **Not replied** | got no reply, or no tap on the reply button you pick                                     |
| **Not clicked** | had no tracked link clicked, or not the link you pick                                    |

Leave the optional box empty to match any reply, any link or any failure. For a carousel template, the buttons and links are listed per card, such as **Card 1**. Every button and link in the template is listed, even ones nobody has used yet.

Combine a status with a "not" condition in a group set to **All**. For example, **Read** and **Not replied** for the same broadcast finds people who read the message but didn't answer, and **Delivered** and **Not read** finds people who haven't opened it yet.

## Example: repeat buyers in two cities who read the sale

Bluebell Goods wants to follow up with repeat buyers in London or Leeds who read `Winter sale – repeat buyers – Oct 2026`. The city is stored in a custom field named `city`, which came from an import.

1. Click **Create segment** and enter the title `London and Leeds repeat buyers – read Winter sale`.
2. Leave the top row on **Match All of these groups**.
3. In **Group 1**, leave **Match** on **All** and add two conditions:
   * **Tags** → **Contains** → `repeat-buyer`
   * **Broadcast** → **Read** → `Winter sale – repeat buyers – Oct 2026`
4. Click **Add condition group**. In **Group 2**, set **Match** to **Any** and add:
   * **city** → **Equals to Case Insensitive** → `London`
   * **city** → **Equals to Case Insensitive** → `Leeds`
5. Click **Create**.

The segment now reads: (tagged repeat-buyer and read the Winter broadcast) and (city is London or city is Leeds).

John Smith, a repeat buyer in London who read the message, joins the segment. Jane Doe read it too but lives in Singapore, so isn't included. Sam Wilson lives in Leeds and read it, but is tagged `new` rather than `repeat-buyer`, so Sam isn't in it either.

## Conditions on list fields

A [list field](fields.md#list-fields) keeps many items on a contact, such as a customer's orders or a parent's children. In **Select property**, list fields are under **Lists**. After you pick one, choose how its items apply in the box next to it:

* **Any item:** the contact has at least one item that matches the filters. With no filters, any item counts.
* **No item:** the contact has no item that matches the filters. Contacts with no items at all match too.
* **One item:** FlowFlex picks one item with a sentence, such as "The **First** item sort by **Order date, newest first** must match", and the contact is in the segment only if that item matches the filters. Add at least one filter.

Click **Filter** to add filters on the list's item fields, such as `Payment status` **is** `Unpaid`. You can combine up to 10 filters in up to 3 filter groups. See [Choose items from a list](list-items.md) for the sentence, every operator and filter groups.

To build a segment from a list:

1. Click **Create segment** and enter a title.
2. In **Group 1**, click **Select property** and pick your list under **Lists**. Choose **Any item**, **No item** or **One item** next to it.
3. Click **Filter** and add the filters an item must match. With two or more, choose **Match** **All** if they must all be true of the same item.
4. Click **Create**.

For example, Bluebell Goods keeps an `Orders` list on each customer. To remind customers with a large unpaid order, it picks **Orders**, leaves **Any item**, and adds `Payment status` **is** `Unpaid` and `Amount` **>=** `2000` with **Match** **All**, so both must be true of the same order. A customer with two such orders is in the segment once. To find customers with no unpaid order, it would choose **No item** and keep only the `Payment status` filter.

The segment's **Conditions** tab shows each list condition with its item rule. A list used by a segment can't be deleted, and an item field used by a segment can't be removed. List conditions are only available in segments, not in the **Contacts** filter.

## While a segment computes

After you create or edit a segment, FlowFlex works out who matches. While it does, the **Audience count** column shows **Updating**, the segment page shows **Computing**, and the **Members** tab says **Segment is computing. Members will refresh when it finishes.** The ⋯ menu is unavailable until it's done. The page refreshes on its own.

## Find and open segments

The Segments table lists each segment with its **Audience count** and **Created At** date. Click **+** to see a segment's conditions without opening it, and use **Search segments** to find one.

Click a segment's name to open it. The **Members** tab lists its contacts, and **Search segment** finds one. The **Conditions** tab shows the saved conditions; click **Edit** there to change them. To rename the segment, click the pencil next to its name.

## Edit a segment

1. Click the pencil icon in the Segments table, or click **Edit** on the segment's **Conditions** tab.
2. Change the title or conditions in the **Update Segment** drawer.
3. Click **Update**.

The segment computes again with the new conditions.

## Subscribe, unsubscribe or delete

From the ⋯ menu in the Segments table:

* **Subscribe current audience** turns WhatsApp, SMS and email consent on for everyone in the segment right now.
* **Unsubscribe current audience** turns all three off.
* **Delete segment** removes the segment. Its contacts stay in your audience.

On a segment's own page, the ⋯ menu has **Export segment**, which starts a CSV export of its members (download it from the [Exports tab](import-export.md#export-contacts)), and **Delete segment**.

To do the same for several segments, select them and use **More actions**. Subscribing and unsubscribing only change the contacts in the segment at that moment; people who join later aren't affected.

> \[!WARNING] **Subscribe current audience** also re-subscribes contacts who opted out. Use it only for people who have agreed to receive marketing.

## See also

* [Send a broadcast](../broadcasts/send-broadcast.md): send to a segment.
* [Choose items from a list](list-items.md): the rules behind list conditions.
* [Fields](fields.md): create custom fields and list fields to segment by.
* [Audience actions](../flows/nodes/audience-actions.md): tag customers automatically in a flow.
* [Contact-tag conditions](../flows/nodes/contact-tag-conditions.md): route flow contacts by their tags.
