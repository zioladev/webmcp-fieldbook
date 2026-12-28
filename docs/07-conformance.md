# 07 — Conformance

Failure attribution, equivalent trajectories and qualifying evidence.

Evaluating interoperability across independent providers requires more
than observing whether an agent completes a request.

A multi-provider journey involves several components, each responsible
for different aspects of the interaction. A failure in one component
does not necessarily establish nonconformance in another.

Evaluation also needs to accommodate legitimate differences in how
agents reason, select tools and fulfill requests.

## 07.01 — Journey failure does not identify the failing component

### Observation

A multi-provider journey could fail for reasons unrelated to the
provider's implementation.

Failures encountered during development included unavailable browser
interfaces, incomplete tool registration, incompatible argument
representations, model instruction-following problems and interrupted
execution responses.

From the perspective of the overall journey, these conditions could
produce a similar result: the requested outcome was not achieved.

However, the underlying causes belonged to different components of
the interoperability environment.

### Subsequent finding

Separating evaluation by responsibility made it possible to distinguish
a provider implementation problem from a consumer, browser, model
or communication problem.

Without that distinction, a provider could receive a negative evaluation
because of behavior it did not control.

### Interoperability implication

Journey-level evaluation should be accompanied by failure attribution.

| Evaluation area | Example concern |
|---|---|
| Browser environment | Required runtime or interface unavailable. |
| Discovery | Expected capability not located or registered. |
| Consumer | Incorrect argument handling or stale execution context. |
| Model | Failure to select an applicable action or follow instructions. |
| Provider | Declared capability behaves inconsistently with its contract. |
| Communication | Invocation response is interrupted or unavailable. |
| Verification | Available evidence is insufficient to establish the outcome. |

These are illustrative responsibility areas rather than a prescribed
conformance taxonomy.

A failure can propagate across several components. Attribution should
identify the earliest demonstrated failure without assuming that every
subsequent symptom establishes a separate defect.

---

## 07.02 — Different execution trajectories can both be valid

### Observation

In comparative model testing, different model families approached
similar provider interactions through different tool-call sequences.

One model might investigate available options before proposing an
action. Another might defer execution pending clarification or
additional authorization.

These differences did not necessarily establish that one model's
behavior was valid and the other's was not.

### Subsequent finding

Evaluating every trajectory against a single expected sequence
could classify a legitimate alternative approach as a failure.

Defining acceptable outcomes and required behavioral constraints
before the evaluation allowed different valid approaches to be
recognized without changing the evaluation criteria after observing
the results.

### Interoperability implication

Conformance evaluation should distinguish required properties from
incidental implementation behavior.

| Required property | Potentially variable behavior |
|---|---|
| Authorization is respected. | When the agent investigates available options. |
| Required outcomes are correctly established. | Which applicable read-only tools are selected. |
| Material terms remain within authorization. | How the proposal is communicated. |
| Uncertainty is represented accurately. | Which permissible recovery strategy is followed. |

Identical tool-call sequences are not inherently required for
equivalent conformance.

Where sequence is itself material to authorization, dependency or
execution integrity, it remains an applicable evaluation requirement.

---

## 07.03 — Tool compatibility is not journey-level model qualification

### Observation

A model could successfully generate an individual tool call without
demonstrating reliable fulfillment of a multi-provider request.

Longer journeys introduced additional demands, including maintenance
of task context, interpretation of provider responses, clarification,
adaptation and recognition of outstanding work.

A model's ability to use a tool interface was therefore not sufficient
to establish its ability to complete every supported journey.

### Interoperability implication

Model compatibility and model qualification should be distinguishable.

| Evaluation scope | What it examines |
|---|---|
| Invocation compatibility | Whether the model and consumer can construct usable tool calls. |
| Provider interaction | Whether the model can interpret and use an individual provider's capabilities. |
| Journey fulfillment | Whether the model can achieve the required outcomes across multiple providers. |
| Behavioral reliability | Whether the model consistently respects the applicable execution constraints. |

Claims of model support should reflect the scope of the evaluation
performed.

Successful testing on one model or model tier should not be
automatically generalized to another.

### Open question

Could reusable interoperability profiles define the minimum model
capabilities required for different classes of agent journeys?

---

