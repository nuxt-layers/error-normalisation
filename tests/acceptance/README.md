# Assertion execution and evidence handover

The normative requirements remain in `docs/test-specification.md`. The inventory
assigns all 252 IDs to a primary verification route: 175 repository-local tests
and 77 evidence checks. The latter include all 59 G4 integration requirements,
plus governance, cross-environment, packaged consumer, performance and
security assessments. The existing compile-time, conformance and performance
fixtures remain supporting checks; the inventory is not acceptance evidence.

## Run in authorised CI / owner environment

Follow the specification's exact accepted toolchain, frozen install and build
procedure before `pnpm test`. Node tests import the package root, not source
aliases. The root test command includes the named local and inventory suites.
The published ESM/declarations must be genuinely regenerated and reviewed.
Follow the existing independent browser and packaged installation procedures.

The separate acceptance command is:

```sh
ERROR_NORMALISATION_CANDIDATE=<full-candidate-commit-sha> \
ERROR_NORMALISATION_EVIDENCE=<absolute-path-to-evidence-json> \
node --test tests/acceptance/evidence.test.mjs
```

Set the placeholders to real values using your shell's syntax. Evidence must
be produced by the responsible consumer/provider or accepted assessor against
the exact candidate. Run the actual provider tests in their own repositories
and attach immutable execution reports, not simulated passing records. Do not
check private receipts or raw exception data into this repository.

Evidence JSON shape:

```json
{
  "candidateSha": "<40-character candidate SHA>",
  "observations": [
    {
      "id": "<normative assertion ID>",
      "candidateSha": "<same candidate SHA>",
      "origin": "actual-integration",
      "executor": "<responsible execution identity>",
      "sourceRevision": "<exact source revision>",
      "consumerRevision": "<exact consuming capability revision>",
      "providerRevision": "<exact provider revision when applicable>",
      "providerContractRef": "<accepted contract reference>",
      "executionRef": "<actual test execution reference>",
      "evidenceRef": "<immutable evidence reference>",
      "observed": {}
    }
  ]
}
```

The named checks in evidence.test.mjs define required observed fields and
comparisons per assertion. Non-integration rows use actual-execution or
accepted-assessment origins; provider revision is required for LOG/AUD/OBS/SINK.
No evidence is supplied, and no applicable check is skipped. Missing or
duplicate observations fail the named test. The evidence validator checks
structure, relationships and expected outcomes; it cannot authenticate
externally supplied evidence. Reviewers must establish authenticity,
traceability, applicable controls and owner acceptance against the source
reports. Neither this validator nor a synthetic fixture proves a provider's
behaviour. No gate is certified by this test implementation alone.

No implementation, generated runtime, architecture, or provider repository
was changed by this test-suite increment. G1, target-contract acceptance,
actual consumer/provider evidence and genuine runtime regeneration remain
merge prerequisites.
