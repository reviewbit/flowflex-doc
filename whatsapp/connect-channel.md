---
description: "Connect your business's WhatsApp number to FlowFlex so you can send templates, broadcasts and replies from it."
---

# Connect a WhatsApp channel

Connect your business's WhatsApp number to FlowFlex so you can send templates, broadcasts and replies from it.

A channel is one WhatsApp number. You connect it through Meta's Embedded Signup popup, which links the number's Business portfolio and WhatsApp Business Account (WABA) to FlowFlex. You can't type in a WABA ID or phone number ID by hand.

FlowFlex connects in **coexistence** mode, so the business can keep using the WhatsApp Business app on the phone. The app's contacts and chat history are synced into FlowFlex.

Bluebell Goods already answers customers from the WhatsApp Business app at its London counter. Alex Lee, the Admin, connects that same number to FlowFlex. The counter staff keep chatting from the phone, and the marketing team can now send the Winter sale broadcast from FlowFlex.

## Before you start

Have these ready:

* **Business details:** the business's legal name and address.
* **Display name:** the name shown on the WhatsApp profile. It must match the business's brand, or Meta declines it.
* **Phone number:** for a new setup, a number not already registered on WhatsApp. For coexistence, the number already on the WhatsApp Business app.
* **Meta access:** access to the business's Meta (Facebook) Business portfolio.

## Connect the number

1. Go to **Channels** and click **Connect channel**. During onboarding, the Home page shows **Continue with Facebook** instead.
2. If you see **Channel limit reached**, your plan has no free channel. Add an extra channel under **Settings** → **Plans** → **Configure Add-ons**, or upgrade your plan. See [Plans and add-ons](../account/plans-and-add-ons.md).
3. In the Meta popup, pick or create the Business portfolio and the WhatsApp Business Account. Add the number and verify it with the code Meta sends. There's no time limit while the popup is open. On the last screen, click **Finish**: if you close the popup before **Finish**, Meta may set up the number without telling FlowFlex.
4. While you work, a **Connecting your WhatsApp number** dialog shows three steps: **Connect in Meta**, **Verify your WhatsApp account** and **Set up the channel**. Keep the FlowFlex tab open until it finishes. If you try to leave or reload the tab, your browser asks you to confirm, because a reload breaks the connection. To cancel, close the dialog while it's still on **Connect in Meta**.
5. When the dialog shows **WhatsApp connected**, the number is ready to use. For a coexistence number, contacts and chat history from the WhatsApp Business app import in the next few minutes. Click **View channel** or **Done**.
6. Open the channel. In **Business profile**, click **Edit**, fill in the description (up to 150 characters), address, email and website, and click **Save changes**. You can also change the profile photo here. Customers see these details on your WhatsApp profile.

If the dialog shows **Channel added** instead, the number was added but its setup isn't finished:

* **Setup is still finishing:** setup continues in the background and can take a few minutes. If the channel shows **Finalizing channel setup**, click **Refresh status** after a minute.
* **Setup needs attention:** open the channel to see what needs fixing under **Needs attention**.

## Check the channel

<figure><img src="../.gitbook/assets/channels-list.png" alt="Channels table showing the Bluebell Goods WhatsApp number as Connected, with its WABA ID, Available health and a 2K portfolio limit"><figcaption><p>Channels table with the connected Bluebell Goods number</p></figcaption></figure>

The Channels table shows the state of each number:

| Column          | Values                                 | Meaning                                                                                 |
| --------------- | -------------------------------------- | --------------------------------------------------------------------------------------- |
| Status          | Connected / Pending / Disconnected     | Only **Connected** channels can create templates or send broadcasts. Hover **Disconnected** to see why. |
| Health          | Available / Limited / Blocked          | Limited or Blocked means Meta is restricting the number. Fix this before you broadcast. |
| Portfolio limit | 250 / 1K / 2K / 10K / 100K / Unlimited | Unique recipients per rolling 24 hours, shared across the whole Business portfolio.     |
| Display Name    | Editable                               | Change it with **Update Display Name**. Meta reviews every change.                      |

The actions on each row include **Connect** (to reconnect a disconnected channel), **Refresh status** and delete.

## The channel page

Open a channel to see its details. The top of the page shows **Connection**, **Health**, **Quality**, **Messaging limit** and **Throughput**, with **Refresh status** to pull the latest from Meta. Below that:

