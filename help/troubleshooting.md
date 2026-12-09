---
description: "Find the likely cause and the fix for common problems with flows, messages, broadcasts and channels."
---

# Troubleshooting

Each section below answers a common question. Most flow problems come down to three things: which version is published, how the flow is triggered, and the settings on the step where it goes wrong. Check those first.

When Bluebell Goods' order-update flow stopped sending messages, Alex Lee opened the flow and found that the latest changes were saved with **Save as draft** but never published. Clicking **Publish** fixed it.

## Why doesn't my flow start?

Usually the latest changes aren't published yet, or the trigger doesn't match the event your system sends.

1. Open the flow and check which version is published. Changes saved with **Save as draft** aren't live until you click **Publish**.
2. Open **Trigger** and confirm it uses the event you intended.
3. For a custom event, confirm your integration sends that event with the expected data.
4. Check that an active worker runs the flow on the right WhatsApp number. Find workers under **Workers** in the sidebar. For a custom event, the worker must start from **Custom integration**.

See [Trigger setup](../flows/triggers-and-variables.md), [Publishing](../flows/versions-and-portability.md) and [Workers](../flows/workers.md).

## Why didn't my WhatsApp message arrive?

Usually the destination number is wrong, the channel isn't available, the customer's reply window has closed, or the template isn't approved or is missing a required field.

1. Check that **Destination number** includes the country code and points to the intended customer.
2. Check that the WhatsApp channel is **Connected**. A channel disconnected in Meta can't send anything until you reconnect it.
3. For free-form messages, confirm the customer's reply window is still open. Outside that window, use an approved template.
4. For templates, check approval and availability, then fill every required placeholder and header field.
5. Review any delivery error shown in FlowFlex before you try again.

A preview shows the message layout. It doesn't prove WhatsApp delivered it. See [Shared message setup](../flows/whatsapp-message-setup.md).

## Why does a chat message show as failed?

When a message can't be sent from **Conversations**, FlowFlex keeps it in the chat marked as failed, with a red icon. Hover over the information icon next to it to see the reason. Common reasons:

