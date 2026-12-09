---
description: "Save an API's address and credentials once, so flow API steps can call it without anyone typing or seeing the secret."
---

# API connections

Save an API's address and credentials once, so flow API steps can call it without anyone typing or seeing the secret.

An API connection holds the base URL of one API, how FlowFlex signs in to it, and any headers it needs. In a flow, an **API** step picks the connection and adds only the method, path, query and body. The credentials are stored encrypted, never shown again, and never included when a flow is exported.

Bluebell Goods keeps its orders in its own order system. Alex Lee, the Admin, adds a connection called `Bluebell Orders` with the base URL `https://orders.bluebell.example/v1` and the order system's API key. The team's order-tracking flow then uses an API step with the path `/orders/{{trigger.order_id}}` to look up John Smith's order, without anyone on the flow team ever seeing the key.

## Add a connection

1. Go to **Integrations**, find **API connections** in the **App directory**, and click **View integration**.
2. Click **Add connection**. The **Add API connection** page opens. The form is on the left, and the **How flows use this** panel on the right shows the address a step will call.
3. Fill in the [details](api-connections.md#details), the [address](api-connections.md#address), the [authentication](api-connections.md#authentication) and any [headers](api-connections.md#headers-sent-on-every-request).
4. Click **Add connection**. You see **Saved.**, and the connection appears in the list.

You can also add a connection from a flow: in an API step, choose **Add new connection** in the **API connection** list, or **Add API connection** when the branch has none yet. The same fields open in a pop-up.

### Details

* **Name:** required, up to 80 characters, such as `Bluebell Orders`. This is the name you pick in the flow builder. Names must be unique in the branch, whatever their letter case.
* **Description (optional):** up to 500 characters, such as `Looks up orders and delivery status`.

### Address

* **Base URL:** required. It must start with `https://` and use a public domain name, such as `https://orders.bluebell.example/v1`. It can include a path prefix, such as `/v1`. It can't include a port, a username or password, a query string, `.` or `..` segments, or variables. FlowFlex never follows redirects.
* **Health check path (optional):** a path such as `/health`. FlowFlex calls it once, without credentials, when you save, so a wrong address shows up now instead of on the first customer message. If the address answers with an error, or doesn't answer, the connection isn't saved, and you see a message such as "The health check at https://orders.bluebell.example/v1/health answered 404. Check the base URL and path." If the check can't be run at that moment, the connection is saved and you see **Saved, but the health check couldn't be run just now.**

These messages tell you what to fix in **Base URL**:

* **Use an HTTPS address without credentials, query strings or variables.**
* **Use the standard HTTPS port 443; leave the port out of the address.**
* **"orders" isn't a domain name. Enter the API's address, like https://api.example.com/v1.**

### Authentication

Pick a **Type**:

| Type                              | What you fill in                                                            |
| --------------------------------- | --------------------------------------------------------------------------- |
| **No authentication**             | Nothing.                                                                    |
| **API key in a header**           | **Header name**, such as `X-API-Key`, and the **API key**.                  |
| **Basic (username and password)** | **Username** and **Password**.                                              |
| **Bearer token**                  | **Token**. FlowFlex sends it as `Authorization: Bearer …`.                  |

The key, password or token is stored encrypted on the server and never shown again. When you edit the connection, leave the field blank to keep the stored value. If you change the type, enter a new value.

### Headers sent on every request

Click **Add header** to add a header name and value that every request through this connection carries. Tick **Secret** to store the value encrypted, like the credentials. These headers win over a step's own header with the same name.

## How a flow step uses the connection

In the flow's **API** step, pick the connection under **API connection**. The step then sets the method, path, query, headers and body. The path is added after the base URL: with the base URL `https://orders.bluebell.example/v1`, a step with the path `/orders/RS-1042` calls `https://orders.bluebell.example/v1/orders/RS-1042`.

A step can only add to the path. It can't change the host, so the credentials are only ever sent to the connection's address. Click **Open API connections** beside the list to manage connections in a new tab.

API steps created before connections existed keep the URL typed into them. To move one to a connection, click **Use a connection instead** in the step. This can't be undone.

For the rest of the step's settings, see [API node](../flows/nodes/api.md).

## Edit or delete a connection

On the **API connections** page, each connection shows its name, authentication type and base URL.

* Click **Edit** to change it, then **Save changes**. Flow steps that use the connection use the new details.
* Click the bin icon and confirm **Delete this connection?**. Flow steps that use it send nothing and take their failure path.

> [!WARNING]
> Before you delete a connection, check which flows use it. Their API steps fail until you pick another connection.

## Connections belong to a branch

Connections are saved per branch, like other integrations. A connection added in the London branch doesn't appear in the Manchester branch. See [Branches](../account/branches.md).

## Permissions

* **Integration view:** see the **API connections** page.
* **Integration create:** add a connection, including from an API step.
* **Integration edit:** edit a connection.
* **Integration delete:** delete a connection.

Without **Integration view**, the page shows **Integration access is required.** See [Roles and permissions](../account/roles-and-permissions.md).

## See also

* [Integrations overview](overview.md)
* [API node](../flows/nodes/api.md)
* [Versions and portability](../flows/versions-and-portability.md)
