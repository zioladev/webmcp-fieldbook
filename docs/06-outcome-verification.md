# 06 — Outcome Verification

Uncertainty, execution evidence and completion criteria.

Successful tool discovery, valid invocation and appropriate authorization
do not independently establish that the requested action occurred.

In multi-provider agent journeys, the consumer must distinguish its
understanding of an execution outcome from the evidence available
to establish that outcome.

This distinction becomes particularly important when actions have
external consequences, when communication is interrupted, or when
subsequent actions depend on earlier results.

## 06.01 — An ambiguous failure does not establish non-execution

### Observation

During consequential provider interactions, communication could be
interrupted after a request had been dispatched but before its
outcome had been received.

From the consumer's perspective, the invocation appeared to have
failed or timed out.

From the provider's perspective, the operation could still be
pending or already completed.

These different perspectives could lead the consumer to report an
unsuccessful action that had actually occurred.

### Subsequent finding

Repeating an apparently unsuccessful request could introduce duplicate
execution when the original operation had already committed.

The absence of a response was insufficient to distinguish between
non-execution and execution without a returned confirmation.

### Interoperability implication

An ambiguous execution outcome should remain unknown until sufficient
evidence establishes otherwise.

| Observed condition | Appropriate interpretation |
|---|---|
| Evidence of execution | Execution established within the scope of that evidence. |
| Evidence of non-execution | Non-execution established within the scope of that evidence. |
| No response received | Outcome unknown. |
| Ambiguous error after dispatch | Outcome unknown. |
| Communication interrupted | Outcome unknown unless independently established. |

A timeout is not a verdict.

A repeated invocation should not be treated as an ordinary recovery
mechanism unless non-execution has been established or the provider
offers a verified deduplication mechanism applicable to the original
operation.

Any applicable authorization requirements must also remain satisfied.

---

## 06.02 — Outcome knowledge and permission to continue are different states

### Observation

An unresolved action could prevent an agent from determining how
to proceed with the remainder of a journey.

A user might subsequently report that the action appeared to have
completed, indicate that it appeared unsuccessful, or explicitly
instruct the agent to continue despite the uncertainty.

These responses did not necessarily establish the same degree of
knowledge about what occurred at the provider.

### Interoperability implication

Consumers should distinguish three independent concerns:

- What actually occurred at the provider.
- What the consumer can establish from available evidence.
- What the consumer is permitted to do next.

Human attestation should retain its own provenance rather than
being silently promoted to provider-confirmed execution evidence.

Explicit permission to continue can change the consumer's permitted
next actions without changing the historical outcome of an
unresolved invocation.

### Consideration

An action that depends on an unresolved outcome may need to remain
blocked while independent investigations or unrelated actions
remain possible.

Determining that independence requires sufficient understanding of
the proposed action's effects and dependencies.

Where those properties cannot be established, suspending automated
execution is a conservative fallback.

### Open question

How can dependencies between agent actions be expressed and evaluated
across independently controlled providers without requiring a
predefined journey structure?

---

## 06.03 — A returned result is not necessarily evidence of completion

### Observation

Provider responses contained information associated with proposed,
authorized and executed actions.

These responses could share similar application-level fields, such
as a product description, selected options or a total price.

A consumer that interpreted the presence of such fields as evidence
of a completed transaction could incorrectly classify a quotation
or provisional result as successful execution.

### Subsequent finding

Explicit distinctions between provisional and executed results
improved the consumer's ability to classify outcomes.

However, a provider's reported execution status remains a claim
whose evidentiary strength depends on its source, meaning and
relationship to the underlying action.

### Interoperability implication

Result interpretation should distinguish application data from
execution evidence.

| Returned information | What it may establish |
|---|---|
| Quoted price | The terms of a proposed transaction. |
| Available appointment | An option available at the time of observation. |
| Approval acknowledgement | Authorization was recorded. |
| Execution confirmation | The provider reports that execution occurred. |
| Independently correlated observation | Additional evidence of the reported execution. |

These information types should not be treated as interchangeable
merely because they are returned through the same tool interface.

### Consideration

Explicit execution-status semantics and identifiable confirmation
records could reduce ambiguity between proposals, provisional
responses and completed actions.

---

## 06.04 — Values carried between providers require provenance

### Observation

A subsequent step in a multi-provider journey could depend on
information produced by an earlier provider.

Such information might include an order identifier, booking
reference or another value necessary to fulfill the remaining
request.

Allowing conversational context alone to carry these values
introduced uncertainty about whether they originated from an
actual provider response or from a model-generated interpretation
of that response.

