---
description: "Put steps you repeat into a subflow, run it from several places in the same flow, and continue along the output it ends on."
---

# Subflows

A subflow is a group of steps you build once and run from several places in the same flow. Each subflow belongs to its flow: it's saved, published, exported and imported with it.

Bluebell Goods asks for the customer's city in three places: before booking a store visit, before a home delivery, and before a return pickup. Instead of three copies of the same question, Alex Lee builds an `Ask city` subflow and runs it from a **Subflow** step in each path. When the store adds London, Alex Lee changes the list once.

## Create a subflow

1. In the header, click **Main flow** to open the canvas switcher.
2. Click **New subflow**. The subflow opens on its own canvas with a **Subflow start** step and one **Subflow output** named **Done**.
3. Add the subflow's steps between **Subflow start** and **Done**, the same way you build the main flow.
4. To rename it, open the switcher and click the pencil beside its name. Names are up to 60 characters and must be different from your other subflows.
5. Click **Main flow** (or **‹ Main flow** beside the switcher) to go back.

A subflow ends on a **Subflow output**, not on End. Each path in the subflow should finish on one.

> [!WARNING]
> A subflow can't run another subflow yet. The **Subflow** step is only offered on the main flow.

## End on a Subflow output

Each **Subflow output** becomes one output of the Subflow step in the main flow. For example, `Ask city` could end on **City chosen** or **Not served**, and the main flow continues along whichever one the customer reached.

1. Add **Subflow output** from the **Subflows** section of the side panel. It's only offered inside a subflow.
2. Open it and enter the **Output name**. The Subflow step in the main flow shows this name on its matching output.
3. Optionally, under **Values to return**, add a **Name** and a **Value** for each value later steps should use, such as `city` and the customer's reply. A value can be fixed text or a variable.

## Run a subflow from the main flow

The side panel's **Subflows** section lists your subflows by name under **Subflow**. Click or drag a name onto the canvas to add a Subflow step that already runs it, with an output for each Subflow output.

You can also add an empty **Subflow** step and open it:

1. In **Subflow to run**, pick the subflow.
2. Check **Where the flow goes next**: each output and the step its line leads to.
3. Connect every output on the canvas.

Hover a Subflow step and click **Open**, or click **Open** in its settings, to go to its subflow.

### Use the values a subflow returns

After the Subflow step, later steps can use its returned values. In [Insert Variable](using-variables.md), choose the Subflow step and pick the value. The step's settings list them under **Values you can use later**, with a copy button for each.

## Duplicate or remove a subflow

Open the canvas switcher and use the buttons beside a subflow's name:

- **Duplicate:** makes a copy, such as `Ask city copy`, and opens it. The copy isn't used by any Subflow step until you pick it in one.
- **Remove:** removes the subflow and its steps when you next save. A subflow that a Subflow step still uses can't be removed; remove or change that step first.

Each subflow in the switcher shows how many steps it has and how many times it's used.

## Save and publish

Subflows are saved with the flow: **Save as draft** and **Publish** cover the main flow and every subflow. A subflow needs exactly one **Subflow start**, connected to its first step, and at least one **Subflow output**.

Flow languages and version history belong to the main flow. Subflows use the main flow's languages.

## See also

- [Find your way around the builder](flow-builder.md)
- [Versions, publishing and JSON files](versions-and-portability.md)
- [Select and insert variables](using-variables.md)
