---
description: "Write one flow in several languages, translate each message, and choose a customer's language with a Set language step."
---

# Flow languages

One flow can speak several languages. You write every message in the flow's default language, add translations for the others, and use a **Set language** step to choose which language a customer gets. A message without a translation is sent in the default language.

Bluebell Goods' customers in London often prefer Malayalam. Alex Lee adds Malayalam to the order-tracking flow, translates the messages, and starts the flow with a Button message: **English** or **മലയാളം**. Each button leads to a **Set language** step, so every message after it goes out in the language the customer picked.

## Add languages to a flow

1. In the builder, open **More actions** → **Flow languages**.
2. Choose the **Default language**, the one your messages are written in.
3. Under **Other languages**, add the languages you want, such as Hindi or Malayalam. A flow can have up to 10 languages in all.
4. Click **Apply**.

Removing a language keeps its translations on each message, so adding it back restores them.

With two or more languages, a language picker appears in the canvas toolbar. It sets which language the step cards and message drawers show, so you can check each translation on the canvas.

## Translate a message

1. Open a message step, such as a Text message or Button message.
2. Pick a language with the language picker beside the message.
3. Fill in every field of **Message content** in that language: the message, header, footer, button labels or list rows.
4. Save the step.

A translation is all or nothing: fill in every field, or leave them all empty to send that message in the default language. The number, header type, paths and reply checks are shared by every language; switch back to the default language to change them.

Text reminders in a waiting step have their own **In <language>** box. Leave it empty to send the default reminder. See [Wait for and validate a reply](response-wait.md#send-reminders).

## Translate a Template step

WhatsApp approves each language as its own template. In a Template step written in the flow, pick a language under **Languages** to write the template in it. It keeps the default template's type and buttons; only the words change. Leave it empty to send the default template. See [Template message](nodes/template-message.md#write-it-in-other-languages).

## Choose the customer's language

Add **Set language** from **Other Blocks**, then open it:

1. Choose the **Language**. Messages after this step are sent in it.
2. Leave **Remember on the contact** ticked to save the language on the contact, so their next conversation starts in it. Set the **Contact number**, usually **Trigger** → **from**.
3. Click **Submit**, then connect **Next step**.

To let the customer choose, ask with a [Button message](nodes/button-message.md) or [List message](nodes/list-message.md) and put a Set language step on each option.

## Before you publish

When you publish, the dialog lists messages that aren't translated yet under **Not translated yet**. They're sent in the default language until you translate them. Publishing isn't blocked.

## See also

- [Set up WhatsApp messages](whatsapp-message-setup.md)
- [Template message](nodes/template-message.md)
- [Versions, publishing and JSON files](versions-and-portability.md)
