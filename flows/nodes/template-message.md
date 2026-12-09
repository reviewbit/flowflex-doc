---
description: "Write a WhatsApp template inside the flow, fill it with each customer's details, and send it in every flow language."
---

# Template message

## When to use it

Use a template message for order updates, reminders, one-time codes and marketing, and whenever you message a customer outside the 24-hour reply window. When Bluebell Goods' order system reports a shipment, the flow sends a shipping update, so John Smith receives "Hi John, your order ORD-48213 from Bluebell Goods has been shipped. It should reach you by 18 Oct."

You write the template right in the step. WhatsApp reviews it when you activate a [worker](../workers.md) that uses the flow, on that worker's WhatsApp number, so one flow can run on several numbers. See [Template guidelines](../../whatsapp/template-guidelines.md) for what WhatsApp approves.

## Set it up

1. Add **Template message** from **WhatsApp Blocks** and open it. Give it a **Node label**, such as `Shipping update`.
2. In **Destination number**, insert the customer's phone field from the trigger. For a reply to an incoming WhatsApp message, use **Trigger** → **from**.
3. Under **Template message**, choose the **Type**: **Update** for orders, bookings and account updates, **Marketing** for offers, or **Login code** for one-time codes. Then choose the **Language**.
4. Optionally choose a **Header**: **Text**, **Image**, **Video**, **Document** or **Location**. For a media header, upload a sample file. To send a different file each time, such as an invoice, choose a flow value with a public file link in **Different file per message**.
5. Write the **Message**. Insert flow values with the variable picker, as in other message steps: type `Hi `, insert the customer's first name, and so on. Each inserted value becomes a template variable.
6. Optionally add a **Footer**: fixed text only, up to 60 characters.
7. Optionally add buttons (see below).
8. Under **Fill the variables**, check the value from the flow for each variable, and enter a **Sample for review**, such as `ORD-48213`. WhatsApp's reviewers see the samples, not your customers.
9. Check **WhatsApp review check**. It applies Meta's template rules as you write; fix anything it lists.
10. Check the **Live WhatsApp preview** and click **Save changes**.

New Template steps wait 24 hours for a reply by default. Untick **Wait for specific time** if nothing should wait. See [Wait for and validate a reply](../response-wait.md).

### Buttons

Under **Buttons**:

- **Add reply button:** a quick reply, up to 3. Each reply button becomes a path on the canvas.
- **Add link button:** opens a web page. Click **+ Add value** to fill the end of the link from the flow, such as an order ID, and give a sample for review.
- **Add Send WhatsApp message button:** opens a WhatsApp chat. Set the **WhatsApp number** (required) and the **Opening message** (optional) right under the button. Each can be fixed text or a flow value, and needs no sample.

A template can have up to 2 link and Send WhatsApp message buttons in all.

Bluebell Goods' delivery update has a **Chat with your courier** button: a Send WhatsApp message button whose number is the courier's phone from the order system, and whose opening message is "Hi, I'm asking about order " followed by the order number.

### Login codes

For **Login code**, WhatsApp writes the message ("123456 is your verification code.") with a **Copy code** button. Choose the flow value that holds the code under **The code**, never a fixed code. You can add "For your security, do not share this code." and **Code expires after** a number of minutes.

## Write it in other languages

If the flow has [more than one language](../flow-languages.md), the step shows **Languages**. Pick a language to write this template in it. Each language is its own template for WhatsApp: it keeps the default's type and buttons, and only the words change. Customers whose language is set to it get that template. Leave it empty to send the default template, or click **Remove the <language> template**.

## Reminders

A waiting Template step can send up to three reminders if there's no reply. A reminder more than 24 hours after the question must be a template, which you write in the step. See [Send reminders](../response-wait.md#send-reminders).

## Older steps with an approved template

Steps created before templates could be written in the flow show **Approved template** with an **Older step** label. They use one approved template from your **Templates** list, so they only work on that WhatsApp account's numbers, and they send in that template's own language. Fill each placeholder, such as `{{1}}`, with Insert Variable. See [Fill a template placeholder](../using-variables.md#fill-a-template-placeholder).

Click **Write this message in the flow instead** to switch the step to the editor above.

## Connect it

A template with reply buttons has one output per button, named after the button. A template without reply buttons has **Next step**. If the step waits, connect **No response** too. Link and Send WhatsApp message buttons open a page or a chat, so they don't get their own output.

## After you activate a worker

When you activate a worker, each template written in the flow is created on the worker's WhatsApp number and sent to WhatsApp for review, usually approved within minutes. The worker shows **Waiting for WhatsApp to approve** until then, and goes live by itself once approved. If WhatsApp rejects a template, edit it in the flow, publish, and activate the worker again. See [Workers](../workers.md#notices).

## See also

- [Set up WhatsApp messages](../whatsapp-message-setup.md)
- [Flow languages](../flow-languages.md)
- [Template guidelines](../../whatsapp/template-guidelines.md)
- [My template is missing](../../help/troubleshooting.md#why-cant-i-find-my-template)
