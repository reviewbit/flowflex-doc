---
description: "Tag a contact, save or read their profile and list items, leave a note for your team, or hand the chat to an agent, all from inside a flow."
---

# Audience actions

The audience actions sit in **Audience Blocks**. Each one finds the customer by **Contact number**. For a flow started by an incoming WhatsApp message, insert **Trigger** → **from**; for another trigger, choose its customer phone field. See [Select and insert variables](../using-variables.md).

None of these actions sends a message to the customer. Add a message node after them if the customer should hear something.

## Save tag

Add or remove tags on the contact, so you can find them later or route them differently.

**When to use it:** when Jane Doe taps **Tell me more** on Bluebell Goods' Winter offer, the flow adds the `interested` tag, then sends the details. A later [contact-tag condition](contact-tag-conditions.md) or [segment](../../audience/segments.md) can pick up everyone with that tag.

1. Add **Save tag** and open it.
2. Set **Contact number**, for example **Trigger** → **from**.
3. In **Action**, choose **Add tag(s)** or **Remove tag(s)**.
4. In **Tags**, select one or more tags, such as `interested`.
5. Click **Submit**, then connect **Next step**.

## Save audience

Save information the flow collected to the contact's profile, or to an item of one of the contact's lists. If the contact isn't in your audience yet, it's created.

**When to use it:** Bluebell Goods asks new customers for their email address, then saves the reply to the contact's email field. After each order, the same step saves the order to the contact's `Orders` list.

