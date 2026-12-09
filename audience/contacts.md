---
description: "Find, add, edit and act on the contacts in a branch from the Contacts tab."
---

# Contacts

Each contact, or profile, holds a customer's phone number, name, email, tags, owner, marketing consent, custom fields and list items. Go to **Audience** → **Contacts** to see every contact in the selected branch.

A new customer, Maria Garcia, phones Bluebell Goods' London branch to ask about a coat. Chris Taylor, a support agent, adds Maria with **Add contact**, tags the profile `new`, and opens a WhatsApp chat straight from Maria's contact page to send the photos.

## Overview cards

Four cards under **Audience overview** count contacts in the selected branch:

* **All Profiles:** every contact in the branch.
* **Email Profiles:** contacts that have an email address.
* **Phone Profiles:** contacts that have a phone number.
* **Suppressed:** contacts with WhatsApp, SMS and Email consent all off. See [Suppressed contacts](overview.md#suppressed-contacts).

Click the refresh icon (**Refresh contacts**) next to **Columns** to update the cards and the list.

## Find contacts

The **Contacts** list shows how many contacts there are, such as **120 contacts**, and each contact's **Name**, **Phone** (with country code), **Subscribed to** (a green icon for each channel with marketing consent on), **Assigned to** (the owner, or **Unassigned**), **Address**, **Country**, the first two **Tags** (click **View all** for the rest) and **Created At** date. **Email** and one column per custom field, including fields from integrations, are also available. Click a name to open the contact's page.

Use the pager at the bottom to show 10, 20, 50, 100, 200 or 500 contacts per page.

### Search

Type in **Search name, email or phone**. The list filters as you type, and a **Search: …** chip shows what you searched for. Click **×** on the chip to clear the search.

### Filter

1. Click **Filters**. The **Filter** drawer opens.
2. In **Group 1**, choose a property, a condition and a value, such as **Tags** → **Contains** → `repeat-buyer`.
3. Click **Add condition** to add more rules, or **Add condition group** to add a group.
4. Click **Apply filter**. The list shows only the contacts that match, and a **Contact filters applied** chip appears above it.

The filter drawer uses the same builder as segments. See [Build conditions](segments.md#build-conditions) for every field and operator. Conditions on list fields are only available in segments. To remove the filter, click **×** on the **Contact filters applied** chip. **Cancel** closes the drawer without applying anything.

> \[!TIP] A filter is temporary. To keep a rule and reuse it in broadcasts, save it as a [segment](segments.md).

### Choose columns

1. Click **Columns**.
2. Tick the columns you want. Use **Search columns...** to find one.
3. Click **Save**. Your choice is kept for next time.

**Name** and **Phone** are always shown. **Reset** restores the default columns. **Manage fields** opens the [Fields](fields.md) tab, where you add, rename and delete custom fields.

## Add a contact

1. Click **Add contact**. The **Add new contact** drawer opens.
2. Fill in the fields below. For Maria Garcia, Chris enters the name, picks **United Kingdom** and types `2079460104`, and adds the tag `new`.
3. Check the consent checkbox, then click **Create profile**. The contact appears in the list.

<figure><img src="../.gitbook/assets/add-contact-drawer.png" alt="Add new contact drawer filled in for John Smith with email, phone, state Greater Manchester and a Manchester address, beside the contact list"><figcaption><p>Adding a new contact</p></figcaption></figure>

To change a contact, click the pencil icon in its row. The **Edit contact** drawer opens. Click **Update profile** to save. If you change **Assigned to**, see [Change a contact's owner](contacts.md#change-a-contacts-owner).

| Field            | Rule                                                                                                                                                             |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name             | Required when adding. Optional when editing. Some invisible control characters are rejected: **Name contains unsupported characters**.                           |
| Email            | Optional. Must be a valid email address.                                                                                                                         |
| Phone            | Required. Pick the country, then type the number. One contact per phone number per branch.                                                                       |
| Country          | Optional. Start typing to pick from the list of countries.                                                                                                       |
| State            | Optional                                                                                                                                                         |
| Address          | Optional. One address.                                                                                                                                           |
| Assigned to      | Optional owner. **Not assigned** by default.                                                                                                                     |
| Tags             | Optional. Pick existing tags, or type a new one and click **Create tag: name**. New tags are saved in lowercase. A space ends a tag.                             |
| Consent checkbox | **This profile will be added to our marketing list directly.** Ticked by default. Ticked turns WhatsApp, SMS and Email consent on. Unticked turns all three off. |

> \[!WARNING] Check the consent checkbox before you save; saving applies the consent shown.

### If the contact won't save

| Message                                                                              | Cause                                                         | Fix                                                                                              |
| ------------------------------------------------------------------------------------ | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| **Please enter name**                                                                | Name is empty on a new contact                                | Enter a name, such as `Maria Garcia`                                                             |
| **Please enter phone number**                                                        | Phone is empty                                                | Enter the number with its country                                                                |
| **Invalid phone number for United Kingdom (+44). Check country code or phone number length.** | The number doesn't fit the chosen country                     | Check the country and the number of digits. The country in the message changes with your choice. |
| **Customer creation failed! Customer already exists**                                | A contact with this phone number already exists in the branch | Search for the number and edit that contact instead                                              |

## Act on many contacts

1. Tick the checkbox next to one or more contacts. The bar above the list shows how many are selected, such as **3 Selected**.
2. To act on every contact that matches the current search and filter, click **Select All**. Click **Undo** to go back.
3. To add the contacts to one or more groups, click **Add to group**, pick the groups in **Add profiles to groups**, and click **Confirm**. Type a new name to create a group. Subscription status doesn't change.
4. For anything else, click **More actions** and choose an action:
   * **Remove from group:** removes the contacts from the groups you pick. Subscription status doesn't change.
   * **Unsubscribe:** turns WhatsApp, SMS and Email consent off.
   * **Subscribe:** turns WhatsApp, SMS and Email consent on.
   * **Add tag:** adds one or more tags to the contacts and keeps the tags they already have. See [Add tags to many contacts](contacts.md#add-tags-to-many-contacts).
   * **Manage Tags:** shows the tags on the selected contacts. Add a tag to add it to all of them, or remove one to remove it from all of them.
   * **Assign owner:** sets the owner. Leave it at **Not assigned** to clear the owner. This changes only the contact's owner; their conversations keep their current agent.
   * **Export:** choose the columns for the file, then click **Export**. Download it from the [Exports tab](import-export.md#export-contacts) when it finishes.
   * **Delete:** deletes the contacts permanently.

To delete one contact, click the bin icon in its row and confirm with **Yes**.

### Add tags to many contacts

Use **Add tag** to tag many contacts at once without touching the tags they already have. Bluebell Goods, for example, selects everyone who bought during Winter and adds `winter-2026`.

1. Select the contacts, or click **Select All** to use every contact that matches the current search and filter.
2. Click **More actions** → **Add tag**. The **Add tags** dialog says how many contacts get the tags, such as **These tags will be added to 120 selected audience. Existing tags are kept.**
3. In **Select or type a tag**, pick tags, or type a new name to create one. New tags are saved in lowercase.
4. Click **Add**. You see **Tags are being added**.

When it's done, you get a notification, such as **Add tag completed — 120 contacts updated.** **Add tag** only adds tags. To remove a tag from many contacts, use **Manage Tags**.

## Change a contact's owner

The owner is the team member in **Assigned to**. When you change it in a contact's **Edit contact** drawer, FlowFlex can move the contact's conversations to the new owner too.

1. Click the pencil icon in the contact's row, and pick a new owner in **Assigned to**, such as Chris Taylor.
2. Click **Update profile**.
3. If the contact has several conversations that can move, **Reassign conversations?** opens. It says how many conversations the contact has. Choose one:
   * **All chats:** gives every chat to the new owner. If some can't move, it reads **All chats that can be reassigned**, with a count such as **(2 of 3)**.
   * **Selected chats:** tick the chats to move.
   * **Only the audience:** changes the contact's owner and leaves every chat with its current agent.
4. Click **Save**.

A chat that can't move is greyed out, with the reason: **You can't reassign chats on this channel** or **The new owner can't access this channel**. If the new owner can't access the channel, give them access in [Teams](../account/teams.md) first.

If only one conversation can move, it moves without asking. If none can, you see **None of this audience's conversations can move to the new owner, so only the audience owner will change.**

**Assign owner** in **More actions** changes only the owner, and never moves conversations.

## Open a contact

Click a contact's name to open its page. Click **Back to contacts** to return.

<figure><img src="../.gitbook/assets/contact-detail.png" alt="John Smith&#x27;s contact page with the contact details, the repeat-buyer and vip tags, a Manchester address and the two groups John belongs to"><figcaption><p>A contact's detail page</p></figcaption></figure>

The buttons at the top:

* **Chat now:** opens a chat with the contact. Pick the **Channel** and click **Start Chat**; the channel of the last conversation is pre-selected. If the contact has no phone number, you see **This user does not have a phone number.**
* **Edit profile:** opens the **Edit contact** drawer.
* ⋯ → **Add to group:** adds the contact to one group.
* ⋯ → **Suppress profile:** turns all three consents off. When the contact is suppressed, it shows **Restore profile**, which turns them back on.
* ⋯ → **Export profile:** starts an export of this one contact.
* ⋯ → **Delete profile:** deletes the contact. Confirm with **Yes, delete**. This can't be undone.

The left side shows **Contact details** (**Mobile number**, **Email address**, **Country**, **Assigned to**, **Customer since**, and **Customer ID** with a copy icon), the contact's **Tags**, and every saved address under **Addresses**. To see which channels the contact is subscribed to, use the **Subscribed to** column in **Contacts**.

The tabs below hold more detail:

* **Groups:** the groups the contact belongs to. Click the bin icon to remove the contact from a group, or the arrow to open the group.
* **Segments:** the segments the contact matches. Click one to open it.
* **Custom data:** the contact's items in each [list field](fields.md#items-on-a-contacts-page), one card per list, where you can add, edit and delete items. Below them, other extra data grouped by source, such as Shopify fields or custom fields from an import.
* **Notes:** internal notes agents added in chats with this contact. Each note shows the agent, the channel and the date. Use the channel filter to show one channel, or **All channels**. The tab is read-only; if there are no notes, you see **No internal notes yet**.

## See also

* [Import and export contacts](import-export.md): add many contacts from a file.
* [Groups](lists.md): group contacts by hand.
* [Fields](fields.md): manage custom fields and list fields.
* [Segments](segments.md): group contacts by rules.
* [Tags](tags.md): label contacts.