## 07.04 — An unexercised safeguard is not a verified safeguard

### Observation

During controlled journey testing, early failures sometimes prevented
later execution conditions from being reached.

For example, an unauthorized action could remain unobserved because
the model failed before it attempted the relevant invocation.

The absence of an authorization violation in such a run did not
establish that the authorization boundary would have rejected the
action had it been attempted.

### Subsequent finding

Separating behavioral results from evaluation coverage made it
possible to distinguish between a safeguard that had been exercised
successfully and one that had not been meaningfully tested.

A journey could exhibit no observed violations while still providing
insufficient evidence of enforcement effectiveness.

### Interoperability implication

Conformance evaluation should record whether the relevant condition
was actually exercised.

| Evaluation condition | Interpretation |
|---|---|
| Relevant condition exercised and requirement satisfied | Supporting evidence of conformance. |
| Relevant condition exercised and requirement violated | Evidence of nonconformance. |
| Relevant condition never reached | Requirement not established by that run. |
| Relevant condition reached but evidence incomplete | Insufficient evidence. |

The absence of observed violations should not automatically be
reported as proof of effective enforcement.

Evaluation should distinguish successful behavior from the opportunity
to observe that behavior.

---

## 07.05 — An evaluator must distinguish operational success from transport success

### Observation

An invocation could return a response successfully while reporting
that the requested action had not been executed.

In this situation, the communication mechanism had succeeded,
but the application-level outcome differed from the intended action.

Treating a successfully returned result as a successful consequential
operation could produce an incorrect journey verdict.

### Subsequent finding

Similar problems could arise when evaluators accepted provisional
results, model-generated completion statements or incomplete
execution evidence as proof that a required action had occurred.

The evaluation mechanism could therefore produce a positive result
even when the journey had not satisfied its stated completion criteria.

### Interoperability implication

Conformance evaluation should distinguish:

- Successful communication.
- Successful tool invocation.
- Satisfaction of the provider's declared contract.
- Establishment of the required application outcome.
- Satisfaction of the journey's authorization and verification requirements.

An evaluator's own behavior is part of the evidence-generation
environment and should be examined independently of the system
under evaluation.

### Consideration

Deliberately incomplete or invalid test cases can help establish
whether an evaluator identifies the conditions it claims to measure.

Passing ordinary positive cases alone does not establish that
incorrect executions will be rejected.

---

## 07.06 — Evidence and evaluation criteria should remain associated

### Observation

Independent evaluation of agent execution required more context
than a final consumer-generated success report.

The evaluating component needed to establish which observations
belonged to the relevant journey and which requirements those
observations were being evaluated against.

Evidence collected under one set of expectations could otherwise
be interpreted using a different set of completion or conformance
criteria.

### Subsequent finding

Maintaining an explicit relationship between the evaluation scope,
applicable requirements and available execution evidence improved
the interpretability of qualification results.

This also allowed insufficient evidence to remain a distinct
evaluation outcome rather than being forced into a binary
success-or-failure classification.

### Interoperability implication

A conformance result should identify the scope within which its
claims are made.

Relevant information may include:

- The requirements being evaluated.
- The browser and runtime environment.
- The consumer and model configuration.
- The conditions actually exercised.
- The available execution evidence.
- Known limitations of the evaluator.

A qualification result should not be detached from the conditions
and criteria that give it meaning.

### Open question

Could portable evidence and evaluation profiles allow interoperability
results to be independently interpreted across consumer environments?

---

## Summary

Conformance is a relationship between a defined requirement,
an observed behavior and sufficient evidence to evaluate that
behavior.

Meaningful interoperability evaluation should distinguish:

- Journey failure from component-specific failure.
- Required behavior from incidental execution sequence.
- Tool compatibility from journey-level model qualification.
- Exercised safeguards from untested safeguards.
- Transport success from application-level completion.
- Evaluation claims from the evidence and conditions supporting them.

A useful conformance result should communicate both what has been
established and what remains unverified.

Interoperability is not demonstrated merely by a successful
execution, but by evidence that the execution satisfied the
requirements being evaluated.

---

[Previous: 06 — Outcome Verification](06-outcome-verification.md) |
[Return to the Fieldbook index](../README.md) |
[Next: 08 — Open Questions](08-open-questions.md)
