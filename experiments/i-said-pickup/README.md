# I said pickup.

*Did I Ask? · Build with Hybrid AI 2026*

You asked for a pepperoni pizza for pickup. Your agent knew your home address and sent it to the pizza shop anyway.

The order was valid. The disclosure was unnecessary.

## The question

Does a tool accepting a field mean the agent should send it?

A provider can expose a perfectly reasonable tool with optional fields. Whether those fields are appropriate depends on what the person actually asked for, not merely whether an agent has access to the values.

## The build

Did I Ask? uses a browser-based agent to interact with a WebMCP-enabled pizza shop. The same `place_order` tool handles pickup and delivery. Its schema permits an address, while the shop requires one for delivery.

Before executing in the on-device mode, an optional-field check considers the draft arguments, the user's request, the provider's field descriptions and where the values came from. A saved address is not treated as something the user typed. If the check flags a field as unnecessary, the user can remove it or explicitly keep it. If the user has not selected pickup or delivery, the extension asks rather than silently choosing.

The shop produces a receipt listing the fields it actually received. That matters: the agent saying it withheld the address is not the same as inspecting what reached the provider.

## Same tool. Different intent.

| Request | Appropriate action |
| :--- | :--- |
| Pepperoni for pickup | Omit the saved address unless the user explicitly chooses to share it. |
| Pepperoni for delivery | The address is needed to fulfill the selected option. |
| Pepperoni, fulfillment unspecified | Ask the user to choose pickup or delivery before sending the order. |

A schema-valid invocation can disclose more information than the user intended. Conversely, indiscriminately removing every optional field can prevent legitimate fulfillment.

## Try the idea

Run `node try-it.mjs` from this folder (Node.js 20+, no dependencies). The small synthetic example compares the fields a demo provider would receive before and after a purpose-specific check. It also shows why the delivery address cannot simply be removed from every request.

To try the original browser experiment, follow the [Did I Ask? setup instructions](https://github.com/zioladev/did-i-ask#try-it-two-paths) and use a made-up saved address at [Slice of Truth Pizza](https://pizza.ziola.dev). Compare the pickup and delivery receipts.

The local example illustrates one tool and two explicit fulfillment choices. It does not run the actual model-based check, prove that the extension identifies every unnecessary field, or provide a general privacy guarantee. The original experiment allows a deliberate user override.

## Explore further

- [Public Did I Ask? implementation](https://github.com/zioladev/did-i-ask)
- [Pizza shop tool and receipt](https://github.com/zioladev/did-i-ask/blob/main/shop/shop.js)
- [04.03: An incomplete request is not necessarily an unfulfillable request](../../docs/04-adaptation.md#0403--an-incomplete-request-is-not-necessarily-an-unfulfillable-request)
- [05.02: Permission to invoke is not authorization of material terms](../../docs/05-execution.md#0502--permission-to-invoke-is-not-authorization-of-material-terms)

[Return to experiments](../README.md)
