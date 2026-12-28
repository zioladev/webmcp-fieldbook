# 03 — Navigation

Cross-origin journeys, document identity, canonical origins and consumer
deployment models.

Multi-provider agent journeys introduce a distinction between discovering
a capability and reaching the environment in which that capability can
actually be invoked.

Navigation changes more than the location of the browser. It can change
the available tools, execution context, security boundaries and the
consumer's relationship with the provider.

## 03.01 — Cross-origin navigation does not confer cross-origin tool access

### Observation

A browser page could identify another website as a suitable provider,
but could not directly access that website's WebMCP interface from its
own execution context.

Navigating the current page to the destination also replaced the
document responsible for orchestration.

Opening the destination in a separate window preserved the originating
document, but did not independently grant access to the destination's
native tool interface.

### Interoperability implication

Provider discovery, browser navigation and tool invocation are distinct
capabilities.

Discovering a provider does not grant access to its execution context.
Navigating to a provider does not grant the originating page authority
over that provider's tools.

Multi-provider orchestration requires a consumer environment capable
of maintaining journey continuity across these boundaries.

### Consideration

Interoperability declarations could distinguish between the existence
of a capability and the consumer environments through which that
capability can be accessed.

---

## 03.02 — Consumer deployment models have different interoperability properties

### Observation

Different approaches to browser-based orchestration introduced different
requirements for access, navigation and continuity.

These approaches included browser extensions, browser automation
environments and provider-supported communication between ordinary
browser windows.

A working implementation in one environment did not necessarily
translate directly into another.

| Consumer environment | Relevant characteristic |
|---|---|
| Browser extension | Can maintain orchestration outside individual page contexts, subject to browser permissions. |
| Server-side browser automation | Can orchestrate navigation within a managed browser environment. |
| Ordinary browser page | Requires provider cooperation or another supported mechanism for cross-origin invocation. |
| Browser-native agent | Depends on the orchestration capabilities and permissions exposed by the browser. |

### Subsequent finding

Cross-window experiments demonstrated that independent provider pages
could participate in a journey without requiring the visitor to install
an extension.

However, the provider's own tool implementation was invoked through
a page-supported communication mechanism rather than through native
cross-origin WebMCP invocation.

These are materially different execution paths, even when they produce
the same application-level outcome.

### Interoperability implication

Consumer deployment models should be distinguishable from their
underlying journey semantics.

An implementation should disclose whether a capability was invoked
through a native browser interface, browser automation or a
provider-supported alternative.

Successful execution through an alternative mechanism does not
independently establish native WebMCP interoperability.

### Scope

### Scope

Cross-window experiments were conducted in Chrome, Edge and
Firefox using a provider-supported communication mechanism.

These experiments demonstrated page-level interoperability,
not native cross-origin WebMCP invocation.

Equivalent behavior was not established for Safari or
mobile browsers.

---

## 03.03 — Navigation destinations and canonical origins can diverge

### Observation

During multi-provider journeys, a declared destination sometimes
differed from the origin ultimately loaded by the browser.

A common example was a redirect between an apex domain and its
`www` counterpart.

The destination appeared equivalent from an ordinary visitor's
perspective, but origin-sensitive discovery and invocation checks
correctly identified a difference.

### Subsequent finding

Treating similar-looking hostnames as automatically interchangeable
could remove an interoperability obstacle while weakening the
distinction between declared and observed origins.

Aligning provider declarations with their canonical deployed
destinations reduced this ambiguity.

### Interoperability implication

A consumer should distinguish:

- The destination declared by the provider.
- The destination requested during navigation.
- The origin actually loaded by the browser.

Redirects are legitimate browser behavior, but do not independently
establish that the resulting origin has the same identity or
authorization relationship as the original destination.

### Consideration

Provider capability information should identify its canonical
tool-bearing surface, including the expected origin.

Where alternate destinations are supported, their relationship should
be established explicitly rather than inferred from hostname similarity.

---

## 03.04 — Tool selection can become stale during navigation

### Observation

A browser agent could discover a tool and select it for invocation,
while the page responsible for exposing that tool changed before
execution began.

The selected tool and its arguments were derived from one document,
but the consumer's subsequent execution context could refer to another.

This introduced a distinction between the document present during
tool selection and the document present during dispatch.

### Subsequent finding

Origin checks alone were not sufficient to distinguish all relevant
context changes.

A reload can replace a document without changing its URL.
Navigation within an application can also alter the available tool
surface without changing its origin.

A previously observed tool definition may therefore no longer describe
the capability against which a subsequent invocation would execute.

### Interoperability implication

Tool invocation should remain associated with the execution context
in which the capability was discovered and selected.

Where that context changes, consumers should establish that the
selected capability remains valid before dispatching the invocation.

The continued presence of a familiar hostname or tool name is not
sufficient evidence that the original execution context remains intact.

### Open question

Could browser-provided document and invocation identities establish
a portable relationship between discovery, tool selection and
execution?

---

## 03.05 — Journey continuity should not depend on the active document

### Observation

Multi-provider journeys required consumers to preserve progress while
the browser moved between independently controlled documents.

Treating the current page or the model's conversational context as
the sole record of journey progress created limitations when
navigation interrupted or replaced that context.

Return navigation introduced a related problem when destination
addresses were assumed rather than derived from the actual
environment in which the journey began.

### Implementation consideration

Journey state can be maintained separately from the active provider
document.

This allows a consumer to distinguish the current navigation
destination from the broader request being fulfilled, including
previously observed outcomes and outstanding work.

The route itself may be predefined or assembled incrementally.
Maintaining journey continuity does not inherently require a
predetermined itinerary.

### Interoperability implication

Navigation should not erase knowledge of completed actions or silently
redefine the original request.

Return destinations should be derived from the authorized journey
context rather than assumed from a particular deployment environment.

The lifetime of maintained journey state should correspond to the
continuity and recovery behavior the implementation claims to support.

---

## 03.06 — Window availability is not execution availability

### Observation

Cross-window orchestration introduced additional browser-dependent
conditions beyond those encountered in single-page execution.

A window could remain visible while its communication relationship
with the originating consumer became unavailable.

Conversely, methods intended to bring a provider window into focus
did not consistently produce the expected foreground behavior in
browser experiments.

The state of the visible interface was therefore not a reliable
indicator of the state of the underlying execution connection.

### Interoperability implication

Consumers should distinguish:

- Whether a provider window exists.
- Whether its expected execution context is available.
- Whether communication with that context remains established.
- Whether a previously dispatched invocation has a known outcome.

Losing a window or communication channel does not independently
establish that a previously dispatched action failed.

Restoring navigation or communication also does not establish that
an interrupted invocation is safe to repeat.

See [06 — Outcome Verification](06-outcome-verification.md) for
further consideration of uncertain execution outcomes.

### Open question

Could consumer-facing lifecycle signals distinguish navigation,
document replacement, communication loss and invocation completion
more reliably across browser environments?

---

## Summary

Navigation is an execution-context transition, not simply a change
of address.

Multi-provider consumers must account for:

- Cross-origin access boundaries.
- Differences between consumer deployment environments.
- Declared destinations and observed browser origins.
- Changes to document identity and available capabilities.
- Journey continuity independently of the active page.
- The distinction between visible window state and execution state.

A consumer that successfully reaches a provider has established
location, not necessarily identity, capability availability or
execution authority.

---

[Previous: 02 — Invocation](02-invocation.md) |
[Return to the Fieldbook index](../README.md) |
[Next: 04 — Adaptation](04-adaptation.md)
