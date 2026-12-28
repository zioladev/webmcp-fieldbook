# 01 — Discovery

Runtime availability, origin boundaries, tool registration and readiness.

WebMCP tool discovery appears relatively straightforward when working with a single
page in a controlled browser environment. Moving between independently controlled
websites introduces additional conditions that determine whether a capability can
actually be discovered and used.

The following observations were collected between July and December 2026 during
development and testing of multi-provider browser agent journeys.

## 01.01 — Runtime availability is not inherited across origins

### Observation

During origin-trial testing, a working WebMCP consumer could navigate from a
tool-enabled website to another website and find that the expected WebMCP
interface was unavailable.

Enabling WebMCP through an origin-trial token on one participating origin did
not enable it on subsequent destinations. Browser-level feature enablement
could mask this distinction during development.

A successful journey within a developer's configured browser was therefore
not sufficient evidence that the same journey would work in another
visitor's browser.

### Interoperability implication

Runtime availability should be treated as a property of the destination
surface within its current browser environment, rather than a property
inherited from the consumer or preceding provider.

Capability discovery and runtime availability are separate conditions.
Knowing that a provider offers a capability does not establish that the
current browser can access it.

### Consideration

A provider's published capability information could include the conditions
under which its tools are accessible, allowing consumers to identify
compatibility limitations before attempting a navigation.

---

## 01.02 — A website address is not necessarily a tool-bearing surface

### Observation

Tools were sometimes registered on specific pages rather than across an
entire website.

Navigating to a website's homepage could produce an empty tool discovery
result, even when another page on the same origin exposed the capabilities
needed to complete the request.

The provider was available. The capability existed. The consumer had
simply arrived at the wrong surface.

### Interoperability implication

Provider identity, capability identity and capability location should not
be treated as interchangeable.

Consumers need a reliable way to identify the page on which a particular
capability is exposed, without assuming that tools are registered at the
root of a website.

The tool-bearing surface may also be the provider's human-facing landing
page; a separate endpoint is not inherently required.

### Consideration

Capability declarations could identify the canonical tool-bearing URL
rather than supplying only a provider's domain.

---

## 01.03 — Page readiness is not tool readiness

### Observation

Successful page navigation did not consistently coincide with successful
tool discovery.

Tools sometimes registered after the document had loaded. In other cases,
registration occurred incrementally: read-only capabilities appeared first,
followed later by state-changing capabilities.

An immediate discovery attempt could therefore return either no tools
or an incomplete set of tools.

### Subsequent finding

Waiting until the first tool appeared did not fully resolve the problem.
The first available tool was not necessarily the capability required
for the current request.

Tool availability could also change between successive model turns
within the same document.

Bounded polling and repeated discovery reduced these failures in the
implementations tested, without requiring a universal registration delay.

### Interoperability implication

Consumers should distinguish between:

- Document readiness
- Runtime availability
- Initial tool registration
- Availability of the required capability

Discovery results represent an observation of the current tool surface,
not necessarily a permanent inventory of that surface.

### Open question

Could a standardized readiness or registration-change signal reduce
the need for polling while accommodating incremental and dynamic
tool registration?

---

## 01.04 — An unavailable runtime is not a broken provider

### Observation

Changes to runtime availability, including those encountered during
origin-trial token rotation, could make a previously accessible WebMCP
surface disappear without producing a corresponding failure in the
website's ordinary human-facing functionality.

The website remained accessible even though its agent-facing capability
surface was unavailable.

From the consumer's perspective, this could look similar to a provider
that had never implemented WebMCP.

### Implementation consideration

Provider registration should tolerate environments in which the expected
runtime is unavailable.

The absence of WebMCP support should not prevent the underlying website
from functioning for human visitors, nor should client-side registration
assumptions interfere with server-side rendering.

Consumers would also benefit from distinguishing several discovery
conditions:

| Condition | Interpretation |
|---|---|
| Runtime unavailable | The expected WebMCP interface is not accessible in the current environment. |
| Registration pending | A runtime is available, but tool registration may not have completed. |
| Capability absent | The required capability was not discovered within the applicable observation window. |
| Capability available | The required tool is currently discoverable. |

These are suggested diagnostic distinctions, not standardized WebMCP
runtime states.

### Interoperability implication

A discovery failure should not automatically be attributed to the
provider's implementation.

Useful diagnostics identify the layer at which discovery stopped,
rather than treating every unsuccessful discovery attempt as
an equivalent failure.

---

## 01.05 — Browser test environments can distort discovery results

### Observation

Browser automation environments did not consistently expose the same
WebMCP interfaces as manually configured interactive browsers.

In December 2026 testing, a Chromium 141 environment used for browser
automation did not expose the expected `document.modelContext` interface.

Subsequent experiments using headless Chrome 149 with explicit WebMCP
feature enablement made native tool discovery possible.

An experimental Chrome DevTools Protocol interface also provided a way
to observe registered tools in that environment.

### Interoperability implication

A failed automated discovery test may indicate an unsupported runtime
configuration rather than a failure of the provider being tested.

Browser-based interoperability tests should record the browser version,
feature configuration, execution environment and discovery path used
during observation.

Results obtained through experimental testing interfaces should not
automatically be generalized to ordinary visitor environments.

### Scope

These findings describe specific browser configurations encountered
during development. They do not establish the current availability or
stability of experimental interfaces across all browser versions.

---

## Summary

The discovery stage involves more than establishing whether a website
publishes WebMCP tools.

A consumer must also establish whether:

- The runtime is accessible in the destination environment.
- It has reached the appropriate tool-bearing surface.
- The required capability has completed registration.
- The discovered capability remains available when needed.

These conditions become particularly important when a journey spans
multiple independently controlled origins.

Discovery is an environment-dependent observation, not an unconditional
guarantee of capability availability.

---

[Return to the Fieldbook index](../README.md) |
[Next: 02 — Invocation](02-invocation.md)
