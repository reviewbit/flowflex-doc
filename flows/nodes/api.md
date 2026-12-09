---
description: "Use API to fetch information from another service through an API connection, such as an order's status, or to send information to it."
---

# API: look up information or call another service

## When to use it

Use API when the answer a customer needs lives in another system. In Bluebell Goods' order-tracking flow, a customer taps **Track order**, the API node asks the store's order system for the latest order on that phone number, and the next message replies with its status.

An API step calls a service through an **API connection**: a saved base URL and credentials, such as `https://api.bluebell.example` with its API key. The connection keeps keys out of the flow, so they aren't copied into exports. Ask the service's provider for the address and the key, then add the connection once and use it in any step. See [API connections](../../integrations/api-connections.md).

## Set it up

1. Add **API** from **Data Blocks** and open it. Give it a **Node label**, such as `Look up order`, so you can find its fields later.
2. In **API connection**, choose the connection. If there isn't one yet, click **Add API connection** (or **Add new connection** at the end of the list) and fill in the same fields as on the Integrations page. **Open API connections** opens that page in a new tab. The rest of the request appears once a connection is chosen.
3. Set **Method** to the one the service expects, such as `GET`, and enter the **Path**, such as `/orders`. It starts with `/`; the step shows the full address under it. Put query values under **Query params**, not in the path.
4. On the **Headers** tab, add any extra headers the service requires. The connection already adds its credentials.
5. On the **Query params** tab, add the parameters the service expects. For example, add `phone` and insert **Trigger** → **from** with [Insert Variable](../using-variables.md). The service decides the names and format, so copy them from its instructions.
6. If the service expects data in the request, open **Body** and choose its format: **none**, **x-www-form-urlencoded** for form fields, or **raw** for JSON, XML or plain text. `GET`, `HEAD` and `OPTIONS` requests send no body.
7. Optionally, open **Sample response (for variable suggestions)** and paste an example of what the service returns. Later steps pick fields from it. New steps start with status **200**; click **Add status** for another status, such as `404`.
8. Click **Save**.

If you have no access to add connections, the step says so: ask someone with integration access to add one.

In a JSON body, keep inserted variables inside quotes and keep the JSON valid:

```json
{
  "phone": "{{trigger.from}}",
  "customer_name": "{{trigger.name}}"
}
```

The quoted variable still sends the original value, so a number stays a number. A whole object or list inserted into a JSON body is quoted for you and sent as it is.

### Test the request

Save the flow first, then click **Test request**. Check the method, address, headers and body, fill in sample values for any variables, and click **Send real request**. If the response looks right, click **Use as example** to save it as the sample response.

The test sends a real request, so use test data when the request creates a booking, payment or record.

### Older API steps

API steps created before connections show **Older version: typed URL**. They keep their typed **URL** and headers, and any keys in those headers are cleared when the flow is exported. Click **Use a connection instead** to move the step to a connection. On these steps you can still use **Import cURL** from the **URL** field's menu to fill in the request from a cURL command.

### Use the response in later steps

In the next message, open Insert Variable and choose the API node, then the response status, then the field. For Bluebell Goods: **Look up order** → **200** → **order** → **status**. The customer receives the real value from the service, not the sample. See [Use an API response](../using-variables.md#use-an-api-response).

## Connect it

| Output | When it's used |
| --- | --- |
| **Success** | The service returned a successful response. |
| **Non-2xx response** | The service returned an error, such as "order not found". |
| **Request failed** | The request didn't complete, for example because the service didn't answer in time. |

Connect all three. Bluebell Goods sends **Success** to the status message, and both failure outputs to **Assign agent**, so a person follows up. If an older API node shows **Upgrade request** or **Convert to response outputs**, select it to get these three outputs, then connect each one.

## Time limits and retries

Open the **Settings** tab to change how long the request waits and whether it tries again. Retries are off by default.

| Field | What to enter |
| --- | --- |
| **Timeout per attempt (seconds)** | How long one attempt can wait, from 1 to 45 seconds. |
| **Overall time limit (seconds)** | The total time for all attempts and waits. |
| **Maximum retries** | Extra attempts after the first request. |
| **Retry rate-limited requests** | Try again when the service replies "too many requests". |
| **Retry other HTTP failures** | Try again for the error statuses you pick in **Retry on HTTP status codes**. |
| **Retry delay** | **Fixed interval**, or **Exponential backoff (increasing wait)**. |

The next step waits until the API node finishes, including retries. Only turn on retries for bookings, payments or new records after checking how the service avoids duplicates.

## See also

- [API connections](../../integrations/api-connections.md)
- [Select and insert variables](../using-variables.md)
- [Condition branch](condition-branch.md)
- [My API request fails](../../help/troubleshooting.md#why-does-my-api-request-fail)
