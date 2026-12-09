---
description: "Create a WhatsApp message template and send it to Meta for approval, so you can use it in broadcasts."
---

# Create a template

A template is a message Meta has approved in advance. You need one to message customers outside the 24-hour window after they last wrote to you, and for every broadcast. Each template belongs to one channel's WhatsApp Business Account (WABA), so another WABA can't use it. Meta usually reviews a template within minutes, but it can take up to 24 hours.

For the Winter sale, Jordan Brown, Bluebell Goods' marketing manager, creates `winter_sale_2026_en`: a Marketing template with a winter banner, a **Shop now** link and an opt-out button. It is approved within minutes, and the team builds the broadcast the same afternoon.

Read the [Template guidelines](template-guidelines.md) before you submit. They cover the most common reasons Meta rejects a template.

## Create the template

Go to **Templates** → **Create template**. The wizard has four steps: **Select channel**, **Set up template**, **Edit template** and **Submit for review**.

### 1. Select channel

<figure><img src="../.gitbook/assets/template-select-channel.png" alt="Create template step 1, Select channel, with the Bluebell Goods WhatsApp channel and its business account chosen"><figcaption><p>Create template, step 1: selecting the Bluebell Goods channel</p></figcaption></figure>

Pick a **Connected** channel. The template is created in that channel's WABA.

### 2. Set up template

Choose a **Template category**. Meta charges by category, and it re-categorises templates whose content doesn't match the category you chose.

* **Marketing:** promotions, offers, launches, re-engagement and newsletters, such as a sale announcement or an abandoned cart with a discount. Send only to customers who have opted in.
* **Utility:** updates about something the customer already did or bought, such as an order confirmation, shipping update or appointment reminder. One promotional sentence makes it Marketing.
* **Authentication:** one-time passwords only. Meta fixes the content.