* **Needs attention:** any problem with the number, such as a disconnection, with **How to fix** where there are steps to follow. It only appears when there is something to fix.
* **Account & verification:** **Business verification**, **Display name** status, **Official business account** (blue tick), **Throughput level** and, for some channels, **WhatsApp billing**. See [Who bills you for WhatsApp messages](connect-channel.md#who-bills-you-for-whatsapp-messages).
* **WhatsApp Business app import:** for a coexistence number, the progress of the **Contacts** and **Chat history** import.
* **Identifiers:** **Phone number ID**, **WABA ID**, **Business portfolio ID** and **Channel ID**, with a copy button each. Share these with support when you ask for help.
* **Business profile:** the description, address, email and websites customers see. Click **Edit** to change them.
* **Default audience tags:** tags added to contacts when they chat with this number. Click **Edit**, pick or create tags, and click **Save tags**. See [Tags](../audience/tags.md).

## Who bills you for WhatsApp messages

Meta charges for WhatsApp messages. Usually FlowFlex pays Meta and charges your FlowFlex wallet. See [Billing and wallet](../account/billing-and-wallet.md).

Some businesses pay Meta directly, with their own card on the WhatsApp Business Account. For those channels, **Account & verification** shows **WhatsApp billing**: "Meta bills your own payment method directly. Not charged to your Flowflex wallet." Messages sent from that number aren't charged to your wallet.

Each WhatsApp Business Account also has a billing currency, set in Meta. Meta's prices differ by currency, so if your accounts are billed in more than one currency, the message price list in FlowFlex has a switch such as **INR-billed accounts** and **USD-billed accounts**. Prices are always shown in credits.

## If a channel is disconnected in Meta

A channel shows **Disconnected** when Meta removed FlowFlex's access to the WhatsApp account, or when a Coexistence number was disconnected. Hover the badge to see the reason, for example "FlowFlex access to this WhatsApp account was removed in Meta. Reconnect the channel to resume messaging."

For a Coexistence number, the reason is one of these:

* The number was disconnected from FlowFlex in the WhatsApp Business app.
* The WhatsApp Business app number was changed.
* The number was re-registered on another device.
* The WhatsApp Business app was inactive for too long.
* The business account was downgraded in Meta.

The channel page shows the same reason under **Needs attention**, as **Disconnected in Meta** or **WhatsApp Business app disconnected**.

While a channel is disconnected, FlowFlex can't send from it: chat replies, flows and broadcasts on that number stop. A reply from **Conversations** fails with "This WhatsApp number was disconnected from FlowFlex in Meta. Reconnect the channel to send messages."

To fix it, click **Connect** on the channel's row, or **Reconnect** on the channel page, and complete the Meta popup again. Sending resumes once the channel is connected.

## Delete a channel

Use the delete action on the channel's row and confirm. You see **Channel deleted successfully**.

For a Coexistence number, FlowFlex then reminds you to finish on the phone: "To fully disconnect this number, open the WhatsApp Business app and go to Settings > Account > Business Platform > Disconnect Account."

## Grow the portfolio limit

A new Business portfolio starts at 250 unique recipients per 24 hours. It moves to 2,000 after **Business Verification**, or after delivering 2,000 messages to unique users in 30 days with high-quality templates ([Meta rule](https://developers.facebook.com/documentation/business-messaging/whatsapp/messaging-limits)).

After that, Meta raises the limit one level at a time (10K, 100K, Unlimited), within 6 hours, when quality stays high and you used at least half the limit in the last 7 days. For how to warm up a new number, see [Grow a new number gently](../broadcasts/broadcast-guidelines.md#grow-a-new-number-gently).

## Common problems

| Message                        | Cause                                                                | Fix                                                                        |
| ------------------------------ | -------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| **Disconnected**               | Meta removed FlowFlex's access, or the WhatsApp Business app number was disconnected | Hover the badge for the reason, then click **Connect**. See [If a channel is disconnected in Meta](connect-channel.md#if-a-channel-is-disconnected-in-meta). |
| **WhatsApp connection failed** | Meta or FlowFlex couldn't finish connecting the number | Read the reason in the dialog, then click **Connect channel** to try again. |
| The number shows as connected in Meta, but not in FlowFlex | The Meta popup was closed before **Finish** | Click **Connect channel** and complete the popup again, including **Finish**. If it still fails, contact support. |
| Display name declined          | The name doesn't match the brand                                     | Rename it to match the website or signage, then resubmit.                  |
| **Channel needs reconnecting** | The number is connected at Meta but FlowFlex can't send for it yet   | Reconnect the channel from the channel page, or click **Contact Support**. |

## See also

* [Create a template](create-template.md)
* [Broadcast guidelines](../broadcasts/broadcast-guidelines.md)
* [Plans and add-ons](../account/plans-and-add-ons.md)