1. Add **Save audience** after the step that collects the information, and open it.
2. Set **Contact number**, usually **Trigger** → **from**.
3. Optionally, change **Marketing consent**: **Keep as is**, **Opt in**, **Opt out**, or **From a variable**. One choice sets email, SMS and WhatsApp marketing consent together.
4. Under **Columns**, pick a column from **Existing columns** or **Profile fields**, or type a new name to create a column. Each column shows where it comes from under its name, such as **Custom** or **Shopify**.
5. Enter its value, such as the customer's captured reply. See [Use a customer's reply](../using-variables.md#use-a-customers-reply).
6. Click **Add column** for each extra field.
7. Click **Submit**, then connect **Next step**.

Choose an existing column when one already holds that information, so the profile doesn't end up with duplicate fields.

### Save to a list

A list field holds several items per contact, such as a customer's orders or bookings. See [List fields](../../audience/fields.md#list-fields). To save to one:

1. In a **Columns** row, pick the list from **Lists**. The row becomes the list's card. One Save audience step works on one list.
2. Choose what to do with the item: **Add item** (**Add or update item** on a list with an ID field), **Update item** or **Remove item**.
3. Under **FIELDS**, set a value for each item field you want to save. Click **+ Field** to add another field, or the **×** beside a field to leave it out. A field you leave out, or leave blank, isn't written, so an update keeps its old value.
4. For **Update item** and **Remove item**, choose which items under **ITEM CONDITIONS** (see below).
5. For **Update item**, choose **IF NO ITEM MATCHES**: **Add a new item** or **Do nothing**.

| Action | What it does |
| --- | --- |
| **Add or update item** | Shown on a list with an ID field. Updates this contact's item with the same ID, or adds it if there's none. The ID field's value is required. |
| **Add item** | Shown on a list without an ID field. Adds a new item each run. |
| **Update item** | Changes the items the item conditions pick. Fields you don't set keep their value. |
| **Remove item** | Removes the items the item conditions pick. |

Bluebell Goods' `Orders` list has **Order ID** as its ID field. A Save audience step after checkout uses **Add or update item** with **Order ID**, **Status** and **Order date**. When the order ships, another step uses **Update item** where **Order ID** is the trigger's order number, and sets **Status** to `shipped`.

### Choose items with item conditions

Item conditions read as a sentence, such as "Choose the **First** item sort by **Order date, newest first**", followed by the filters.

1. Click the first pill to choose which item: **First**, **Last**, **Specific** (an item number from 1 to 500), or **Every** (Update and Remove only). If a contact has fewer matching items than the number you chose, the last one is used.
2. Click the sort pill to choose the field to sort by and its direction, such as **Order date, newest first** or **Status, A to Z**. A sort is needed to pick one item; **Every** doesn't need one. Items without a value in the sort field are left out.
3. Click **Filter** to open **Filter items**. Pick a field, an operator and a value, which can be fixed text or a variable. Click **+ Filter** to add another, and use **Match All | Any** to choose whether all or any of them must be true. Click **+ Filter group** to add groups, joined by all or any.

On a list with an ID field, the conditions start as "Where **Order ID** is …" for you to fill in. The operators and filter details are the same everywhere you choose list items. See [Choose items from a list](../../audience/list-items.md).

With **Update item** and **Every**, the ID field can't be set, because every matching item would get the same ID. With **Update item** and **Add a new item** on a list with an ID field, the new item's ID comes from the values you set, or from the "ID is" filter.

> [!WARNING]
> On a list without an ID field, two runs at the same moment may both add an item when none matches. For exact updates, give the list an ID field.

## Get audience

Read a contact's saved fields, and one item of their lists, into variables that later steps can use.

**When to use it:** before replying to "Where is my order?", Bluebell Goods reads the contact's name and the latest item of their `Orders` list, then sends "Hi Jane Doe, your order ORD-48213 is shipped."

1. Add **Get audience** from **Audience Blocks** and open it.
2. Set **Contact number**, usually **Trigger** → **from**. Only contacts in this branch are found.
3. In **Fields**, choose what to read: **Standard fields** such as **Name**, **Email** or **Tags**, **Custom columns**, or **Lists**. You can read up to 50 fields and 5 lists.
4. For each list, choose which item to read with the same item conditions as Save audience, such as "Choose the **First** item sort by **Order date, newest first**". Filters are optional, and **Every** isn't offered: Get audience reads one item.
5. Click **Submit**, then connect each output.

| Output | When it's used |
| --- | --- |
| **Found** | The contact exists. A field the contact doesn't have, or a list with no matching item, comes back empty. |
| **Not found** | No contact with this number in this branch. |
| **Error** | The contact couldn't be read. |

In a later step, open [Insert Variable](../using-variables.md), choose the Get audience step and pick a field. A list's item fields are named after the list and the field, such as **Orders: Status**.

## Add Note

Add a private note to the customer's conversation. Your team sees it in the inbox; the customer doesn't.

**When to use it:** before handing a chat to an agent, Bluebell Goods adds a note such as "Asked for a callback about order ORD-48213", so the agent has context straight away.

1. Add **Add Note** and open it.
2. Set **Contact number**.
3. Write the **Note**. You can insert variables, such as the customer's answer or an order number, and add emoji with the **Emoji** button.
4. Click **Submit**, then connect **Next step**, for example to **Assign agent**.

The note needs an existing conversation with the customer. Use it in flows that reply to a customer's message.

## Assign agent

Hand the conversation to a person on your team. The chat appears in that agent's inbox.

**When to use it:** in Bluebell Goods' order-tracking flow, a customer who taps **Talk to the team** is assigned to an agent, who picks up the chat with the whole conversation in front of them.

1. Add **Assign agent** and open it.
2. Set **Contact number**.
3. In **Assign to**, choose how to pick the agent:
   - **Choose in each worker:** each [worker](../workers.md) that runs this flow picks who this step assigns to: one agent, or a round robin. For a round robin, the worker can also set **Only assign to** and **Never assign to**. Enter a **Name for this choice**, such as `Sales team`. Workers see this name on the step's card.
   - **Round robin (next agent in the branch):** share chats across the branch's agents in turn.
   - **Least busy (fewest open chats):** assign the agent with the fewest open chats.
4. Select **Don't reassign if already assigned** to keep a returning customer with the agent who already has their chat, or who owns them in Audience when there's no chat yet.
5. Leave **Also assign the audience owner** ticked to make the agent the contact's owner in Audience too. Untick it to assign the chat only.
6. Click **Submit**, then connect **Next step**, usually to **End**.

Only active agents with access to the branch are picked. If the customer's current agent has left the branch, the option you chose in **Assign to** picks a new one. The chat stays with the assigned agent until someone reassigns it in the inbox.

If the contact has no chat yet, for example a lead from an integration, only the audience owner is set. The agent sees the contact's chats once they start.

Older flows may show **A specific agent (older setting)**. New Assign agent steps use the options above.

To make sure someone actually answers, follow Assign agent with [Wait for agent reply](wait-for-agent-reply.md).

The flow doesn't stop at the handover. Connect **Next step** to **End** if nothing else should happen.

## See also

- [Contact-tag conditions](contact-tag-conditions.md)
- [Audience fields](../../audience/fields.md)
- [Workflows overview](../overview.md)
