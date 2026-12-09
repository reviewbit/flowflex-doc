---
description: "Create a broadcast, choose who gets it and when, check the estimated cost, test it on your own phone, and publish it."
---

# Send a broadcast

In this guide, Bluebell Goods sends its approved Winter template to repeat buyers. It starts on 20 October at 10:00 AM, greets each person by name, and tells each customer the number of their latest order.

Go to **Broadcasts** and click **Create broadcast**. The wizard has three steps: **Details & message** → **Audience & schedule** → **Review & publish**. You can **Save as draft** at any step.

## 1. Details & message

<figure><img src="../.gitbook/assets/create-details.png" alt="Create broadcast step 1 with the broadcast name, the Bluebell Goods channel, the winter_sale_2026_en template and its variable mapped to the contact's Name, beside a live WhatsApp preview"><figcaption><p>Create broadcast, step 1: Details &amp; message</p></figcaption></figure>

1. **Broadcast name**: an internal name, such as `Winter sale – repeat buyers – Oct 2026`.
2. **Select channel**: pick the WhatsApp number to send from.
3. **Select Template**: only **Approved** templates from that channel's WhatsApp Business Account are listed, each with its category and language. Click **Load more templates** if you don't see yours.
4. **Map variables** under **Header Variables**, **Body Variables**, and **Button URL Variables**. Each variable is either:
   * **Static text**: the same value for everyone, such as `25 October`.
   * **Audience field**: a contact field, such as Name, Phone, Email, Country, State, or Tags, any custom field, or a field from a list (see [Use a field from a list](#use-a-field-from-a-list)).
5. **Set a fallback** for every Audience field, such as `there` for Name, so the message reads "Hi there" when the name is empty. Tracked URL variables must have a fallback.
6. **Media header**: keep the template's media, or upload a different image, video or document for this broadcast. The template's size limits still apply.

The preview beside the form shows the message as customers will see it. On a phone, click **Show preview**.

### Use a field from a list

If your contacts keep several of something in a [list field](../audience/fields.md), such as orders, children or appointments, a variable can read one item from that list.

1. Set the variable to **Audience field** and open the field picker. Each list appears as one row with a list icon. Point to it, and its item fields open beside it (on a phone, under it). Typing searches every field, shown as "Orders › Order number".
2. Pick an item field. A sentence appears under the picker that chooses which item to use: **Choose the** **First**, **Last** or a specific position (such as **3rd**) item **sort by** a field, such as **Order date, newest first**. A sort is required.
3. Optional: click **Filter** to count only some items, such as items where Status is Unpaid. See [List fields](../audience/fields.md) for every filter option.
4. Enter a **fallback value**. A contact with no matching item gets the fallback instead.

Each variable picks its own item, so one message can use the newest order's number in one variable and the oldest unpaid order's amount in another. Each contact still gets one message.

Bluebell Goods maps its body variable `{{2}}` to **Orders** › **Order number**, chooses the **First** item sorted by **Order date, newest first**, and sets the fallback to `your last order`.

## 2. Audience & schedule

<figure><img src="../.gitbook/assets/create-schedule.png" alt="Create broadcast step 2 with the Repeat buyers – Oct 2026 group as the audience, Schedule for later on Sun, 1 Nov 2026 at 10:00 AM UK time, and 1,000 messages a day"><figcaption><p>Create broadcast, step 2: Audience &amp; schedule</p></figcaption></figure>

Now decide **who** gets it and **when** it goes out. Choose the audience first: the schedule stays locked until you do.

### Audience

* **Audience type:** choose **Group**, **Segment**, or **Audience** (individual contacts).
* **Select group / segment / audience:** pick one or more. FlowFlex shows how many you picked and about how many contacts that is.
* **Quick import:** got a fresh CSV or Excel file of up to 5,000 contacts? Click **Quick import** to upload it as a new group. Set **Default country code** for numbers without `+`; invalid, non-mobile and duplicate numbers are skipped for you.

For **Marketing** templates, contacts who opted out of WhatsApp marketing are excluded automatically, and FlowFlex shows how many.

If a segment is still updating, FlowFlex says so under the field. You can keep editing and save the draft, and you can publish once the segment is ready.

### Schedule

* **When should it start?** Choose **Start now** (recommended) to start within 10 minutes of publishing, or **Schedule for later**.
* **Start day and time** and **Time zone**: shown for **Schedule for later**. The time can't be in the past. Choose the time zone your customers live in.
* **Messages per day:** how many messages go out each day. FlowFlex suggests 75% of your channel's Meta daily limit, because chats, automations and other broadcasts that send templates share the same limit. Click **Use suggested** to go back to it. It can't be higher than your channel's limit.
* **Retry failed messages:** on for new broadcasts. Messages that fail because of Meta limits are tried once more after 48 hours. This adds 2 days to the schedule.

**Your schedule** shows the audience, the messages per day, when it **Starts**, and when it **Ends around**. The end date is worked out from the audience and the daily limit, so you don't set it yourself. To finish by a fixed date, click **Edit** next to **Ends around** and pick a day; FlowFlex lowers the daily limit to match, or tells you if the date is too soon for your channel's limit.

## 3. Review & publish

<figure><img src="../.gitbook/assets/publish-modal.png" alt="Publish broadcast? dialog with the start date, daily limit and finish date, and a Send a test message button, over the Review &amp; publish summary"><figcaption><p>The Publish broadcast confirmation with a test message</p></figcaption></figure>

1. Check the **Broadcast summary**: the channel, template, audience, **Retry failed messages**, **Estimated cost**, and **Your schedule**.
2. Click **Publish broadcast**. The **Publish broadcast?** dialog says how many people it goes to, how many a day, when it starts and about when it finishes.
3. **Send a test first.** Click **Send a test message**, enter your own number in **Test recipient**, and click **Send**. FlowFlex confirms **Test message sent**. Check the message on your phone: variables, fallbacks, media, buttons, and links.
4. Click **Yes, publish**.

While FlowFlex gets a large audience ready, the broadcast page shows **Preparing recipients**. The broadcast is scheduled as soon as its recipients are ready, which can take a few minutes.

Publishing is blocked if:

* the wallet balance is below the minimum (**Insufficient wallet balance**);
* the template is no longer Approved, or its quality is low;
* the channel is Blocked, or its quality is low;
* a segment in the audience is still updating;
* a Quick import is still processing.

## Estimated cost

FlowFlex shows what the broadcast should cost, in message credits, before you publish:

* **Estimated cost** in the **Broadcast summary**, such as "About 1,250.00 credits if every message is delivered (approximate)";
* the same amount beside the bar in **Your schedule**;
* in the **Publish broadcast?** dialog when you publish a draft from its broadcast page.

The estimate assumes every message is delivered. Failed messages aren't charged, so the final cost is usually a little lower. If Meta bills your business directly for this channel, no estimate is shown.

If the estimate is more than your available balance, FlowFlex warns you and offers **Recharge wallet**. You can still publish: when you do, FlowFlex sets aside the estimated cost from your balance, as far as it goes, and any batches the balance can't cover wait until you recharge. See [Waiting for recharge](results-and-errors.md#waiting-for-recharge).

Your rates are on the **WhatsApp message charges** page in **Billing**; see [Billing and wallet](../account/billing-and-wallet.md).

> [!WARNING]
> Recharge before you publish a large broadcast. If the balance runs out partway, sending pauses until you recharge, and customers get the message later than you planned.

## What your customers see

At 10:00 AM on 20 October, John Smith's phone lights up with "Hi John, the Bluebell Goods Winter Sale is live… Your order RS-2048 qualifies for early access", along with **Shop now**, an offer code to copy, and an opt-out button. A customer whose name you don't have sees "Hi there", and one with no orders sees "your last order". By the next morning, the broadcast's report shows who read it and who tapped **Shop now**, and the team can send a follow-up to just those people.

## See also

* [Results and errors](results-and-errors.md): what each number and error means.
* [Follow up on a broadcast](results-and-errors.md#follow-up-on-a-broadcast): send a follow-up to everyone who read, replied, tapped a button or tapped a link.
* [List fields](../audience/fields.md): keep several items per contact and choose which one a message uses.
* [Segments](../audience/segments.md): build a segment of everyone who **Clicked** or **Read** this broadcast.
* [Broadcast guidelines](broadcast-guidelines.md): keep your number healthy as you send more.
