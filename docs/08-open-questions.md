# 08 — Open Questions

Outstanding interoperability problems and opportunities.

The preceding sections document observations encountered while building
and testing agent journeys across independently controlled provider
surfaces.

Several of these observations suggest broader questions concerning how
capabilities are discovered, invoked, authorized and evaluated as the
agentic web develops.

The following questions emerge from implementation experience. They
are not assertions that existing proposals or ongoing standards work
have failed to address them, nor are they prescribed solutions.

## 08.01 — Capability accessibility and readiness

A provider may advertise a capability that is temporarily unavailable,
accessible only under certain browser configurations, or registered
on a particular page.

Discovery of a capability does not independently establish its
immediate accessibility.

### Questions

- How could providers communicate where and under what conditions
  their capabilities are accessible?
- Can consumers distinguish an unavailable runtime from incomplete
  registration or an unavailable capability?
- Could readiness and registration-change signals accommodate
  dynamic tool surfaces without requiring continuous polling?

Related findings:
[01 — Discovery](01-discovery.md).

---

## 08.02 — Invocation compatibility and execution semantics

Differences in invocation interfaces and argument representations
can introduce compatibility failures after otherwise successful
tool discovery.

Compatibility mechanisms that depend on speculative invocation
may themselves introduce unintended execution.

### Questions

- Can invocation requirements be established before dispatching
  a tool call?
- What distinctions should invocation errors expose between
  pre-dispatch rejection, interrupted execution and completed
  execution with an unsuccessful response?
- Can result contracts communicate application-level outcomes
  independently of transport and invocation success?

Related findings:
[02 — Invocation](02-invocation.md),
[06 — Outcome Verification](06-outcome-verification.md).

---

## 08.03 — Consumer profiles and execution context

Different consumer environments provide different combinations
of navigation, orchestration and execution capabilities.

Even within one browser environment, a selected capability may
become stale when its underlying document changes.

### Questions

- Could consumer profiles communicate the interoperability
  properties supported by different deployment models?
- How might providers and consumers distinguish native invocation
  from supported alternative execution paths?
- Could portable document and invocation identities preserve
  the relationship between capability discovery, tool selection
  and execution?
- How should changes to a document or its tool surface affect
  previously selected invocations?

Related findings:
[03 — Navigation](03-navigation.md).

---

## 08.04 — Capability semantics across heterogeneous providers

Independent providers may offer comparable capabilities through
different tool names, schemas and sequences of operations.

Syntactic compatibility alone does not establish that two
capabilities have equivalent meaning or effects.

### Questions

- What information is necessary to describe a capability
  independently of its particular implementation?
- How can consumers establish meaningful relationships between
  heterogeneous provider contracts?
- What distinguishes structural compatibility from semantic
  equivalence?
- Can consumers accommodate provider-specific behavior without
  accumulating hardcoded knowledge of individual providers?

Related findings:
[02 — Invocation](02-invocation.md),
[04 — Adaptation](04-adaptation.md).

---

## 08.05 — Execution effects and authorization scope

Consumers may encounter tools whose names do not reliably indicate
their effects.

An invocation may also conform to a provider's declared contract
while exceeding the scope of the user's authorization.

### Questions

- How can providers express execution effects in a portable form?
- What evidence would allow consumers to establish confidence in
  those declarations?
- How might material authorization terms be represented across
  heterogeneous provider contracts?
- How can different authorization models preserve a verifiable
  relationship between permission and execution?
- What information should accompany an authorization when its
  originating and enforcing components are independently controlled?

Related findings:
[05 — Execution](05-execution.md).

---

## 08.06 — Invocation lifetime and uncertain outcomes

A consumer may stop waiting for an invocation while the provider
remains capable of completing it.

Interrupted communication can leave the consumer unable to determine
whether an action occurred.

### Questions

- Could shared invocation identities improve reconciliation
  between consumers and providers?
- How should authorization expiry, cancellation and execution
  completion relate to one another?
- What would allow a provider to establish non-execution for
  a particular invocation?
- How could providers expose deduplication guarantees in a form
  consumers can meaningfully evaluate?
- Can uncertain outcomes be represented consistently without
  collapsing them into ordinary success or failure states?

Related findings:
[05 — Execution](05-execution.md),
[06 — Outcome Verification](06-outcome-verification.md).

---

## 08.07 — Journey dependencies and continuity

An unresolved outcome may affect subsequent actions without
necessarily preventing every independent part of a journey
from proceeding.

The relevant dependencies may emerge during fulfillment rather
than being known when the original request is submitted.

### Questions

- How can consumers represent dependencies within dynamically
  assembled journeys?
- What information is needed to determine whether an action
  depends on an unresolved outcome?
- Can consumers continue independent investigation without
  weakening safeguards around unresolved consequential actions?
- What journey information should survive changes to the
  participating model, document or consumer session?

Related findings:
[04 — Adaptation](04-adaptation.md),
[06 — Outcome Verification](06-outcome-verification.md).

---

## 08.08 — Portable execution evidence

A provider's execution report, a consumer's interpretation of
that report and an independent observation represent different
sources of information.

Evaluating execution claims across independently controlled
systems requires sufficient context to distinguish those sources.

### Questions

- What minimum information should accompany an execution claim?
- How can evidence remain associated with the relevant invocation
  and provider?
- How should verification distinguish missing, supporting and
  contradictory evidence?
- What information can be carried between providers without
  losing its provenance?
- How can useful evidence remain available for verification
  without unnecessarily exposing transaction contents?

Related findings:
[06 — Outcome Verification](06-outcome-verification.md).

---

## 08.09 — Interoperability qualification

Different models and consumer environments may fulfill comparable
requests through different valid execution trajectories.

Evaluating them against one expected implementation sequence
can obscure legitimate variation.

### Questions

- Could shared conformance profiles evaluate required properties
  without prescribing identical execution trajectories?
- How should failures be attributed across browser, consumer,
  model and provider responsibilities?
- What constitutes sufficient coverage to establish that an
  execution safeguard was meaningfully evaluated?
- How can evaluation criteria remain associated with the evidence
  supporting a qualification result?
- What minimum capabilities should different classes of agent
  journeys require from a participating model?

Related findings:
[07 — Conformance](07-conformance.md).

---

## Further investigation

These questions do not necessarily require a single interoperability
mechanism or architecture.

Some may be addressed through browser capabilities, others through
provider contracts, consumer behavior, execution protocols or
independent verification mechanisms.

Distinguishing which component owns a particular responsibility is
itself an important part of the investigation.

As agent interactions extend beyond individual tool calls into
multi-provider journeys, interoperability concerns increasingly
involve continuity, authority, evidence and the interpretation
of outcomes across independently controlled environments.

Establishing those relationships without requiring uniform provider
implementations remains an important area of exploration.

This Fieldbook will continue to evolve as further implementation
experience becomes available.

---

## Discussion

Additional observations, counterexamples, relevant specification
proposals and alternative implementation approaches are welcome
through the repository's issue tracker.

Findings should be evaluated within the conditions under which
they were observed. Differing results are particularly useful
when accompanied by information about the browser, runtime,
consumer and provider environment.

---

[Previous: 07 — Conformance](07-conformance.md) |
[Return to the Fieldbook index](../README.md)
