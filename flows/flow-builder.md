---
description: "Find your way around the flow builder: the header, the side panel, the canvas toolbar, line settings, and the read-only view page."
---

# Find your way around the builder

The builder has three parts: a header with the flow's name and the save buttons, a side panel with every step you can add, and the canvas where you connect the steps.

Alex Lee opens Bluebell Goods' order-tracking flow to add a **Return an item** button. The flow opens on its view page, so nothing changes by accident. Alex Lee clicks **Edit**, adds the step, saves a draft for Chris Taylor to test, then publishes it.

## View page and edit page

Clicking **Open** on a flow's card opens its **view page**. It shows the published version (or the latest draft if nothing is published yet), read-only. A notice at the bottom tells you whether the version on screen is the one your customers get.

- Click a step to see its set-up in a panel on the right: what the customer sees, whether it waits for a reply, and where each output goes. Click a step name under **Where each answer goes** to jump to it.
- Hover a step and click **Edit**, or click **Edit step** in the panel, to open the editor with that step's settings open.
- Click **Edit** in the header to edit the whole flow.

## The header

The header shows only the flow's name on the left. Beside it:

- **Main flow:** switches between the main flow and its subflows. See [Subflows](subflows.md).
- **More actions** (**⋯**): **Version history**, **Flow languages**, **Import from JSON**, **Export as JSON** and **Learn flow builder ↗**.
- **Save as draft:** keeps your work as it is, finished or not. Customers keep getting the published version. **⌘/Ctrl S** does the same.
- **Publish:** checks the whole flow, saves it, then asks you to confirm before it becomes the version customers get.

See [Versions, publishing and JSON files](versions-and-portability.md).

## The side panel

The side panel on the left lists every step, grouped into **WhatsApp Blocks**, **Logic Blocks**, **Data Blocks**, **Audience Blocks**, **Other Blocks** and **Subflows**. Groups for connected integrations, such as **Meta Ads**, **ERPNext** or **Google Sheets**, appear when they're set up for your account.

The panel opens collapsed, showing only step icons. Hover an icon to see its name, or click the arrow at the panel's edge to expand it with names and **Search actions**. Click a step, or drag it onto the canvas, to add it.

## The canvas toolbar

A small bar at the top left of the canvas has:

- **Undo** and **Redo** for canvas edits.
- **Find node** (**⌘/Ctrl K**): search step names and message text. **Only steps with problems** narrows the list to steps that need fixing.
- **Tidy:** arranges the steps in the flow's direction. **Undo tidy** puts them back until your next edit or save.
- **View:** display settings (below).

The zoom controls are at the bottom left: zoom out, the zoom level (click it for **Zoom to fit**, 50%, 75%, 100% or 150%), zoom in, **Fit the entire flow**, and **Lock canvas editing**.

### View settings

Open **View** to change how the canvas looks. Apart from **Direction**, these settings are remembered in your browser only and don't change the saved flow.

| Setting | What it does |
| --- | --- |
| **Direction** | **Left to right** (the default) or **Top to bottom**. Switching re-arranges the steps, and lines enter each step at its top. Undo is available until your next edit or save. |
| **Lines** | **Square** (the default) or **Curved**. |
| **Colour each line** | Gives each line its own colour, so lines leaving one step are easy to tell apart. Off by default. |
| **Shorten lines into busy steps** | A step with four or more lines coming in, such as End, gets short links instead of long lines. Each output shows a chip, such as "→ Talk to the team", that jumps to the step. The real lines come back while you hover either end. On by default. |
| **Minimap** | Shows or hides the small map of the whole flow. |

**Keyboard shortcuts** at the bottom of the menu lists every shortcut. Press **?** on the canvas to open it too.

## Add and connect steps

- **Click a step's output** to open a small step menu beside it. Pick a step to add it already connected, or choose **Connect to an existing step…**.
- **Drag from an output** to another step to connect them. Dropping a line on empty canvas opens the same step menu.
- **Click + on a line** to insert a step between its two ends (**Insert a step here**).
- **Drag the end of a line** to move it to another step.

The step menus show each step's icon, the same as in the side panel.

## Step cards

Cards are compact: a short header, the step's description (written from its settings if you leave **Description** empty), and a row for each output. A step with more than five outputs folds the rest behind **+N more**. Each connected output has an arrow that jumps to the step it leads to, and **Back to** returns you.

Hovering a step highlights its lines and fades the rest. The badge on each card shows how many actions the step uses. See [Actions](actions.md).

## Problems

While you edit, a pill on the canvas counts problems and warnings: outputs that aren't connected, steps that never run because nothing leads to them, and errors from your last save. Use its arrows to step through them.

You can save a draft with problems. **Publish** refuses until they're fixed. A step that never runs is only a warning.

## See also

- [Build your first flow](building-a-flow.md)
- [Versions, publishing and JSON files](versions-and-portability.md)
- [Subflows](subflows.md)
- [Node reference](nodes.md)
