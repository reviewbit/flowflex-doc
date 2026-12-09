---
description: "Read the action badge on each step: how many actions a step uses each time it runs, and what adds to the count."
---

# Actions

Every step card in the builder has a small badge with a number. It's the most **actions** that step uses each time it runs. An action is one piece of work FlowFlex does for the run, such as sending a message, starting a timer or calling another service.

Bluebell Goods' order-tracking flow sends a Button message that waits for a tap. Its badge reads 3: one action to send the message, and up to two to wait for the reply. The **Talk to the team** path's Assign agent step reads 1.

## Read a step's count

Hover the badge to see the breakdown, such as:

- **Send the message: 1**
- **Wait for the reply: up to 2**
- **Retries if it fails: up to 2**

The title reads **Up to N actions**, **Each time this step runs**. A step inside a loop runs once per pass, so it uses its actions each time.

## What adds actions

| Step | Actions each time it runs |
| --- | --- |
| A WhatsApp message | 1 to send it. |
| Waiting for a reply | Up to 2 more: the wait, and the reply when it comes. |
| Reminders if there's no reply | Up to 3 more for each reminder, used only when no reply came. |
| Re-asking after an invalid reply | Up to 2 more for each re-ask. |
| API, Save audience, Get audience, Save tag, Add Note, Assign agent, Set time delay | 1, plus any retries the step makes when it fails. |
| Wait for agent reply | Up to 4. |
| Conditions, loops, Save variable, End | 0: they run inside the flow itself. |
| Subflow | 0 for the step itself. The steps inside the subflow show their own counts. |

Every run also uses 2 actions to start and finish, whichever steps it takes.

A step whose badge shows **–** doesn't have a count yet.

## See also

- [Find your way around the builder](flow-builder.md)
- [Wait for and validate a reply](response-wait.md)
- [Node reference](nodes.md)
