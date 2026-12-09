---
description: "Pick a fixed group of contacts by hand, then send broadcasts to it or use it in segments."
---

# Groups

A group holds exactly the contacts you put in it. Contacts join only when you add them, by hand, by bulk action or by import, and they stay until you remove them. To group contacts by a rule that updates on its own, use a [segment](segments.md).

> \[!NOTE] Groups were called lists until November 2026. Only the name changed: your groups, their members and the broadcasts sent to them are the same. A [list field](fields.md#list-fields) is something else: it keeps many items, such as orders, on one contact.

Before the Winter sale, Jordan Brown at Bluebell Goods creates the group `Repeat buyers – Oct 2026`, selects the customers who bought twice in September, including John Smith and Jane Doe, and adds them in one go. The broadcast `Winter sale – repeat buyers – Oct 2026` then goes to exactly those customers.

Go to **Audience** → **Groups** to create, merge and manage groups. The table shows each group's **Name**, **Audience count**, **Created At** and **Updated date**, with rename (pencil), delete (bin) and ⋯ buttons at the end of the row. Use **Search groups** to find one.

## Create a group

1. Click **Create group**. The **Create group** dialog opens.
2. Enter a **Title**, such as `Repeat buyers – Oct 2026`.
3. Click **Create group**. The new, empty group appears in the table.

The name can't be empty, and two groups in the same branch can't share a name: you see **A group with this name already exists**.

You can also create a group on the spot:

* In **Contacts**, select contacts, click **Add to group**, type a new name and pick **+ Create new group: "name"**.
* In an import, choose **To a group** → **+ Create new group**. See [Import and export](import-export.md).

## Add and remove contacts

* **Add many contacts:** in **Contacts**, select them, then click **Add to group**.
* **Add one contact:** open the contact, then ⋯ → **Add to group**.
* **Add a new contact:** open the group, then ⋯ → **Quick add**. Fill in the form and click **Create profile**.
* **Import contacts:** in an import, choose **To a group** and pick the group.
* **Remove many contacts:** in **Contacts**, select them, then **More actions** → **Remove from group**.
* **Remove one contact:** open the contact, go to the **Groups** tab, and click the bin icon.

Adding or removing contacts doesn't change their subscription status, and doesn't start any flows.

## Rename or delete a group

* To rename, click the pencil icon, edit the name in **Edit group name**, and click **Confirm**.
* To delete, click the bin icon and confirm with **Yes**. To delete several, select them, then **More actions** → **Delete**.

Deleting a group doesn't delete its contacts.

## Merge groups

Merging copies every contact from one or more source groups into a destination group. Each contact appears only once in the destination. Bluebell Goods, for example, could merge `Repeat buyers – Oct 2026` into a year-round loyalty group after the sale.

<figure><img src="../.gitbook/assets/merge-list.png" alt="Merge group drawer merging Repeat buyers – Oct 2026 into Winter early access, with Yes, keep source group selected"><figcaption><p>The Merge group drawer</p></figcaption></figure>

1. In the Groups table, click ⋯ → **Merge group** on a source group, or open the group and choose ⋯ → **Merge group**.
2. **Source groups**: the group you clicked is filled in. Add more if needed, up to 5.
3. **Destination group**: pick the group that receives the contacts. It can't also be a source: **Can't be the same source and destination.**
4. Under **Delete source groups after merging**, choose:
   * **Yes, keep source group**: the source groups stay as they are. This is the default.
   * **No, delete source group**: the source groups are deleted after the merge. This can't be undone.
5. Click **Merge**. The destination group now holds the contacts from every source group.

Merging doesn't start flows, send opt-in messages or change any contact data.

> \[!WARNING] Read the two options carefully. The option that deletes the source groups starts with "No". If you choose it, only the destination group remains.

## Subscribe or unsubscribe a group

These actions change marketing consent for everyone in the group right now.

1. In the Groups table, click ⋯ → **Subscribe audience** or **Unsubscribe audience**. For several groups, select them, then use **More actions**.
2. Click **Confirm**.

**Subscribe audience** turns WhatsApp, SMS and Email consent on for the group's members, and **Unsubscribe audience** turns all three off. Contacts added to the group later aren't affected.

> \[!WARNING] **Subscribe audience** also re-subscribes contacts who opted out. Use it only for contacts who agreed to receive marketing.

## Open a group

Click a group's name to see its members. The header shows how many contacts it has and when it was created, such as **120 contacts · Created Oct 01, 2026**. The **Members** tab lists each contact's name, email, phone number, country and **Created At** date; search it with **Search by name, email or phone**. Click **Go back** to return to the table.

The ⋯ menu on the group page has:

* **Export group:** starts a CSV export of the group's members. Download it from the [Exports tab](import-export.md#export-contacts).
* **Quick add:** creates a new contact directly in this group.
* **Merge group:** opens the merge drawer with this group as the source.
* **Delete group:** deletes the group. The contacts stay in your audience.

### Find a group's ID

Integrations and APIs sometimes ask for a group ID (some call it a list ID). Open the group: the ID is the last part of the page address, after `/audience/groups/`.

## See also

* [Send a broadcast](../broadcasts/send-broadcast.md): send to a group.
* [Segments](segments.md): use the **Group** field with **Contains** to filter or segment by a group.
* [Import and export contacts](import-export.md): add a file of contacts straight to a group.
