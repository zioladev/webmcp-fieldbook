# 02 — Invocation

API compatibility, argument representation, schemas and result normalization.

Discovering a tool does not establish that a consumer can successfully invoke
it. Differences in browser interfaces, argument representations and result
formats introduce additional interoperability conditions between discovery
and execution.

Some of these differences become particularly consequential when tools
perform actions that change external state.

### Tested scope

Compatibility regression testing included Chrome for Testing versions 146 through 160 during December 2026, using scripted
model responses.

Observed behavior is specific to the browser configurations and invocation interfaces exercised during those experiments.

## 02.01 — Discovery and invocation interfaces can evolve independently

### Observation

During development across different Chrome versions, multiple interfaces
were encountered for discovering and invoking WebMCP tools:

- `document.modelContext`
- `navigator.modelContextTesting`
- `navigator.modelContext`

These interfaces did not expose identical discovery and invocation contracts.

In some tested configurations, invocation required a registered tool object
returned by discovery. Other configurations accepted a tool name.

The presence of an interface was therefore not sufficient to establish
compatibility with a consumer's existing invocation mechanism.

### Interoperability implication

Consumers should distinguish interface availability from invocation
compatibility.

Discovery, tool identity and invocation requirements need to be evaluated
against the interface actually available in the current environment.

Experimental testing interfaces should not be assumed to behave identically
to ordinary browser interfaces.

### Scope

These observations reflect Chrome configurations encountered during
development in 2026. They are not intended as a current browser
compatibility matrix.

---

## 02.02 — Argument representation can change beneath an implementation

### Observation

Different Chrome versions encountered during testing accepted different
representations of tool arguments.

An invocation using JSON-encoded text worked in earlier configurations,
while later configurations required an object.

A previously functioning consumer could therefore continue discovering
tools and constructing valid arguments, yet fail at the final invocation
boundary.

The resulting error appeared at execution time, despite successful
discovery and argument construction.

### Subsequent finding

Investigating the invocation boundary revealed that the incompatibility
was introduced by serialization in the consumer, rather than by the
provider's tool implementation or the model's argument selection.

### Interoperability implication

Model-generated arguments, normalized consumer arguments and the argument
representation required by the browser interface are separate concerns.

A failure at the invocation boundary should not automatically be
attributed to model reasoning or provider schema design.

### Consideration

Explicit invocation contracts and stable argument representations
would reduce the need for browser-version-specific compatibility logic.

---

## 02.03 — Compatibility retries can introduce duplicate execution

### Observation

One approach to supporting differing argument representations was to
attempt an invocation using one representation, then retry using another
if the initial call returned an error.

This appeared to be a reasonable compatibility mechanism until tested
against tools capable of changing external state.

### Subsequent finding

In a controlled test, a tool performed its action before throwing an error.

An invocation error could therefore occur after the consequential part
of the operation had already taken place.

Retrying the tool purely to establish compatibility could repeat the
underlying action.

The same mechanism intended to improve interoperability could consequently
introduce duplicate execution.

### Interoperability implication

Invocation should not be used as a speculative compatibility probe when
the underlying tool may change state.

Where possible, consumers should establish the applicable argument
contract before dispatching the call.

A rejected argument representation that demonstrably prevents dispatch
is distinct from an error returned after an invocation has begun.
Without evidence establishing that distinction, an unsuccessful response
cannot establish non-execution.

### Open question

Could discoverable invocation metadata or more precise error semantics
allow consumers to distinguish pre-dispatch incompatibility from
post-dispatch failure without risking another execution?

---

## 02.04 — Schema representation and schema meaning are different concerns

### Observation

Tool schemas were encountered in both object and serialized JSON forms.

Normalizing these representations allowed consumers to interpret the same
schema without requiring subsequent components to handle each encoding
independently.

A separate problem arose when model-generated arguments did not match
the names or structure declared by the provider.

Although argument reconciliation could improve journey completion,
automatically mapping an unfamiliar field onto an expected field
introduced a different kind of decision.

The consumer was no longer merely changing the representation of an
argument. It was potentially changing its meaning.

### Interoperability implication

Structural normalization and semantic reconciliation should be treated
as separate operations.

| Operation | Nature of the transformation |
|---|---|
| Parsing a serialized schema | Structural normalization |
| Converting JSON text into an object | Structural normalization |
| Applying an explicitly declared argument alias | Contract-defined reconciliation |
| Assigning an unfamiliar argument to a field based on position | Semantic assumption |
| Generating a revised proposal against the provider's schema | Agent adaptation |

A consumer's ability to produce schema-valid arguments does not
independently establish that those arguments preserve the intended meaning.

This distinction becomes especially important when arguments represent
material terms of a consequential action.

See [04 — Adaptation](04-adaptation.md) and
[05 — Execution](05-execution.md) for related considerations.

---

## 02.05 — A successful invocation does not guarantee a uniform result

### Observation

Tool results were encountered in several representations, including:

- Direct structured objects
- Serialized JSON
- Text content containing serialized JSON
- Multiple content blocks
- Structured content accompanied by additional content
- Error indicators within otherwise successfully returned responses

Some responses required more than one parsing step before their
application-level contents became accessible.

A consumer that assumed every result was either plain text or a single
JSON object could consequently misinterpret valid tool responses.

### Implementation consideration

Result normalization can provide a consistent representation for
subsequent model turns and execution logic.

However, normalization should preserve meaningful distinctions between
structured data, textual content, other content types and explicit
error indicators.

A normalized result should retain sufficient information to identify
its source and distinguish the original provider response from the
consumer's interpretation of that response.

### Interoperability implication

Response representation, invocation success and application-level
outcome are independent properties.

Receiving and successfully parsing a response does not by itself
establish that the requested operation was performed.

See [06 — Outcome Verification](06-outcome-verification.md) for
further consideration of execution evidence.

---

## Summary

Invocation interoperability requires more than a discoverable tool
and a set of schema-valid arguments.

Consumers must account for:

- The invocation contract exposed by the current browser interface.
- The representation required at the execution boundary.
- The distinction between structural normalization and semantic changes.
- The risk of repeated invocation following an ambiguous error.
- The representation and meaning of the provider's response.

Compatibility mechanisms are not inherently neutral. Once tools can
change external state, the mechanisms used to improve interoperability
must themselves be evaluated for their execution consequences.

---

[Previous: 01 — Discovery](01-discovery.md) |
[Return to the Fieldbook index](../README.md) |
[Next: 03 — Navigation](03-navigation.md)
