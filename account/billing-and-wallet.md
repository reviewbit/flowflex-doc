---
description: "Add message credits, see your available balance and pending charges, keep an eye on your WhatsApp spend, and download receipts and invoices."
---

# Billing and wallet

WhatsApp messages are paid from your wallet in message credits. Your plan and add-ons are billed separately, on the [Plans](plans-and-add-ons.md) page. Go to **Billing** in the sidebar to manage both. Only Admins see it. The page has five tabs: **Overview**, **Wallet**, **Transactions**, **Invoices** and **Billing details**.

The **WhatsApp message charges** link, in the **Add credits** drawer and on **Plans**, shows your current rates in credits per message. If your WhatsApp accounts are billed by Meta in more than one currency, the price list has a switch, such as **INR-billed accounts** and **USD-billed accounts**, because Meta prices each currency separately. Pick the one that matches the channel you send from.

## See your balance and spend

The **Overview** tab shows your **Available message credits**, your **Current plan**, and **Current month spend**. Below them, a day-by-day breakdown shows how many messages of each category you sent and what they cost, and a monthly chart shows how your spend changes over time.

The breakdown has a column for each message category: **Marketing**, **Utility**, **Authentication**, **Authentication — International**, **Paid service** and **Free service**. Service messages are your replies inside a customer's 24-hour window. Meta gives each number some free service messages every month and charges for the rest, so **Paid service** shows the ones you paid for and **Free service** counts the ones that cost nothing.

### Available balance and pending charges

Your available balance is what you can still spend. Meta reports the final charge for a message some time after it's sent. If your wallet shows pending charges, FlowFlex sets the cost of each message aside as soon as it's sent, and takes it off your available balance straight away. That way a big broadcast can't spend credits that another send has already used.

Under the balance you then see either **No pending charges** or an amount such as **120.00 credits pending charges (approximate)**. The amount is an estimate. When Meta reports the real charge, it moves from pending charges into your spend, and the line updates. The same balance shows on the **Wallet** tab and in the top bar. If you see neither line, your balance updates only when Meta reports the charges.

Bluebell Goods sends a Winter broadcast to 2,000 repeat buyers. While it sends, Alex sees the available balance go down and the pending charges go up. Over the next few hours, as Meta reports the charges, the pending charges go back down.

### Billing issues

If a WhatsApp channel has a billing problem at Meta, a red **Billing issues** bar appears on the **Overview** tab with the number of channels affected. Click **Details** to see which ones and how long ago the check failed, or **Refresh** to check again.

If the problem lasts, FlowFlex pauses sending on that channel so messages aren't sent without being charged correctly. The channel's row in **Details** then says **sending paused on this channel**. Messages from that number, including chat replies, broadcasts and flows, don't go out. In a chat, a failed message reads "Not sent: WhatsApp usage for this channel can't be synced for billing, so sending is paused." Reconnect the channel in **Channels**, or contact FlowFlex support. See [Connect a WhatsApp channel](../whatsapp/connect-channel.md).

### Channels Meta bills directly

Some WhatsApp accounts pay Meta with the business's own card. For those channels, the channel page's **Account & verification** section shows **WhatsApp billing**: **Meta bills your own payment method directly. Not charged to your Flowflex wallet.** Messages from those channels don't use your credits. Your plan and add-ons are still billed by FlowFlex. See [Who bills you for WhatsApp messages](../whatsapp/connect-channel.md#who-bills-you-for-whatsapp-messages).

## Add message credits

Before a big festive broadcast, Bluebell Goods checks the overview and tops up the wallet so the whole audience can be reached.

1. Click **Add credits**.
2. Enter the number of credits you want, or pick one of the suggested amounts.
3. Check the **Payment summary**. It shows the full amount before you pay.
4. Click **Proceed to Payment** and complete the payment.
5. Wait for **Credits added successfully. Balance updated.** If you see **Payment succeeded. Balance will update shortly.**, your balance updates within a few minutes.

> [!WARNING]
> When your available balance runs out, chat replies and broadcasts stop. Chat replies fail with "Not sent: no wallet balance is available. Add message credits in Billing to send messages." A broadcast that runs out pauses with **Broadcast paused: Waiting for recharge** and a **Recharge wallet** button. It resumes by itself after you add credits. See [Waiting for recharge](../broadcasts/results-and-errors.md#waiting-for-recharge).

The **Wallet** tab lists every recharge and adjustment. Click **Download receipt** next to a successful payment.

## Get a low-balance alert

<figure><img src="../.gitbook/assets/set-credit-alert.png" alt="Set credit alert drawer with the current threshold of 1,000 credits and fields for a new threshold, an extra email and a phone number"><figcaption><p>The Set credit alert drawer</p></figcaption></figure>

1. Click **Set alert**.
2. Enter a **New credit threshold**.
3. Optionally, add more email addresses, such as `accounts@bluebell.example`, so everyone who handles payments hears about it.
4. Click **Set alert**.

When your credits fall below the threshold, FlowFlex emails a reminder with a link to the wallet, and reminds you again if the balance stays low.

## Receipts and invoices

The **Transactions** tab lists your wallet and subscription payments, with a **Type** for each and a receipt for each successful one. If a payment wasn't finished, click **Retry Payment** to complete it. If something has gone wrong with a payment or refund, contact FlowFlex support.

The **Invoices** tab lists your subscription invoices and your wallet top-ups, each with a **Type** of **Subscription** or **Wallet top-up**. Use **All**, **Subscription** and **Wallet top-ups** to show one kind. Download a subscription invoice, or tick several and click **Download selected**. For a wallet top-up, click **Download receipt**. Use **Search invoice or transaction number** to find a particular one.

## Billing details

The **Billing details** tab starts with your **Subscription** card: your plan, its price and when it renews. **View plans** opens [Plans](plans-and-add-ons.md), and **Cancel subscription** is here too. See [Cancel a subscription](plans-and-add-ons.md#cancel-a-subscription).

The details below it are printed on your receipts and invoices. Click the edit icon, update them, and click **Save**. **Billing email** is required. Tick **Use business address as billing address** to copy the address from [Organisation settings](organisation.md), and, for organisations in India, add your **GSTIN (optional)** if you want it on your invoices.

## See also

* [Plans and add-ons](plans-and-add-ons.md)
* [Send a broadcast](../broadcasts/send-broadcast.md)
* [Results and errors](../broadcasts/results-and-errors.md)