For worked examples, see [Choose the right category](../broadcasts/broadcast-guidelines.md#choose-the-right-category).

### 3. Edit template

<figure><img src="../.gitbook/assets/template-edit.png" alt="Edit template step with the name winter_sale_2026_en, English language, Standard format and the sale message body, beside a live WhatsApp preview"><figcaption><p>Create template: editing the Winter sale template</p></figcaption></figure>

First fill in **Template details**:

1. Enter a **Template name**: 5 to 512 lowercase letters, numbers or underscores. Spaces become underscores. Names must be unique in the WABA for each language, so use a pattern such as `winter_sale_2026_en` or `order_shipped_v1`.
2. Pick the **Language** of the content. For several languages, create one template per language with the same name.
3. For a Marketing template, pick a **Template format**: **Standard** (one message) or **Carousel** (2 to 10 swipeable cards).

Then write the message. The preview shows how it will look on the customer's phone, including Arabic and other right-to-left text.

| Part    | Required | Limits in FlowFlex                                                                                                                                                                                      |
| ------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Header  | No       | **None**, **Text** (60 characters, up to one variable `{{1}}`), **Image** (JPEG/PNG, 5 MB), **Video** (MP4/3GPP, 16 MB), **Document** (PDF/Office/txt, 100 MB) or **Location** (filled in at send time) |
| Body    | Yes      | 1,024 characters. Variables `{{1}}` to `{{15}}`, numbered only.                                                                                                                                         |
| Footer  | No       | 60 characters, no variables                                                                                                                                                                             |
| Buttons | No       | Up to 10 buttons, 25 characters of text each. More than 3 show as a list. See [Buttons](create-template.md#buttons).                                                                                    |

Every variable needs a sample value. Meta reviews the template using these samples, so make them realistic: `John` for a name, `ORD-48213` for an order ID, never `test` or `abc`.

#### Buttons

The **Buttons** section is optional. Click **Add button** and pick a type from **Quick reply buttons** or **Call-to-action buttons**. Each button is one row: its **Type**, its **Button text**, and below them the fields only that type has. Quick replies and actions are listed in their own groups, **Quick replies** and **Actions**, because WhatsApp requires each kind to stay together. Drag a row by its handle to reorder it within its group, and click the bin icon to remove it. A line under the buttons shows what you've used, such as "4 of 10 buttons · 2 of 2 website, WhatsApp or Call a number".

| Button                                            | Limit                     | Notes                                                                                                                                                                                                                                          |
| ------------------------------------------------- | ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Quick reply → **Marketing opt-out** (Recommended) | 1, Marketing only         | The button text is your STOP keyword. Tapping it unsubscribes the contact automatically. Add it to every Marketing template.                                                                                                                   |
| Quick reply → **Custom**                          | –                         | Free text such as "Yes, interested". Replies arrive in **Conversations**.                                                                                                                                                                      |
| **Visit website**                                 | 2 link buttons in total   | The link starts with `https://` or `http://`. **Static** URL, or **Dynamic** URL that adds `{{1}}` at the end, for example `https://bluebell.example/order/{{1}}`. FlowFlex converts links to a tracked short link to count clicks.             |
| **Send WhatsApp message**                         | 2 link buttons in total   | Opens a WhatsApp chat with a number you choose, with an opening message already typed. See [Send WhatsApp message button](create-template.md#send-whatsapp-message-button).                                                                    |
| **Call a number (per send)**                      | 2 link buttons in total   | Opens the phone's dialer with a number you can change on every send. See [Call a number (per send) button](create-template.md#call-a-number-per-send-button).                                                                                  |
| **Call Phone Number**                             | 1                         | One fixed number, set in the template. Pick the country in the **Phone number** field, then type the number.                                                                                                                                  |
| **Copy offer code**                               | 1, Marketing only         | Up to 15 characters. Not shown on WhatsApp Web.                                                                                                                                                                                                |

WhatsApp counts **Visit website**, **Send WhatsApp message** and **Call a number (per send)** as link buttons, so a template can have 2 of them in total, in any mix. The **Add button** menu marks the last two with "Counts as a website button".

Every button needs a label of up to 25 characters, and no two buttons can have the same label. Each new button starts with a label you can change, such as **Visit website**, **Send WhatsApp message** or **Call now**. FlowFlex groups quick replies together automatically, as WhatsApp requires.

##### Send WhatsApp message button

This button opens a WhatsApp chat with a number of your choice, with an opening message already typed for the customer. Use it to send customers to another WhatsApp number, such as a branch or a salesperson, without hard-coding that number in the template.

Bluebell Goods' Winter template has a **Chat with your store** button. Each customer's broadcast fills in the number of their nearest branch, so customers in London reach the London counter.

Fill in the **Sample values**:

* **WhatsApp number:** required. Pick the country in the field, then type the number, for example `+44 20 7946 0101`. It must have 6 to 20 digits with the country code.
* **Opening message (optional):** up to 500 characters, such as `Hi, I'd like to know more`.

You can set a different number or message each time you send the template: in a broadcast, map them to an audience field or type a value. The sample values are used whenever a send leaves them empty. FlowFlex checks the number when you send. If it's not 6 to 20 digits, you see **Enter a WhatsApp number with its country code, 6 to 20 digits.**

##### Call a number (per send) button

This button opens the customer's phone dialer with a number you can change for every send, for example the phone of the agent who owns the contact. Fill in a **Sample phone number** with its country code. It's used whenever a send leaves the number empty.

WhatsApp shows this button as a link button, with a link icon. If you want the call icon and the number is the same for everyone, use **Call Phone Number** instead.

#### Carousel

A carousel has 2 to 10 cards. All cards use the same header type (all images or all videos) and the same buttons as Card 1, with 1 or 2 buttons per card. A carousel has no header, footer or buttons outside the cards.

Each card's body can have up to 160 characters and up to 2 line breaks. The card shows a character count, and a card over either limit is marked in red, for example "Body has 3 line breaks. WhatsApp allows up to 2, so join some lines." Fix it before you submit. Spaces and blank lines at the start and end of a card's body are removed when you submit.

#### Authentication

The text is fixed. You can add a security recommendation and a code expiry time (1 to 90 minutes). A copy-code button is added automatically.

### Check the template before you submit

Beside the preview, FlowFlex checks the template against the rules WhatsApp reviews. The panel doesn't appear for Authentication or Carousel templates, or while the body is empty.

* **Ready for WhatsApp review:** "No problems found with the rules WhatsApp checks."
* **Before you submit:** a list of problems, each with a fix. **Will be rejected** means Meta will refuse the template as it is. **May be rejected** means Meta might refuse it, or treat it differently.

Problems marked **Will be rejected** block **Review template** and **Submit for review**, and the first one shows in a red alert. Fix them to continue. A **May be rejected** problem doesn't stop you, but it's worth fixing. For example, a Utility template that reads like a promotion may be approved as Marketing instead: every send then costs the marketing rate, and customers who turned off marketing messages won't get it.

For the full list of checks, see [Template guidelines](template-guidelines.md).

### 4. Submit for review

Click **Review template**, check the template and the preview, and click **Submit for review**. You see **Template submitted for review.**, and the template appears in **Templates** with the status **In Review**.

If Meta refuses the template straight away, step 4 shows **Template could not be submitted** with the reason in plain words. For example:

* "A template with this name already exists in this language on WhatsApp. Use a different name."
* "This WhatsApp account has reached its template limit. Delete unused templates and try again."
* "A template with this name is still being deleted on WhatsApp. Use a different name or try again in 4 weeks."
* "WhatsApp is limiting template creation for this account right now. Wait a few minutes and try again."

Fix the problem and submit again. After a refusal like this, you can use the same name again.

## Duplicate a template

To start a new template from an existing one, click **Duplicate** (the copy icon) on its row in **Templates**. The create wizard opens with everything filled in: category, language, header media, body, samples, buttons and carousel cards. The name gets `_copy` at the end, such as `winter_sale_2026_en_copy`.

The copy starts on the same channel when your branch has it, and you can pick another channel. Change what you need, then submit it for review like any new template. Removing the media in the copy doesn't affect the original template.

Bluebell Goods duplicates `winter_sale_2026_en`, changes the language to Hindi and the name to `winter_sale_2026_hi`, translates the text and submits it.

## Track the review

<figure><img src="../.gitbook/assets/templates-list.png" alt="Templates list with two approved English templates on the Bluebell Goods channel: winter_sale_2026_en (Marketing) and order_shipped_v1 (Utility)"><figcaption><p>Templates list with the approved demo templates</p></figcaption></figure>

FlowFlex receives status changes from Meta automatically. Click **Sync from Meta** on a row, or **Refresh**, to pull them sooner. Each row also has an eye icon to preview the template, **Duplicate** and delete.

| Status    | Meaning                                                                           | What to do                                                        |
| --------- | --------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| In Review | Meta is reviewing it                                                              | Wait. You can't broadcast it yet.                                 |
| Approved  | Ready to use. Quality shows **High**, **Medium**, **Low** or **Quality pending**. | Broadcast it, and watch for a quality drop.                       |
| Rejected  | Meta refused it during review                                                     | Read the reason, fix the content, and submit it under a new name. |
| Paused    | Paused after negative feedback or low read rates                                  | Running broadcasts pause. Rework the content and audience.        |
| Disabled  | Disabled after repeated low quality                                               | Create a new, improved template.                                  |

Statuses follow [Meta – Template fundamentals](https://developers.facebook.com/documentation/business-messaging/whatsapp/templates/overview). To understand quality ratings and how long a pause lasts, see [Template quality](../broadcasts/broadcast-guidelines.md#template-quality).

## See also

* [Template guidelines](template-guidelines.md)
* [Send a broadcast](../broadcasts/send-broadcast.md)
* [Connect a WhatsApp channel](connect-channel.md)
