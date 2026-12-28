![WebMCP Interoperability Fieldbook](./WebMCP%20Interoperability%20Fieldbook.png)

---

Implementation findings, architectural observations and open interoperability questions from building with WebMCP.

This Fieldbook documents observations from six months of building and testing WebMCP across independent-origin providers, browser consumers and multiple model families. 

Its focus is not individual applications, but the interoperability conditions that become visible when agents move beyond isolated tool calls and begin carrying out multi-step journeys across independently controlled surfaces. The entries distinguish observed behavior, implementation findings, architectural implications and outstanding questions. They are intended as a practical resource for builders and contributors to the emerging agentic web.

---

## Index

| No. | Section | Focus |
| :--- | :--- | :--- |
| 01 | [Discovery](docs/01-discovery.md) | Runtime availability, origin boundaries, tool registration, readiness |
| 02 | [Invocation](docs/02-invocation.md) | API compatibility, argument representation, schemas, result normalization |
| 03 | [Navigation](docs/03-navigation.md) | Cross-origin journeys, document identity, canonical origins, consumer deployment models |
| 04 | [Adaptation](docs/04-adaptation.md) | Heterogeneous tool contracts, model differences, incomplete requests |
| 05 | [Execution](docs/05-execution.md) | Authorization boundaries, invocation lifetime, material-term changes |
| 06 | [Outcome&nbsp;Verification](docs/06-outcome-verification.md) | Uncertainty, execution evidence, completion criteria |
| 07 | [Conformance](docs/07-conformance.md) | Failure attribution, equivalent trajectories, qualifying evidence |
| 08 | [Open&nbsp;Questions](docs/08-open-questions.md) | Outstanding interoperability problems and opportunities |

---

## About the findings
Observations are scoped to the browser versions, runtime configurations and experimental conditions under which they were encountered. Architectural implications are presented as considerations, not established protocol requirements.

This is a living document.

## About the evidence
These findings are drawn from experimental implementations, controlled tests and practical development experience.

The Fieldbook is an editorial collection of those observations, rather than a complete archive of the underlying experiments.
Some implementations and associated research records remain private.

Selected public implementation references and reproducible examples may be added as the Fieldbook develops.

## Discussion and contributions

Additional observations, reproducible counterexamples, alternative approaches and relevant specification proposals are welcome through the issue tracker.


---

### Suggested citation

Kriss Baldovino (2026). WebMCP Interoperability Fieldbook. Ziola.
https://github.com/zioladev/webmcp-fieldbook

### License

The WebMCP Interoperability Fieldbook is licensed under the
[Creative Commons Attribution 4.0 International License](LICENSE)
(CC BY 4.0).

Please retain attribution when sharing or adapting this work. Copyright © 2026 Kriss Baldovino / Ziola.

The published documentation in this repository is licensed under the Creative Commons Attribution 4.0 International License (CC BY 4.0).
https://creativecommons.org/licenses/by/4.0/
