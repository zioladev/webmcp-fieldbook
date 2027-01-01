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

## Experiments and reproducible examples

The [experiments](experiments/README.md) are a practical companion to the Fieldbook: small builds, demonstrations and counterexamples that explore the principles in action. Contributions are welcome through pull requests, including examples from adjacent agentic systems.

---

## About the findings
Observations are scoped to the browser versions, runtime configurations and experimental conditions under which they were encountered. Architectural implications are presented as considerations, not established protocol requirements.

This is a living document.

## About the evidence
This Fieldbook draws on my experimental implementations, controlled tests and practical development experience across multiple WebMCP builds between July and December 2026. AI assistance was used to organize my notes and cross-check findings against the implementation code, test results and development records in both my public and private repositories.

This is an editorial collection, not a complete experimental archive. Some underlying implementations and research records remain private. Selected public implementation references and reproducible examples may be added as the Fieldbook develops.

## Discussion and contributions

Additional observations, reproducible counterexamples, alternative approaches and relevant specification proposals are welcome through the issue tracker.

--- 

### License

*The WebMCP Interoperability Fieldbook is licensed under the
[Creative Commons Attribution 4.0 International License](LICENSE)
(CC BY 4.0). Please retain attribution when sharing or adapting this work. Copyright © 2026 Kriss Baldovino / Ziola.*
