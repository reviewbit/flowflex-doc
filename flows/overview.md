---
description: "Answer customers, collect details and look up orders automatically, at any hour, and hand over to your team when a person is needed."
---

# Workflows overview

A flow is a set of connected steps that runs on its own. Something starts it, such as a customer's WhatsApp message or a new order in a connected app, and each step does one job: send a message, wait for a reply, check a condition, call another service, or assign the chat to an agent.

At Bluebell Goods, most evening messages ask the same thing: "Where is my order?" So the team built a flow. When John Smith messages at 11 PM, the flow replies with two buttons, **Track order** and **Talk to the team**. John taps **Track order**, the flow looks up the latest order and replies with its status. Customers who tap **Talk to the team** are assigned to an agent, who picks up the chat the next morning with the whole conversation in front of them.

You find workflows in two places in the sidebar:

- **Flows:** build and publish the steps.
- **Workers:** connect a published flow to your customers, by choosing which WhatsApp messages or events start it, or letting an agent start it from a chat. See [Workers](workers.md).

## How a flow works

Every flow begins with a **Trigger**, the event that starts it. Each step after that is a **node**, and you connect nodes on the canvas to decide what happens next. Choices, such as the buttons in a message, each get their own path. An **End** node finishes a path.

Bluebell Goods' flow looks like this:

```text
Trigger → Button message → Track order → API → Status message → End
                         → Talk to the team → Assign agent → End
```

Placing a node on the canvas doesn't connect it. Connect every button, choice and response output, or customers who pick that option reach a dead end.

To put a flow to work, publish it and create a [worker](workers.md) for it. A saved draft, a published flow without an active worker, or a practice flow in Learn flow builder doesn't message real customers.

## Get started

- [Learn flow builder](learning-the-builder.md): practise on guided lessons with sample data.
- [Build your first flow](building-a-flow.md): build, test and publish a flow step by step.
- [Find your way around the builder](flow-builder.md): the header, side panel, toolbar and view page.
- [Workers](workers.md): run a published flow for incoming messages or events.

## Common tasks

- [Choose the trigger](triggers-and-variables.md): decide what starts the flow.
- [Select and insert variables](using-variables.md): use a customer's name, phone number or order details in any step.
- [Set up WhatsApp messages](whatsapp-message-setup.md): pick the message type and who receives it.
- [Template message](nodes/template-message.md): send an approved template and fill its placeholders.
- [API](nodes/api.md): use information from another service, such as an order status.
- [Choose files and media](files-and-media.md): send a file, or one that's specific to each customer.
- [Set conditions and choose paths](setting-conditions.md): route by an answer, an order value or a tag.
- [Waiting for a reply](response-wait.md): capture and check what the customer types.
- [Versions and publishing](versions-and-portability.md): review drafts and publish changes.
- [Subflows](subflows.md): build repeated steps once and run them from several places.
- [Flow languages](flow-languages.md): send the same flow in several languages.
- [Wait for agent reply](nodes/wait-for-agent-reply.md): make sure a person answers after a handover.

Every step you can add is listed in the [Node reference](nodes.md).

## See also

- [Troubleshooting](../help/troubleshooting.md)
