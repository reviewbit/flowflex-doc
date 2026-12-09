---
description: "Finish a path in a FlowFlex flow with the End node."
---

# End

## When to use it

Every flow has one **Trigger** and one **End**, and every path finishes at that End node. In Bluebell Goods' order-tracking flow, the path that sends the order status ends there, and so does the path that assigns an agent.

## Connect it

1. Find the output that should finish the flow, such as **Next step** after the last message.
2. Drag a connection from that output to **End**.
3. Connect every other finished path to the same **End** node.

End has no outputs and no settings. You don't need a separate End for each path, and you can't add another one from the side panel.

Don't leave an output unconnected to mean "stop here". You can save a draft with an unconnected output, but you can't publish it. See [Build your first flow](../building-a-flow.md#check-every-path).

A [subflow](../subflows.md) doesn't end on End: each of its paths finishes on a **Subflow output**, and the main flow continues from there.

## See also

- [Workflows overview](../overview.md)
- [I cannot publish the flow](../../help/troubleshooting.md#why-cant-i-publish-my-flow)
