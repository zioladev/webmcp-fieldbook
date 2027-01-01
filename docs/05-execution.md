# 05 — Execution

Authorization boundaries, invocation lifetime and material-term changes.

The ability to discover and invoke a capability does not independently
establish permission to perform the underlying action.

When agents interact with independently controlled providers, execution
introduces additional questions concerning authority, the scope of an
approval and the relationship between proposed and actual actions.

These questions become particularly important when a journey includes
both read-only and state-changing capabilities.

## 05.01 — Tool names are not reliable indicators of execution effects

### Observation

Early consumer implementations attempted to distinguish consequential
actions from read-only operations through tool naming conventions.

Names associated with ordering, booking or reserving were treated as
indicators that an invocation could change external state.

This approach depended on providers using predictable naming conventions.

A provider exposing an equivalent operation under a different name
could fall outside the expected classification.

### Subsequent finding

Provider-declared effect information offered a more explicit basis
for classifying tools than names alone.

However, a declaration describes the behavior a provider claims to
expose. It does not independently demonstrate that the implementation
conforms to that declaration.

### Interoperability implication

Tool identity and tool effect should be distinguishable properties.

Consumers should not infer that an operation is read-only merely
because its name resembles a lookup, search or retrieval operation.

An unclassified operation should not automatically receive the
permissions associated with an established read-only capability.

### Open question

How can consumers establish sufficient confidence in provider-declared
execution effects without maintaining provider-specific knowledge or
requiring prior bilateral integration?

---

## 05.02 — Permission to invoke is not authorization of material terms

### Observation

An agent could discover a valid tool, construct schema-valid arguments
and invoke the tool successfully without those conditions independently
establishing that the resulting action matched the user's intention.

For consequential actions, the relevant terms could include the
selected provider, product, service, quantity, price, destination
or appointment time.

Permission to access a capability did not necessarily establish
permission to execute every valid invocation of that capability.

### Subsequent finding

Separating capability access from authorization of a concrete proposal
made this distinction explicit.

A user could permit an agent to investigate available options while
retaining control over the particular consequential action eventually
selected for execution.

### Interoperability implication

Capability access, invocation validity and transaction authorization
should be treated as separate conditions.

An invocation can satisfy a provider's schema without satisfying
the user's authorization.

Authorization should have sufficient specificity to establish
the material terms under which a consequential action is permitted.

Exactly which terms are material depends on the nature of the action.

See the experiment [I said pickup.](../experiments/i-said-pickup/README.md) for a practical example.

---

## 05.03 — Authorization authority should remain distinguishable from orchestration

### Observation

In multi-provider journeys, a central consumer could coordinate
requests while the underlying consequential actions were performed
by independently controlled providers.

This introduced a distinction between the component developing
a proposed action and the component controlling whether that action
could be executed.

Provider-owned confirmation mechanisms allowed individual providers
to retain control over the actions performed on their own surfaces.

### Interoperability implication

An orchestration component does not inherently acquire execution
authority merely by coordinating a request.

Where authorization is obtained by one component and enforced by
another, the relationship between those components must be
explicitly established.

A consumer-generated statement that the user approved an action
is not, by itself, independently verifiable evidence of that approval.

### Consideration

Provider-owned confirmation is one implementation pattern for
preserving this boundary.

Other authorization models may be appropriate where the provider
can establish the validity, scope and provenance of the authorization
it receives.

The architectural concern is not the location of a confirmation
button, but the authority represented by the confirmation.

---

## 05.04 — Approval lifetime and invocation lifetime can diverge

### Observation

During controlled provider interactions, the consumer stopped waiting
for an invocation before the provider's authorization window had
expired.

The consumer reported a timeout while the provider remained capable
of accepting a user confirmation.

A subsequent confirmation could therefore commit the action after
the consumer had already stopped waiting for its result.

### Subsequent finding

A related issue arose when an approval remained available beyond the
lifetime of the original invocation.

A later request with matching terms could consume an approval associated
with an earlier request rather than obtaining a new authorization.

Matching action parameters were not sufficient to establish that an
earlier approval belonged to the current invocation.

### Interoperability implication

An authorization cannot safely be identified solely by the provider,
tool name or approved parameter values.

The scope and lifetime of an approval must be distinguishable from
subsequent requests involving equivalent terms.

Consumer timeouts, provider authorization expiry and invocation
termination are also distinct events.

The expiration of one does not automatically establish the
termination of the others.

### Open question

Could interoperable invocation identities and lifecycle semantics
reduce ambiguity between consumer-side cancellation, provider-side
authorization expiry and execution completion?

---

## 05.05 — Material-term changes can invalidate an earlier authorization

### Observation

The conditions presented to a user during authorization did not
necessarily remain unchanged until execution.

Provider-dependent information such as price, availability or
selected options could change between proposal and fulfillment.

The user had approved an earlier set of material terms, while
the subsequent execution could operate against a different set.

### Subsequent finding

A valid approval could become insufficient for a later execution,
even when the underlying capability and intended outcome remained
the same.

User-requested modifications introduced a similar distinction:
a revised proposal should not silently inherit the authorization
associated with the previous proposal.

### Interoperability implication

Authorization should be evaluated against the material terms of
the action being executed, rather than merely the capability
through which execution occurs.

A material change requires the applicable authorization conditions
to be established again.

The fact that a tool invocation remains schema-valid does not
establish that its revised terms remain authorized.

### Consideration

An interoperable execution environment would benefit from explicit
representations of proposed, authorized and executed terms.

These representations would allow consumers and providers to
distinguish permitted adaptation from unauthorized modification
without requiring a uniform commercial or application workflow.

---

## 05.06 — Authorization does not establish execution

### Observation

A provider could acknowledge an approval without establishing that
the associated action had completed.

Approval, attempted execution and confirmed execution were sometimes
represented in ways that made them difficult for a consumer to
distinguish.

A successful authorization step could consequently be interpreted
as completion of the associated transaction.

### Interoperability implication

Authorization concerns whether an action is permitted.
Execution evidence concerns whether that action occurred.

An authorization record cannot independently establish an
execution outcome.

Consumers should be capable of distinguishing at least the
following conditions:

| Condition | What it establishes |
|---|---|
| Proposal prepared | A possible action has been described. |
| Authorization obtained | The action is permitted within the applicable scope. |
| Invocation dispatched | An execution request was sent. |
| Execution confirmed | Evidence indicates that the action occurred. |
| Outcome unknown | Available evidence is insufficient to establish the outcome. |

These conditions describe conceptual distinctions rather than
a required implementation state machine.

See [06 — Outcome Verification](06-outcome-verification.md) for
additional treatment of execution evidence and uncertain outcomes.

---

## Summary

Execution interoperability involves more than successfully invoking
a provider's tool.

It requires maintaining distinctions between:

- Declared and established execution effects.
- Capability access and transaction authorization.
- Orchestration authority and execution authority.
- Approval lifetime and invocation lifetime.
- Authorized terms and actual execution terms.
- Permission to execute and evidence of execution.

These distinctions become particularly important when independently
controlled providers participate in a shared agent journey.

An interoperable consumer should support adaptive fulfillment without
silently expanding the execution authority granted by the user.

---

[Previous: 04 — Adaptation](04-adaptation.md) |
[Return to the Fieldbook index](../README.md) |
[Next: 06 — Outcome Verification](06-outcome-verification.md)
