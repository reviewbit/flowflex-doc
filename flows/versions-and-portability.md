---
description: "Save changes as drafts, publish the version customers get, look back at earlier versions, and move a flow between workspaces as a JSON file."
---

# Versions, publishing and JSON files

Each time you save, the flow gets a new version. A draft doesn't change what customers receive until you publish it, so you can edit a live flow safely.

Bluebell Goods wants to add a **Return an item** button to its order-tracking flow. Alex Lee adds the button and clicks **Save as draft**. Customers keep getting the published version while Chris Taylor tests the draft. Once it works, Alex Lee publishes it.

## Save and publish

1. Click **Save as draft** (or press **⌘/Ctrl S**) to save a draft version. A draft can be half-built: steps not connected yet or fields left empty. The published version stays as it is.
2. Click **Publish** when the flow is ready. FlowFlex checks the whole flow, saves it, then asks you to confirm, for example **Publish version 7?**.
3. Read the dialog and click **Publish**. The new version becomes the one your customers get.

The publish dialog lists anything to fix under **Fix this first**, and things to look at under **Worth checking**, such as **Waits for a reply that nothing uses** or **Not translated yet**. When nothing is wrong it says **Everything this flow needs is ready.**

**Publish** refuses a flow with problems: the main flow needs exactly one Trigger and one End, every step connected, and a connection from every output. The problem pill on the canvas takes you to each one. See [Find your way around the builder](flow-builder.md#problems). A draft that can't be published yet still saves, with a message saying what to fix before publishing.

On the view page, **Publish** publishes the version on screen. It's hidden when that version is already published. **Show published** in the notice at the bottom takes you back to the version customers receive.

Publishing a flow doesn't create a worker for it. Workers are created and activated separately. A worker keeps running the version it was set up with: after you publish a new version, the worker shows **New version available** and you choose **Update to vN** to switch it. See [Workers](workers.md#update-to-a-new-flow-version).

## Version history

1. Open **More actions** → **Version history** to see saved versions.
2. Select a version to view it. Earlier versions are read-only.
3. Click **Edit** to go back to editing, or publish the selected version where that's offered. Publishing an earlier version asks **Go back to version N?**; your latest edits stay saved as a separate version.

A newer draft can exist while an older version is still published. Check the status before you assume your edits are live.

## Export and import JSON

1. To export, open **More actions** → **Export as JSON**. It downloads the version on screen, including an earlier one. Export works in view mode.
2. To import, open the flow in edit mode and choose **Import from JSON**. The file replaces what's on the canvas.

Exports leave out settings that belong to your workspace. Read the notice, then set those fields again in the destination workspace. An imported flow needs exactly one Trigger and one End. Review variables, integrations and every connection before you publish. A file exported from a flow with [subflows](subflows.md) brings its subflows with it.

## See also

- [Build your first flow](building-a-flow.md)
- [Find your way around the builder](flow-builder.md)
- [Workers](workers.md)
- [Learn flow builder](learning-the-builder.md)
- [I cannot publish the flow](../help/troubleshooting.md#why-cant-i-publish-my-flow)
