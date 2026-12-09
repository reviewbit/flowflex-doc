---
description: "Connect the Meta business that runs your ads, so flows can read ad details and report conversions back to Meta."
---

# Meta Ads

Connect the Meta business that runs your ads, so flows can read ad, ad set and campaign details and report conversions back to Meta.

> [!NOTE]
> Meta Ads is switched on for each organisation by FlowFlex. If you don't see **Meta Ads** on the **Integrations** page, or the page says **Meta Ads is not enabled for this organization.**, contact FlowFlex support.

Bluebell Goods runs click-to-WhatsApp ads for the Winter sale. Alex Lee, the Admin, connects the store's Meta business in the London branch. The team's flows can now see which ad a customer came from, and report a purchase to Meta when a customer orders, so Meta can show the ads to more people like them.

## Connect Meta Ads

1. Go to **Integrations**, find **Meta Ads** in the **App directory**, and click **View integration**.
2. Click **Connect Meta Ads**. A Meta window opens.
3. Sign in to Facebook, pick the business that runs your ads, and select the ad accounts to share. To report website, phone and other conversions, also allow conversion access.
4. When the window closes, you see **Meta Ads connected.**, and the business appears with the tag **Connected**.

If you close the window early, you see **Meta login was cancelled or denied.** Click **Connect Meta Ads** to try again.

You can connect more than one Meta business. Each one is its own card.

## What each connection shows

* **Ad accounts:** the ad accounts you shared. If you see **No ad accounts shared. Connect again and select the accounts running your ads.**, click **Connect Meta Ads** and select them in the Meta window.
* **Conversion datasets:** the datasets that conversion steps in flows can send website, phone and other events to. Click **Load datasets** to read them from your ad account. If none are found, create one in Meta Events Manager, then load again.

WhatsApp conversions aren't set up here. They're set up on the channel.

## Keep the connection working

When Meta's access runs out, the card's tag changes to **Expired**. Click **Refresh access** to renew it. You see **Access refreshed.**

To stop using a business, click the bin icon on its card and confirm **Disconnect Meta Ads?**. Flows will no longer use this connection.

> [!WARNING]
> Flows that read ad details or report conversions through a disconnected business stop doing so. Connect the business again before those flows run.

## Connections belong to a branch

Meta Ads connections are saved per branch. A business connected in the London branch isn't available in the Manchester branch, so connect it again there if that branch's flows need it. See [Branches](../account/branches.md).

## Permissions

* **Integration view:** see the **Meta Ads** page.
* **Integration create:** connect a business.
* **Integration edit:** refresh access and load datasets.
* **Integration delete:** disconnect a business.

Without access in the current branch, the page shows **You don't have integration access in this branch.** See [Roles and permissions](../account/roles-and-permissions.md).

## See also

* [Integrations overview](overview.md)
* [Connect a WhatsApp channel](../whatsapp/connect-channel.md)
