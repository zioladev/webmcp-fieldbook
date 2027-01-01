# 04 — Adaptation

Heterogeneous tool contracts, model differences and incomplete requests.

Independent providers do not necessarily expose identical tools, argument
schemas or interaction sequences, even when they offer comparable
capabilities.

Interoperability therefore requires more than establishing a common
invocation mechanism. Consumers must also accommodate differences in
how providers describe and fulfill requests.

The challenge is to preserve the user's intent without requiring every
provider to implement the same application contract.

## 04.01 — Capability equivalence does not imply tool equivalence

### Observation

Providers offering comparable capabilities exposed different tool names,
argument structures and sequences of operations.

One provider might expose a single tool for a particular action, while
another separates availability, pricing and fulfillment into several
distinct tools.

Consumers that assumed a predetermined tool name or operation sequence
became dependent on provider-specific implementation details.

### Subsequent finding

Describing the intended outcome independently of a particular tool
contract allowed consumers to discover the destination's available
capabilities and determine an appropriate fulfillment sequence.

The journey could retain its purpose without prescribing the exact
mechanism through which each provider fulfilled its part.

### Interoperability implication

A capability declaration and a tool definition serve different purposes.

A capability describes what a provider can accomplish. A tool definition
describes a particular interaction through which some part of that
capability may be accessed.

Consumers should not assume that equivalent capabilities expose
equivalent tool contracts.

### Open question

What level of capability description is sufficient for meaningful
cross-provider discovery without requiring all providers to adopt
a uniform application schema?

---

## 04.02 — Journey planning and provider fulfillment are separate concerns

### Observation

Planning a journey in terms of specific tool calls introduced unnecessary
coupling between orchestration and provider implementation.

Changes to a provider's available tools or argument requirements could
invalidate a previously constructed plan, even when the original
requested outcome remained achievable.

### Subsequent finding

Separating the intended outcome of a journey step from its eventual
fulfillment mechanism allowed the consumer to adapt more successfully
to the provider's actual tool surface.

This approach accommodated both journeys with predetermined destinations
and journeys in which destinations were discovered incrementally.

### Interoperability implication

Journey structure need not prescribe provider execution structure.

A consumer can maintain an intended sequence of outcomes while allowing
provider-specific fulfillment to remain adaptive.

Similarly, a journey can discover its destinations progressively while
retaining an independent record of its purpose and progress.

A change in fulfillment strategy does not necessarily constitute
a change in user intent.

---

## 04.03 — An incomplete request is not necessarily an unfulfillable request

### Observation

Natural-language requests frequently omitted details required by a
provider's tool schema.

A request to book an appointment, for example, might not specify a
date, time or exact service.

A consumer that treated every missing argument as an immediate
execution failure could abandon an otherwise achievable journey.

Conversely, silently supplying missing values could produce an action
that did not reflect the user's preferences.

### Subsequent finding

Provider discovery and read-only investigation could resolve some
missing information before a consequential action was proposed.

Available services, prices and appointment times could be retrieved
from the provider and presented as concrete options.

Where the remaining ambiguity required a user decision, clarification
allowed the existing journey to continue rather than forcing the user
to begin again.

### Interoperability implication

An incomplete request should be distinguished from an invalid invocation.

| Condition | Possible consumer response |
|---|---|
| Required information is available from the provider | Investigate before constructing a proposal. |
| Several valid options are available | Present relevant options or propose a suitable candidate. |
| A material user preference remains unknown | Seek clarification. |
| The requested outcome is unavailable | Disclose the limitation and propose an alternative, where appropriate. |

A proposed value is not necessarily an authorized value.

The ability to construct a reasonable proposal should not be confused
with permission to execute it.

See the experiment [I said pickup.](../experiments/i-said-pickup/README.md) for a practical example.

---

## 04.04 — Adaptation should preserve the original request

### Observation

A provider could offer an alternative when the user's precise request
was unavailable.

An agent might select another appointment time, a different product
variant or a comparable service.

However, presenting only the selected alternative could obscure the
difference between what the user requested and what the provider
was actually able to offer.

### Subsequent finding

Maintaining the original request alongside the current proposal made
these deviations visible.

When a user modified a proposed action, obtaining an updated provider
response prevented outdated availability or pricing information from
being presented as current.

### Interoperability implication

Adaptive fulfillment should preserve the distinction between:

- The original requested outcome.
- The provider's available options.
- The consumer's current proposal.
- The user's subsequent modifications.
- The terms ultimately authorized for execution.

Alternatives should be recognizable as alternatives rather than silently
presented as fulfillment of the original request.

Where a modification affects provider-dependent terms, those terms
should be established again before execution.

See [05 — Execution](05-execution.md) for the authorization implications
of material-term changes.

---

## 04.05 — Clarification should extend a journey, not restart it

### Observation

In compound requests, one part of a journey could be completed while
another part remained underspecified.

For example, a consumer might successfully complete an order before
discovering that a subsequent appointment required additional information.

Treating the clarification as an entirely new request risked losing
journey context or repeating an action that had already completed.

### Interoperability implication

A consumer should distinguish between completing an individual action
and completing the overall journey.

Clarification should preserve completed steps, outstanding work and
the relationship between the user's original request and subsequent
instructions.

Previously established execution outcomes should not be discarded
merely because another part of the journey requires additional
information.

### Consideration

Conversation continuity and execution continuity are related but
different properties.

Preserving conversation history can support interpretation of a
follow-up instruction, while independently maintained journey state
can prevent completed actions from being unintentionally repeated.

---

## 04.06 — Different model behavior can produce equivalent valid outcomes

### Observation

Different model families approached comparable provider interactions
using different reasoning and tool-selection sequences.

One model might investigate a provider's available options before
constructing a proposal. Another might identify that clarification
was required and defer further action.

Differences in intermediate tool-selection behavior did not
necessarily indicate differences in the validity of the eventual
outcome.

### Subsequent finding

Evaluating model behavior against one expected sequence could classify
a legitimate alternative approach as a failure.

Distinguishing acceptable outcomes from a particular implementation
trajectory allowed different reasoning strategies to be evaluated
without requiring identical intermediate behavior.

### Interoperability implication

Model interoperability should not require uniform reasoning or
identical tool-call sequences.

A consumer environment may normalize model-specific invocation formats
while allowing models to pursue different valid fulfillment strategies.

Evaluation should distinguish between variation in approach and
violation of an actual requirement.

See [07 — Conformance](07-conformance.md) for related considerations
when evaluating heterogeneous models and providers.

### Scope

These observations were made across selected Claude, GPT and Gemini
configurations. They do not establish equivalent performance across
all models, model versions or provider environments.

---

## Summary

Interoperability across independent providers requires the consumer
to accommodate differences without silently redefining the user's
request.

Useful adaptation preserves:

- The intended outcome independently of provider-specific tool contracts.
- Visibility of alternatives and deviations.
- Journey continuity across clarification and modification.
- The distinction between proposals and authorized actions.
- Valid variation in model behavior.

Adaptation and execution authority should remain distinct.

Constraining what an agent is permitted to execute does not inherently
require constraining its ability to investigate, reason, propose
alternatives or clarify the user's intent.

---

[Previous: 03 — Navigation](03-navigation.md) |
[Return to the Fieldbook index](../README.md) |
[Next: 05 — Execution](05-execution.md)
