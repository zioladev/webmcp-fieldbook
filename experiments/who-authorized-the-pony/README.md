# Who authorized the pony?

*Checking It Twice · Atlassian Codegeist 2026*

Nick approved three gifts in Jira. The file on the SFTP server contained all three.

It also contained a pony.

## The question

What happens when the system that holds an approval is not the system that holds the delivered artifact?

An approved status in Jira establishes that an approval was recorded. It does not establish what arrived on the server. An agent that reads only the approval has no independent evidence that the delivered file matches it.

## The build

Fetch Frog splits the job across four responsibilities:

| Responsibility | What it knows |
| :--- | :--- |
| Authority | Jira holds the approved list and its fingerprint. |
| Observation | A read-only adapter on Vercel reads the actual SFTP file and fingerprints the bytes. |
| Verification | The Forge app compares the observed fingerprint with the approved fingerprint. |
| Reporting | A Rovo agent, also accessible through Atlassian MCP, reports the audit results. |

The adapter never receives the approved fingerprint. It can establish what it read, but it cannot decide whether the pony was authorized. The verifier establishes whether the observed bytes match the approved record; it still cannot say who added the pony.

## Three very different answers

| What the verifier has | Outcome |
| :--- | :--- |
| An observation with the same fingerprint as the approved record | Match |
| An observation with a different fingerprint | Mismatch |
| No usable observation of the file | Unverified |

If the server cannot be reached, the file is not automatically wrong. If the fingerprints differ, that is a real discrepancy. The verification result should preserve the distinction.

There is also no need to return the whole gift list just to establish whether its fingerprint matches. Fetch Frog's adapter omits file text by default; eligible SFTP reads can return it on explicit request when a more detailed comparison is needed. The observation still includes source and timing metadata, so what to disclose publicly is a separate decision.

## Try the idea

Run `node try-it.mjs` from this folder (Node.js 20+, no dependencies). The small synthetic example holds one approval fixed and shows a match, the extra pony, a same-length change and an unreadable artifact. Its summary does not reveal the file contents or source locator.

This is an illustration of the principle, not a reproduction of the deployed Forge app. The live build uses Jira, SFTP, Vercel and Atlassian MCP rather than native WebMCP. It is a point-in-time integrity check; a mismatch alone cannot establish who changed the file, when it changed, or whether it changed after the observation.

## Explore further

- [Public Fetch Frog adapter](https://github.com/zioladev/fetchfrog-adapter)
- [Observation contract](https://github.com/zioladev/fetchfrog-adapter/blob/main/src/contract.ts)
- [06.06: Missing evidence is not contradictory evidence](../../docs/06-outcome-verification.md#0606--missing-evidence-is-not-contradictory-evidence)
- [06.07: Observable execution does not require unrestricted disclosure](../../docs/06-outcome-verification.md#0607--observable-execution-does-not-require-unrestricted-disclosure)

[Return to experiments](../README.md)
