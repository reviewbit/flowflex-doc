---
description: "Connect your other systems to FlowFlex, so events such as a new order start your flows automatically."
---

# Integrations overview

Connect your other systems to FlowFlex, so events such as a new order start your flows automatically, and your flows can call those systems back.

An integration links FlowFlex to another system. Some work inwards: the system sends FlowFlex an event when something happens, such as an order being placed, and the flows that listen for that event run. Others work outwards: a flow step calls the system, for example to look up an order or add a row to a spreadsheet. Go to **SETTINGS** → **Integrations** to see what you can connect and to manage what you've set up.

Rangoli Store takes orders on its own website. The team creates a custom integration called `Rangoli Order Events` with one event, `order.placed`. When John Smith places order `RS-1042`, the website sends that event to FlowFlex, and a flow sends John a WhatsApp confirmation with the order number and total.

## How it works

1. Create an integration and list the events your system will send.
2. Your developer sends those events to FlowFlex, using the integration's webhook URL and credentials.
3. In the flow builder, pick the integration and event as the flow's trigger, then put the flow to work with a worker.
4. Each time an event arrives, the flow runs with that event's data.

## The Integrations page

* **Create integration** (top right) and **Build a custom connection** (on the intro card) both start a new custom integration.
* The filter switches between **All integrations**, **Custom** and **Apps**. Use **Search integrations** to find one by name.
* **Your custom integrations** lists the integrations you've created, with the number of connections.
* **App directory** lists ready-made apps. Click **View integration** to open one. Once an app has connections in this branch, its card shows **Connected**, a count such as **1 of 2 connected**, or **Reconnect needed** when none of them works. Apps marked **Not available yet** can't be connected yet.

<figure><img src="../.gitbook/assets/integrations-page.png" alt="Integrations page with the Rangoli Order Events custom integration and an App directory with apps such as Google Sheets, NocoDB and Zoho"><figcaption><p>The Integrations page</p></figcaption></figure>

## What you can connect

* **Custom integrations:** start flows from any system, such as your website, order system or CRM, through a webhook or the FlowFlex SDK. Each integration has its own API key and secret. See [Set up a custom integration](custom-integration.md).
* **API connections:** save an API's address and credentials once, and call it from flow API steps without showing the secret. See [API connections](api-connections.md).
* **Shopify:** to connect your Shopify store, contact FlowFlex support, and the team will set it up with you.

Some apps are switched on for each organisation by FlowFlex, so you may not see them. To use one, contact FlowFlex support:

* **Meta Ads:** read ad, ad set and campaign details in flows and report conversions to Meta. See [Meta Ads](meta-ads.md).
* **Google Sheets:** connect a Google account to add, find and update rows in your spreadsheets from flows. The account must be able to open and edit each sheet a flow uses.
* **ERPNext:** sync ERPNext and Frappe CRM leads, start flows when a lead changes, and update leads from flows.

## Your custom integrations

Each custom integration has a card with its logo, name and description.

* The **Custom** tag means the integration is active. A **Revoked** tag means it no longer accepts events. See [Revoke an integration](custom-integration.md#revoke-an-integration).
* Click **Manage connection** to see its events, options and credentials.

## Get started

* [Set up a custom integration](custom-integration.md): create the integration, its events and its credentials.
* [API connections](api-connections.md): let flows call your own systems.
* [Developer quick start](../developers/quick-start.md): send your first event and see a WhatsApp message go out.
* [Install and use the SDK](../sdk/overview.md): send events from JavaScript or Python.

## Integrations belong to a branch

Integrations and app connections are saved per branch. An integration set up in the Kochi branch doesn't appear in the Bengaluru branch. To work in another branch, switch branch first. See [Branches](../account/branches.md).

## Permissions

You see **Integrations** in the sidebar only if your role includes **Integration view**. The other actions need:

* **Integration create:** create a custom integration, or add an app connection.
* **Integration edit:** edit a custom integration or regenerate its credentials, or edit an app connection.
* **Integration delete:** revoke or delete a custom integration, or remove an app connection.

To change what a role can do, see [Roles and permissions](../account/roles-and-permissions.md).

> [!NOTE]
> If your plan isn't active, clicking a sidebar item shows **Upgrade Required**. Choose a plan to continue. See [Plans and add-ons](../account/plans-and-add-ons.md).

## See also

* [Set up a custom integration](custom-integration.md)
* [API connections](api-connections.md)
* [Meta Ads](meta-ads.md)
* [Developer quick start](../developers/quick-start.md)
* [Choose the trigger](../flows/triggers-and-variables.md)
