---
description: "Put a published flow to work: choose the WhatsApp messages, integration events or agents that start it, set its dates, and pause or update it."
---

# Workers

Use a worker to run a published flow for customers, starting it from incoming WhatsApp messages, from your own integration's events, or from a chat in the inbox.

A flow defines the steps. A worker connects those steps to your customers: it decides which messages or events start the flow, on which WhatsApp number, and for how long. You find workers under **Workers** in the sidebar. One flow can have several workers, for example one per WhatsApp number.

Bluebell Goods has published its order-tracking flow. To put it to work, Alex Lee creates a worker called `Bluebell Goods – Order help` for the store's WhatsApp number and activates it. From then on, when Jane Doe messages the store, the flow replies with the **Track order** and **Talk to the team** buttons.

## How a worker works

1. You build a flow and publish it. See [Build your first flow](building-a-flow.md).
2. You create a worker for that flow, choose what starts it and set its active dates.
3. While the worker is **Active**, each matching message or event starts the flow for that customer.

A worker can start from one of three sources:

- **WhatsApp message:** a customer's message on the WhatsApp number you choose. Use it with flows whose trigger is **WhatsApp Incoming Chat**.
- **Custom integration:** an event your own system sends to FlowFlex. See [Custom integration](../integrations/custom-integration.md).
- **Run from chat:** an agent starts it for a contact from the inbox. Use it with flows whose trigger is **FlowFlex** → **Run from chat**. See [Run from chat](triggers-and-variables.md#run-from-chat).

The START and STOP keywords from [Subscription Auto Replies](../messaging/settings.md#subscription-auto-replies) never start a worker.

## Create a worker

Click **Create worker** on a published flow's card on the **Flows** page, or create one on the **Workers** page. Only published flows can have a worker. The **Create worker** page has four steps: **Flow & details** → **Active dates** → **Additional settings** → **Review & activate**.

### 1. Flow & details

1. Check the flow, or pick it if you started from the **Workers** tab.
2. Under **What starts this worker?**, choose **WhatsApp message**, **Custom integration** or **Run from chat**.
3. Choose the **WhatsApp number**: the number whose messages start the flow, or for Run from chat, the number whose chats agents can start it from. The flow's messages are sent from it.
4. Fill in **Steps in this flow**, if the section appears (see below).
5. Enter a **Worker name**, such as `Bluebell Goods – Order help`.

### Steps in this flow

Some steps leave a choice to each worker, so one flow works for any team or number. Each card is one step of the flow, in the order it runs:

- **Assign agent** (set to **Choose in each worker**): in **Assign the conversation to**, pick one agent or **Round robin (next agent in this branch)**. For a round robin, optionally narrow it with **Only assign to** (leave empty to rotate across everyone in the branch) and **Never assign to**, for example a manager or someone on leave. Bluebell Goods' flow has a choice named "Order help team", so Alex Lee picks a round robin that never assigns to the store manager.
- **Internal alert:** pick the **Team members** who get the alert, and optionally **Other WhatsApp numbers** or **Other emails**, up to 5 in all. For WhatsApp alerts, only members with a verified WhatsApp number are listed.
- **Hand to AI agent:** pick the **AI agent that answers**.
- **Template message:** nothing to choose. Templates written in the flow are created on this worker's WhatsApp number and sent for approval when you activate it.

For a custom integration worker, **Identify the customer (optional)** tells the worker which customer each event belongs to. Choose **Every event (no ID)** to start the flow for every event, or enter a **Payload field path** that points to the customer in the event's data.

### 2. Active dates

Set when the worker is active, then answer **When should it end?**:

- **Keep active for a duration:** the worker ends after the time you choose.
- **Choose an end date:** the worker ends on that date.
- **No end date:** the worker keeps running until you pause or delete it.

### 3. Additional settings

Optionally narrow down who the worker responds to. A Run from chat worker only offers operating hours and limits on how often an agent can run it for the same contact.

- **Who should this worker respond to?:** leave **No rules — any incoming message** to start the flow for every matching message, or add rules.
- Exclude customers in **Existing chats**, **Existing audience**, **Lists** or **Segments**.
- **Your frequency limit:** how often the flow can start for the same customer.
- **Your weekly windows:** the days and times the worker runs.

### 4. Review & activate

Check the summary, then activate the worker. It becomes **Active** and starts responding to matching messages or events.

To change a worker later, open **Edit settings**. Saving changes returns the worker to **Draft**; activate it again when you're ready. Runs already in progress continue.

## The worker list

The **Workers** page lists every worker with its **Worker**, **Flow**, **Status** and **Active dates**. Use **Search by worker name** to find one, and the **All statuses** filter to show one status.

<figure><img src="../.gitbook/assets/workers-list.png" alt="Workers list with four workers, the flow each one runs, their active dates and status: two Active, one Paused and one Draft, with Pause, Resume and Finish setup actions"><figcaption><p>The Workers page</p></figcaption></figure>

Each worker's **Actions** include:

- **Activate worker:** switch on a draft worker.
- **Edit settings:** change the worker's rules, number or dates.
- **Run history:** see each time the worker started the flow.
- **View outcomes:** see the data the flow collected for each run.
- **Pause** or **Resume:** stop the worker for now, or start it again.
- **Delete worker:** remove the worker.

### Statuses

| Status | Meaning |
| --- | --- |
| **Active** | Matching messages or events start the flow. |
| **Paused** | Stopped for now. Nothing starts until you resume it. |
| **Draft** | Saved, but not activated yet. |
| **Completed** | Its active dates have ended. |

### Notices

A worker that needs a look opens by default in the list, showing its details. Its row has a pill:

- **New version available:** the flow has a newer published version. See [Update to a new flow version](#update-to-a-new-flow-version).
- **Needs a fix** (or **N fixes needed**): for example, WhatsApp rejected a template written in the flow. Edit it in the flow, publish the flow, then activate the worker again.
- **Check details:** something worth reading, such as a worker paused by your plan limit, or WhatsApp approving a template in a different category than you chose.

While a new template waits for WhatsApp's approval, the details say **Waiting for WhatsApp to approve** it. The worker goes live by itself once it's approved.

Click the arrow at the start of a row to open or close it. A row you close stays closed.

## Pause, resume or delete a worker

- To stop a worker for now, click **Pause**. Click **Resume** to start it again.
- To remove a worker, click **Delete worker** and confirm with **Delete worker**. Click **Keep worker** to cancel.

Pause a worker instead of deleting it if you may need it again. You can't delete a flow while a worker uses it; delete its workers first.

## Update to a new flow version

A worker runs the flow version it was set up with. When you publish a newer version of the flow, the worker shows **New version available**. Click **Update to vN** (for example **Update to v3**) to run the new version. Until you do, customers keep getting the version the worker already runs.

See [Versions, publishing and JSON files](versions-and-portability.md).

## See also

- [Build your first flow](building-a-flow.md)
- [Choose the trigger](triggers-and-variables.md)
- [Assign agent](nodes/audience-actions.md#assign-agent)
