---
description: "Add many contacts, or many list items, at once from a CSV or XLSX file, and download contacts as a CSV."
---

# Import and export

An import reads a file of contacts, lets you match its columns to FlowFlex fields, and adds the contacts to your audience, and to a group if you choose. It can also add items to a [list field](fields.md#list-fields). An export creates a CSV of the contacts you pick, ready to download.

Bluebell Goods keeps its customers in a spreadsheet with a `city` column. Alex Lee uploads it to the London branch, sends the contacts to the group `Repeat buyers – Oct 2026`, and keeps `city` as a custom field so the team can later build a segment of London customers.

## Prepare your file

| Rule         | Limit                                                |
| ------------ | ---------------------------------------------------- |
| Format       | CSV or XLSX. For XLSX, only the first sheet is read. |
| Rows         | Up to 100,000 data rows                              |
| Size         | Up to 10 MB                                          |
| Header row   | Required. The first row must hold the column names.  |
| Phone column | Required. Every contact needs a phone number.        |

Click **Download sample CSV** on the **Upload** step for a ready-made template. Bluebell Goods' file looks like this:

```csv
name,phone,email,tags,city
John Smith,+442079460101,john@bluebell.example,"repeat-buyer",London
Jane Doe,9000000002,,"repeat-buyer,new",Singapore
Sam Wilson,+442079460103,,new,Leeds
```

Separate several tags in one cell with commas. Jane Doe's number has no `+`, so it needs a default country code.

## Import contacts

Go to **Audience** → **Imports** → **Import contacts**. The **Import audience** page has three steps: **Upload**, **Map columns** and **Confirm**. To see it in action first, click **Watch a demo** on the **Imports** tab.

### Step 1: Upload

<figure><img src="../.gitbook/assets/import-upload.png" alt="Import audience step 1, Upload, with the destination options and a drop zone for a CSV or XLSX file"><figcaption><p>Import audience, step 1: Upload</p></figcaption></figure>

1. Choose the **Destination**:
   * **To a group**: add the contacts to a group too. Pick it in **Select group**, or click **+ Create new group**. A group name can have up to 80 characters. This is the default.
   * **All contacts**: import to the main audience only.
   * **Into a list field**: each row adds or updates one item on a contact. This option shows once the branch has a list field. See [Import items into a list field](import-export.md#import-items-into-a-list-field).
2. **Assign owner** (optional): pick a team member to own every imported contact. Leave **Not assigned** to skip.
3. **Default country code** (optional): pick a country for numbers written without `+`. Numbers that already include a country code stay unchanged.
4. Drop the file on the box, or click **Click to upload**. FlowFlex previews the first rows.
5. Check the summary under the preview, then click **Next: Map columns**.

The summary tells you what will happen:

* **Phone column detected: phone** means FlowFlex found the phone column by its name. Many common names work, such as `Phone`, `Mobile No.`, `Contact No`, `WhatsApp number` or `MSISDN`. See [Step 2: Map columns](import-export.md#step-2-map-columns).
* **No phone column auto-detected. Map the phone column in the next step.** means you choose the phone column yourself in step 2. Phone numbers are then checked when the import runs.
* **N unique rows ready to import** counts rows with a valid, unique phone number: the number of contacts the import will create or update.
* **N local-format numbers will use United Kingdom (+44)** means numbers without `+` get the default country code.
* **N local-format numbers have no default country code selected.** means you should pick a **Default country code**, or these rows may be skipped.
* **N rows have an invalid phone number — they will be skipped.** Fix these numbers in the file, or accept that they're skipped.
* **N rows repeat a phone number from earlier in the file — each number is saved as one contact.** The first row for each number is used, and the repeats are listed as warnings in the errors and warnings file.

To use a different file, click **Replace**.

If the file can't be used, you see one of these errors. Click **Try a different file** to start again.

| Error                       | Cause                                 | Fix                                          |
| --------------------------- | ------------------------------------- | -------------------------------------------- |
| **Unsupported file format** | The file isn't CSV or XLSX            | Save it as CSV or XLSX                       |
| **File too large**          | Over 10 MB                            | Split the file and import in batches         |
| **Too many rows**           | Over 100,000 rows                     | Split the file and import in batches         |
| **No data rows**            | Headers but no contacts               | Add at least one contact                     |
| **Couldn't read the file**  | No header row, or the file is damaged | Check the header row and save the file again |

### Step 2: Map columns

<figure><img src="../.gitbook/assets/import-map-columns.png" alt="Import audience step 2, Map columns, with name, phone, email and tags matched to FlowFlex fields and the city column left out"><figcaption><p>Import audience, step 2: Map columns</p></figcaption></figure>

Each column in your file is one row here, and FlowFlex matches common column names for you. The counter shows how many columns are selected, such as **4 of 5 columns selected**, and the **Status** column shows a tick when a column is mapped.

1. Tick **Import** for each column you want. Unticked columns are skipped.
2. In **Import as**, pick a field for each column. Type to search the list. It has three groups:
   * **FlowFlex fields:** built-in fields such as **Phone**, **Name** and **Tags**.
   * **Custom fields:** custom fields your branch already has. A column with the same name as one of them is mapped to it automatically. If a column also matches a built-in field, the built-in field wins.
   * **New:** **New custom field** creates a custom field from the column. See [Keep other data as custom fields](import-export.md#keep-other-data-as-custom-fields).
3. Make sure one column is imported as **Phone**. Until then you see **Phone is required. Check the phone column and import it as Phone before continuing.**
4. Click **Next: Confirm**.

When you map **Country**, FlowFlex checks the values against its list of countries. If some aren't recognised, you see a warning such as **12 rows have a country we don't recognise**, with the values and their row counts. Those rows are imported without a country, and each is listed as a warning in the errors and warnings file. Use common English country names, such as `India`, `United Arab Emirates` or `South Korea`; country codes and common short forms, such as `IN` or `UAE`, work too and are saved as the full name.

| FlowFlex field                 | Column names matched automatically                                                                             | Notes                                                                                                                          |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Phone**                      | phone, phone number, phone no, mobile, mobile number, mobile no, cell, telephone, tel, contact, contact number, contact no, whatsapp, whatsapp number, msisdn | Required. With country code, or use the default country.                                                                       |
| **Name**                       | name, full name, contact name, first name, display name                                                        |                                                                                                                                |
| **Email**                      | email, email address, email id, mail                                                                           | Invalid emails are left empty                                                                                                  |
| **Country**                    | country, country name                                                                                          | Common English country names. Values that aren't recognised are left empty.                                                    |
| **State**                      | state, region, province                                                                                        |                                                                                                                                |
| **Note**                       | note, notes, comment, comments, remarks                                                                        |                                                                                                                                |
| **Tags**                       | tags, tag, labels, label                                                                                       | Comma-separated. Missing tags are created.                                                                                     |
| **Address line 1**             | address, address 1, address line 1, street                                                                     |                                                                                                                                |
| **Address line 2**             | address 2, address line 2                                                                                      |                                                                                                                                |
| **WhatsApp marketing consent** | whatsapp consent, whatsapp marketing consent, whatsapp subscribed                                              | `no`, `false`, `0`, `n`, `opt-out`, `opted out`, `unsubscribe` or `unsubscribed` means off. Anything else, or empty, means on. |
| Custom fields                  | A column with the same name as an existing custom field                                                        | Under **Custom fields** in **Import as**. Any other column can become a **New custom field**. See below.                      |

Matching ignores capitals, spaces and punctuation, so `Mobile Number` and `Mobile No.` both match **Phone**. Newer phone number ranges are recognised too.

When you map **Country**, you can tick **Use this country column to detect phone country codes**. Numbers without `+` then use each row's country.

#### Keep other data as custom fields

Keep any other data, such as `city` or `last_order_date`, as a custom field.

* **The custom field already exists:** pick it under **Custom fields** in **Import as**. If the column has the same name, it's already picked for you.
* **It's a new field:** under **New**, pick **New custom field**, then type the name in **Custom field name**. FlowFlex suggests one from the column name, in lowercase with underscores, such as `lead_source`. Change it if needed.

A new custom field is created when the import runs. It then appears in the [Fields](fields.md) tab, as a column in **Contacts**, on the contact's **Custom data** tab, and as a field in filters and [segments](segments.md). Custom fields created by an import are text fields; to compare them as numbers, change the type to **Number** in the Fields tab.

You can't use names already used by built-in fields, such as phone or email. You see **"name" is reserved — it would collide with a built-in field. Pick a different name.**

### Step 3: Confirm

1. Check the mappings, listed as **Your imported headers** and **FlowFlex profile headers**. Click **Previous** to change anything.
2. Click **Import contacts**. You see **Import queued** and how many contacts are on the way.
3. Click **Done**.

FlowFlex sends a notification when the import finishes, with a link to the errors and warnings file if any rows weren't imported as their own contact. If you see **Import didn't start**, your file and mapping are kept; click **Retry**.

## Contacts that already exist

A row whose phone number already exists in the branch doesn't create a new contact. It updates the existing one instead:

* **Name and mapped custom fields:** updated when the file has a value. An empty cell never erases what the contact already has. If the same phone number appears more than once in the file, the first row is used.
* **Destination group:** the contact is added to the group.
* **Owner:** set to the **Assign owner** choice, if you picked one.
* **WhatsApp consent:** not changed, unless the consent column says `no`, which turns it off.
* **Email, tags, country, state, note and address:** not changed.

When Alex imports the file again with a corrected name for Sam Wilson and a new `city` value, Sam's name and `city` are updated. Sam's email and tags stay as they were.

> \[!NOTE] An import never re-subscribes a contact who opted out. FlowFlex keeps the opt-out even if the contact appears in a later import with `yes`. The contact can subscribe again only themselves, for example by sending your opt-in keyword, if you've set one up.

## Import items into a list field

An import can also fill a [list field](fields.md#list-fields): each row becomes one item on the contact whose phone number is in the row. Bluebell Goods, for example, imports a file of orders with each customer's phone number into its `Orders` list.

1. On the **Upload** step, choose **Into a list field** and pick the list in **Select list field**.
2. Upload the file. A phone number that appears on several rows isn't a duplicate here: each row is another item of the same contact, so the summary reads **N rows ready to import**.
3. On **Map columns**, import the phone column as **Phone**, under **Contact**: it finds the contact, and creates one if the number is new. Match the other columns to the list's fields, under **Item fields**. If the list has an ID field, a column must be matched to it: until then you see **Match a column to *ID field*: it identifies each item.**
4. On **Confirm**, the mapping shows **Phone (finds the contact)** and the list's fields. Click **Import items**.

How rows are saved:

* **List with an ID field:** a row whose ID the contact already has updates that item, and a new ID adds an item. Importing the same file again updates the items instead of adding copies. If two rows of the file have the same ID for the same contact, the later row updates the same item and is listed as a warning.
* **List without an ID field:** every row adds a new item, so importing the same file twice adds every item twice.
* **Empty cells** leave the item's value as it is.
* **Dates** can be written as `2026-11-26`, `26/11/2026` (day first), `26 Nov 2026` or `Nov 26, 2026`.
* **A value that doesn't fit its field**, such as a date that can't be read, text in a number field, or text over 1,000 characters, is left out and listed as a warning. The rest of the row is still saved.
* A row is skipped, and listed in the errors and warnings file, when its phone number is invalid or the contact already has 500 items in the list.

The import history shows the number of items and the list, such as **240 items · Orders**. **Assign owner** isn't available for imports into a list field. Lists that an integration keeps up to date, such as Shopify orders, can't be imported into.

## Errors and warnings

Every row of your file is accounted for: the contacts the import created or updated, plus the rows in the errors and warnings file, add up to every row that isn't blank.

A row is skipped, and listed as an **error**, when:

* **It has no phone number:** the phone cell is empty.
* **The phone number is invalid:** it has the wrong number of digits, or no country code and no default country.

A row is imported but listed as a **warning** when:

* **It repeats a phone number:** an earlier row of the file has the same number. The contact is saved once, from the first row.
* **Its country isn't recognised:** the contact is imported without a country.

Bad optional data, such as an invalid email or an unknown country, never stops a row from being imported: the value is left empty.

## Import history

The **Imports** tab lists past imports under **Import history**, with their **Name**, **Audience count**, **Status** and **Import date**. **Audience count** counts each phone number once: the contacts the import created or updated. For an import into a list field, it shows the items instead, such as **240 items · Orders**. The status is **Pending** while the import runs, **Completed** when it's done, or **Failed**. Search with **Search file name**, and click **Refresh** to update statuses.

From each row you can download the original file (**Download the file**), download the errors and warnings file (**Download the errors & warnings file**, red icon) when there are any, or delete the record from the ⋯ menu. To delete several records, select them and choose **Delete Selected**.

The errors and warnings file is a CSV of the rows that weren't imported as their own contact, with an `error` column for skipped rows and a `warning` column for rows that were imported with a problem. Fix the skipped rows and import that file again.

> \[!TIP] To create a group from a file while building a broadcast, use **Quick Import** in [Send a broadcast](../broadcasts/send-broadcast.md). It follows the same file rules, and shows the same country check before you import.

## Export contacts

Exports run in the background, and you get a notification when the file is ready. Start one from where your contacts are:

* **Selected contacts, or all contacts that match a filter:** in **Contacts**, select contacts (or **Select All**), then **More actions** → **Export**. In **Export audience**, choose the columns for the file, then click **Export**.
* **One group:** open the group, then ⋯ → **Export group** → **Confirm**.
* **One segment:** open the segment, then ⋯ → **Export segment** → **Confirm**.
* **One contact:** open the contact, then ⋯ → **Export profile**.

In **Export audience**, columns are grouped under **Contact fields**, **Custom fields** and any integrations. The usual columns are ticked to start with. Tick a group's name to take all its columns, use **Search columns** to find one, click **Select all** for every column, or **Reset** to go back to the usual set. The count, such as **12 of 30 columns selected**, shows what goes in the file, in the order listed. Custom fields whose names differ only in capitals are exported as one column.

To download it, go to **Audience** → **Exports**. The table shows each export's **Name**, **Audience count**, **Status** and **Export date**. Click the download icon to get the CSV, or delete the record from the ⋯ menu. Search with **Search exports**, and to delete several records, select them and choose **Delete Selected**.

Exports from a group, a segment or one contact hold the contacts' main fields, such as name, phone, email, marketing consent and tags.

> \[!WARNING] Exports contain personal data. Store and share them only as your privacy policy allows.

## See also

* [Contacts](contacts.md): add or edit one contact at a time.
* [Groups](lists.md): manage the groups you import into.
* [Fields](fields.md): manage custom fields and list fields.
* [Segments](segments.md): group imported contacts by custom fields such as `city`.
* [Send a broadcast](../broadcasts/send-broadcast.md): send to the contacts you imported.
