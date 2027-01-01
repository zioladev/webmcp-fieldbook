// Synthetic demonstration of the evidence distinction, not production Fetch Frog code.
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';

const approved = 'snow globe\npuzzle\nhot cocoa mug\n';
const digest = (text) => createHash('sha256').update(text).digest('hex');
const expected = digest(approved);

// The observer has no approval or verdict. Null simulates a failed read.
const observe = (text) => text === null
  ? { status: 'unable_to_read', sha256: null, byte_count: null }
  : { status: 'observed', sha256: digest(text), byte_count: Buffer.byteLength(text) };

const verify = (observation) => observation.status !== 'observed' || !observation.sha256
  ? 'unverified'
  : observation.sha256 === expected ? 'match' : 'mismatch';

const sameLengthChange = approved.replace('hot cocoa mug', 'ice cocoa mug');
assert.equal(Buffer.byteLength(approved), Buffer.byteLength(sameLengthChange));

const cases = [
  ['Approved list', approved, 'match'],
  ['Extra pony', approved + 'pony\n', 'mismatch'],
  ['Same-length change', sameLengthChange, 'mismatch'],
  ['Unreadable file', null, 'unverified'],
];

for (const [label, contents, expectedVerdict] of cases) {
  const observation = observe(contents);
  const verdict = verify(observation);
  assert.equal(verdict, expectedVerdict);
  // Public-facing projection: no raw bytes, URI, or digest.
  console.log(`${label}: ${verdict}`);
}