- **No wallet balance:** the reason reads "Not sent: no wallet balance is available. Add message credits in Billing to send messages." Agent replies can't be sent while your available balance, after pending charges, is zero or less. [Add message credits](../account/billing-and-wallet.md#add-message-credits), then send the reply again.
- **Sending paused for billing:** the reason reads "Not sent: WhatsApp usage for this channel can't be synced for billing, so sending is paused." FlowFlex can't check this channel's charges with Meta. Reconnect the channel in **Channels**, or contact FlowFlex support. See [Billing issues](../account/billing-and-wallet.md#billing-issues).
- **Channel needs reconnecting:** the reason reads "Not sent: channel authorization failed." Go to **Channels** and reconnect the channel. See [Connect a WhatsApp channel](../whatsapp/connect-channel.md#common-problems).
- **Number disconnected in Meta:** the reason reads "This WhatsApp number was disconnected from FlowFlex in Meta. Reconnect the channel to send messages." Meta removed FlowFlex's access to the number. Go to **Channels** and click **Connect** on the channel's row. See [If a channel is disconnected in Meta](../whatsapp/connect-channel.md#if-a-channel-is-disconnected-in-meta).

## Why can't I find my template?

It may belong to a different WhatsApp account, not be approved yet, or be hidden by your search.

Check that the template belongs to the WhatsApp account the flow uses, is approved, and matches your search. Clear the search and look under Marketing, Utility or Authentication.

If it's still pending or was rejected, sort that out in **Templates** before you set up the node. See [Create a template](../whatsapp/create-template.md) and [Template message](../flows/nodes/template-message.md).

## Why is a variable missing or showing the wrong value?

Usually the field isn't in the trigger sample or the API response example, or the flow uses it on a path where it has no value.

Check the selected source, the nested field and the sample data. Add the field to the custom trigger sample or the API response example, and save it. For a captured reply, turn on response waiting on the question node.

Don't use an answer on the **No response** path, or a success-only API field on its error path. See [Variable troubleshooting](../flows/using-variables.md#if-a-field-is-missing).

## Why does my flow keep waiting, or take the No response path?

The customer hasn't sent an answer the waiting node accepts within its time limit.

Check the waiting node's **Unit** and **Value**. Button and List messages need a matching choice: a URL click or a reaction isn't an answer. A location request needs a shared location. With **Check format** turned on, an invalid answer may lead to another prompt.

Connect **No response** to a reminder, an agent handoff, or **End**. See [Response waiting](../flows/response-wait.md).

## Why can't I publish my flow?

**Save as draft** keeps your work even when the flow isn't finished, so you can always save. **Publish** checks the whole flow first. If it stops, check that the flow has one **Trigger** and one **End**, no unused nodes, and a connection from every output shown. That includes button choices, list rows, conditions, **No response**, and every API outcome.

Open any node that shows an error and fill in its required settings, then click **Publish** again. See [Build and connect a flow](../flows/building-a-flow.md).

## Why does my API request fail?

- **Non-2xx response:** check the service's error response, the credentials saved in the step's API connection, and the request details.
- **Request failed:** check the API connection's base URL and the timeout settings. A connection's base URL must use `https://` with a domain name, such as `https://api.bluebell.example`, on the standard port.
- **No connection:** new API steps send through an API connection. Pick one in the step, or add one under **Integrations** → **API connections**. See [API connections](../integrations/api-connections.md).
- **JSON error while editing:** put quotes around variable placeholders, and check commas and brackets.

Use the API drawer's request test with safe sample data. A test can change records in the connected service. See [API setup](../flows/nodes/api.md).

## Why won't my file upload or send?

Check the selected media type, the file format and its size. For a public URL, make sure the file opens without a login. For a file a customer uploaded, check the `assetId` and whether the file has expired. For **Upload new file**, wait for the upload to finish before you save.

See [Choose files and media](../flows/files-and-media.md).

## Why does my flow take the wrong condition path?

Check the field type, operator, comparison value, and AND/OR groups. In a condition branch, the first matching path wins, so put specific rules before broader ones.

See [Set conditions](../flows/setting-conditions.md).

## Why doesn't a repeated sequence reach the result I expect?

Check that the **Repeat until** stop condition uses the latest answer or API result. After **End loop**, route on whether the condition was met. Reaching the attempt limit doesn't mean the task succeeded.

See [Repeat until](../flows/nodes/repeat-until.md).

## Why didn't my broadcast reach everyone?

Open the broadcast and check **Error Messages**. Each error shows Meta's code and what to do. See [Results and errors](../broadcasts/results-and-errors.md).

Opted-out, invalid and duplicate contacts are skipped before sending. Contacts after the end date are never sent. See [Pre-send checklist and FAQ](../broadcasts/checklist-faq.md).

If the broadcast shows **Broadcast paused: Waiting for recharge**, your wallet ran out partway through. Click **Recharge wallet** and add credits; the broadcast resumes by itself. See [Waiting for recharge](../broadcasts/results-and-errors.md#waiting-for-recharge).

## Why does my channel show Disconnected or Limited?

**Disconnected** means Meta removed FlowFlex's access to the WhatsApp account, or a Coexistence number was disconnected. Hover the badge on the **Channels** page to see the reason. Common causes:

- Someone removed FlowFlex's access to the WhatsApp account in Meta.
- The number was disconnected from FlowFlex in the WhatsApp Business app, or re-registered on another device.
- The WhatsApp Business app number was changed, or the app was inactive for too long.
- The business account was downgraded in Meta.

While it's disconnected, messages and broadcasts from that number stop. Click **Connect** on the channel's row to reconnect it. See [If a channel is disconnected in Meta](../whatsapp/connect-channel.md#if-a-channel-is-disconnected-in-meta).

**Limited** or **Blocked** health means Meta is restricting the number. See [Common problems](../whatsapp/connect-channel.md#common-problems) in Connect a WhatsApp channel.

## Ask for help

Tell FlowFlex support the flow name, the label of the affected node, the published version, the error shown, and what you expected to happen. Include a screenshot with customer numbers, API keys and other private information hidden.

## See also

- [Results and errors](../broadcasts/results-and-errors.md)
- [Connect a WhatsApp channel](../whatsapp/connect-channel.md)
- [Response waiting](../flows/response-wait.md)