### Interoperability implication

Values used as inputs to subsequent consequential actions should
remain associated with their source and the observation from
which they were obtained.

A model's ability to reproduce a plausible identifier does not
establish that the identifier corresponds to a real execution.

Information carried across a journey should preserve both the
value itself and its relevant provenance.

### Consideration

A multi-provider consumer benefits from distinguishing:

- Values supplied as part of the original user request.
- Values proposed or derived during reasoning.
- Values observed in provider responses.
- Values subsequently verified against additional evidence.

These categories support different claims about the origin and
reliability of information used during fulfillment.

---

## 06.05 — Journey completion is not the same as agent termination

### Observation

An agent could terminate its reasoning loop or state that a request
was complete while some required actions remained unexecuted,
unverified or unresolved.

In compound journeys, the successful completion of one step could
also obscure an incomplete or unsuccessful subsequent step.

A final natural-language summary was therefore insufficient to
establish overall journey completion.

### Interoperability implication

Completion criteria should be derived from the intended outcomes
of the journey rather than from the fact that the agent has
stopped producing further actions.

For a compound request, relevant outcomes may include:

| Journey condition | Interpretation |
|---|---|
| All required outcomes established | Complete within the claimed verification scope. |
| Some outcomes established, others outstanding | Partially complete. |
| Required outcome remains unresolved | Completion not established. |
| Requested outcome differs from observed outcome | Discrepancy requiring disclosure. |
| User elects to stop with outstanding work | Terminated, not necessarily complete. |

A journey may be legitimately terminated without being successfully
completed.

An implementation should preserve that distinction in its
user-facing representation of the result.

---

## 06.06 — Missing evidence is not contradictory evidence

### Observation

Consumer-generated execution reports could describe actions that
were not independently observable in the available evidence.

However, an absent observation did not necessarily demonstrate
that the reported action had not occurred.

The independent record could itself be incomplete.

Conversely, an observation that directly conflicted with a
consumer's reported result represented a different evidentiary
condition.

### Subsequent finding

Distinguishing unsupported claims from contradicted claims
allowed verification results to communicate uncertainty more
accurately.

This distinction was meaningful both when examining individual
actions and when evaluating an entire journey.

### Interoperability implication

Verification should preserve the difference between:

- A claim supported by available evidence.
- A claim contradicted by available evidence.
- A claim for which insufficient evidence is available.

The absence of corroboration should not automatically establish
contradiction.

Equally, an uncorroborated assertion should not acquire verified
status simply because no contradictory observation was found.

### Open question

What minimum evidence should accompany an execution claim so
that another consumer or verifier can evaluate it independently
of the component that originally reported it?

See [07 — Conformance](07-conformance.md) for related considerations
when evaluating execution evidence.

See the experiment [Who authorized the pony?](../experiments/who-authorized-the-pony/README.md) for a practical example.

---

## 06.07 — Observable execution does not require unrestricted disclosure

### Observation

Early execution dashboards made provider activity visible by
recording detailed interaction information.

Some of that information included user-supplied request text,
transaction details and identifiers that were not necessary
for public evaluation of the journey.

A public demonstration of execution transparency could
consequently expose information beyond what its verification
purpose required.

### Interoperability implication

The evidence necessary to substantiate an execution claim should
be distinguished from the information appropriate for public
disclosure.

A public-facing record can communicate relevant execution states
without exposing the full contents of a user's request or
transaction.

Evidence collection, verification and publication may therefore
require different access and disclosure boundaries.

### Consideration

A useful execution record should provide sufficient information
for its intended verification purpose while avoiding unnecessary
retention or disclosure of transaction contents.

Transparency of execution does not inherently require
transparency of every underlying data value.

See the experiment [Who authorized the pony?](../experiments/who-authorized-the-pony/README.md) for a practical example.

---

## Summary

Outcome verification requires preserving distinctions between:

- Non-execution and an unknown outcome.
- Knowledge of an outcome and permission to continue.
- Provisional results and execution evidence.
- Provider-observed values and model-generated interpretations.
- Journey termination and journey completion.
- Missing evidence and contradictory evidence.
- Evidence availability and public disclosure.

These distinctions allow consumers to communicate the limits of
their knowledge without substituting inference for observation.

The reliability of an agent's account of an execution should be
evaluated against the evidence supporting that account, not
against the confidence with which it is presented.

---

[Previous: 05 — Execution](05-execution.md) |
[Return to the Fieldbook index](../README.md) |
[Next: 07 — Conformance](07-conformance.md)
