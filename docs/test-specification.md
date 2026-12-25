# Error Normalisation — Test and Acceptance Specification

> **Draft candidate execution addendum (25 December 2026).** Owner explicitly authorised preparation in the Error Normalisation repository only; formal G1 and target-contract acceptance remain outstanding. Architecture reviewed a3a5cd327e8ef9395964854cbcc180f55e0cdbd5; package baseline 088f6c790af89357171481287700b4783a7ac263. No change to other artefacts. Do not merge, release or adopt. The 252 named requirements below remain specification objectives, not claimed coverage or passed tests. The architecture design/descriptor currently expose eight operations; the proposed contract and source expose seven. Existing packaged runtime and declarations remain the five-operation baseline pending genuine generation, and no runtime code is edited by hand.
>
> Candidate implementation: `shared/index.ts`; prepared root contract/negative matrices and vectors in `tests/seven-operation-contract.test.mjs`, type fixture `tests/contract-types.ts` via `tsconfig.contract-tests.json`, measured repeat/bounds fixture `tests/performance.test.mjs`, browser fixture `tests/browser/index.html` and `verify.mjs`. All not run. These are an initial executable suite, not exhaustive execution of every assertion or G4 integration. §15 remains the single requirement-to-evidence register; references to real providers, consumer comparisons, static evidence, allocation measurements and browser checks remain pending. Source-side G4 integration belongs to actual authorised owners.
>
> CI/owner handover (accepted toolchain from toolchain.json, Node 26.14.0, pnpm 12.25.1, TS 6.0.3): verify branch/candidate SHA and frozen install; run `pnpm build` to genuinely emit runtime/ files, commit the verified generated output to this draft branch, then run `pnpm typecheck`, `pnpm exec tsc -p tsconfig.contract-tests.json`, `pnpm test`, and repeat `pnpm build` with a clean `git diff -- runtime`. Browser fixture: serve repository root with the owner's local static server and open tests/browser/index.html in the accepted Chromium environment; save result/environment/measurements. Test scripts are not invoked by the coding agent; no substitute output or provider. Record all gaps, including actual consumer compatibility and G1 CDC-37, full assertion coverage, actual independent package install, performance peak temporary allocation and G4 evidence, before applicable acceptance. No new dependencies or versions.


**Artefact:** `nuxt-layers/error-normalisation`  
**Package:** `@nuxt-layers/error-normalisation`  
**Design:** Revised seven-operation target  
**Date:** 25 December 2026  
**Status:** Assurance-completed test specification proposal, 25 December 2026; accepted canonical revision, exact harness manifest, and execution evidence remain pending. No test execution, repository modification, release or operational acceptance is claimed.

The artefact must be proven correct at three distinct levels:

1. **Design correctness** — conformity with architecture, package boundaries and the revised seven-operation contract.
2. **Functional and operational correctness** — each operation produces precisely the specified result, including validation, disclosure, failure handling, compatibility and performance.
3. **Integrated operational correctness** — consuming capabilities use the artefact correctly within real operations, including Logging, Audit and Observability.

Because Error Normalisation is a stateless TypeScript library, operational correctness does not require a running Error Normalisation service, database, API server or infrastructure.

**Authority:** This specification captures the preceding test and acceptance response, which checked the revised design and build specification against [CONTRACT.md](https://github.com/nuxt-layers/error-normalisation/blob/master/CONTRACT.md) (retrieved blob `93635c15126daf76105837487ec5a2c931224b05`). The retrieved repository contract still declares eight operations; verification targets the revised seven-operation design only after the reconciled contract is accepted. Tests below are proposed assertions, not evidence of current implementation or provider availability.

## 1. Verification categories

| Test category | What it establishes | Responsibility |
|---|---|---|
| Architectural conformance | Correct artefact boundaries and dependencies | Error Normalisation |
| Public contract conformance | Correct exports, types, signatures and constants | Error Normalisation |
| Functional testing | Correct results from all seven operations | Error Normalisation |
| Security and disclosure | No unauthorised information exposure | Error Normalisation and consumer |
| Statelessness and determinism | No mutation, retained information or side effects | Error Normalisation |
| Boundary and robustness | Correct handling of malformed and oversized inputs | Error Normalisation |
| Performance | Acceptable execution time and bounded resource use | Error Normalisation |
| Compatibility | Existing supported consumers continue to work | Error Normalisation and consumer |
| Integration | Correct use within actual capability operations | Consuming capability |
| Retention and accountability | Correctly admitted, retained and reconciled evidence | Consuming capability and retention provider |

**Central testing principle:** Every test must assert the precise expected result, what information must be absent, and any prohibited side effects. Merely asserting successful return is insufficient. Use the accepted contractual conformance vectors V01–V21, with V15 amended to exercise internal correlation projection through `normaliseError` rather than the removed public operation. The IDs below are test-specification identifiers, not counts of individual executable cases.

## 2. Architectural conformance tests

| Test ID | Test | Required assertions |
|---|---|---|
| ARC-001 | Artefact classification | Standalone, stateless TypeScript library. |
| ARC-002 | Public interface | Exactly seven public callable operations exported. |
| ARC-003 | Private correlation | `preserveCorrelation` is not exported, publicly declared or discoverable. |
| ARC-004 | Dependencies | No runtime or peer dependencies. |
| ARC-005 | Framework independence | No imports or dependencies on Nuxt, Nitro, Vue or any other application framework. |
| ARC-006 | Persistence independence | No database, filesystem, cache, storage or persistence implementation. |
| ARC-007 | Service independence | No dependencies on Logging, Audit, Observability, IAM, Clock or other capabilities. |
| ARC-008 | Configuration independence | No environment variables, external configuration or initialisation required. |
| ARC-009 | Transport independence | No HTTP endpoints, listeners, middleware or response transmission. |
| ARC-010 | Event independence | No publication of events or messages. |
| ARC-011 | Catalogue ownership | No catalogue registration, global registry or retained catalogue index. |
| ARC-012 | Architecture consistency | Architecture record, descriptor, generated index and `CONTRACT.md` declare identical public interfaces. |
| ARC-013 | Package structure | One public ESM entry point, with ready-to-use JavaScript and TypeScript declarations. |
| ARC-014 | Correlation ownership | No identifier generation, correlation lifecycle, historical record linkage or reference persistence. |

Use static architectural inspection and, where applicable, executable tests.

## 3. Public contract tests

| Test ID | Required assertions |
|---|---|
| CON-001 | `resolveDefinition` is available from the package root with the contractual signature. |
| CON-002 | `classifyError` is available with the contractual signature. |
| CON-003 | `normaliseError` supports both request-record and legacy positional overloads. |
| CON-004 | `sanitiseError` supports the same overloads as `normaliseError`. |
| CON-005 | `prepareMessageReference` supports the documented arguments and return type. |
| CON-006 | `qualifyRetryAdvice` is available with the contractual signature. |
| CON-007 | `formatStandardError` is available with the contractual signature. |
| CON-008 | All operations are synchronous and return their declared types, not promises. |
| CON-009 | Importing `preserveCorrelation` from the package root fails type-level verification. |
| CON-010 | Importing private implementation modules through package subpaths is not supported. |
| CON-011 | `Parameters<typeof normaliseError>` describes the legacy positional overload. The same applies to `sanitiseError`. |
| CON-012 | `SCHEMA_VERSION` equals `1`. |
| CON-013 | `LIMITS` is frozen and contains exactly the contractual values. |
| CON-014 | No public correlation-only type remains if exclusively required by the removed operation. |

### Contractual limits

Assert these exact values, rather than merely checking that limits exist.

| Limit | Expected value |
|---|---:|
| `definitions` | 256 |
| `token` | 96 |
| `messageParameters` | 16 |
| `resultBytes` | 16,384 |
| `problemBytes` | 65,536 |
| `title` | 256 |
| `detail` | 2,048 |
| `uriReference` | 2,048 |

## 4. Common test fixtures

Tests use controlled, illustrative source catalogues rather than depending upon a particular capability's operational implementation.

```typescript
const catalogue: Catalogue = {
  schemaVersion: 1,
  source: 'orders',
  revision: '1',
  definitions: [
    {
      inputCode: 'QTY',
      code: 'order.quantity',
      category: 'invalid',
      messageKey: 'order.quantity',
      retry: 'no',
      severity: 'warning',
      field: 'quantity',
      correctionMessageKey: 'order.quantity.correct'
    },
    {
      inputCode: 'TIMEOUT',
      code: 'order.timeout',
      category: 'unavailable',
      messageKey: 'order.timeout',
      retry: 'yes',
      severity: 'error'
    }
  ]
}
```

### Mandatory generic projection fixture

Every applicable fallback test must assert deep equality with this exact object:

```typescript
const genericProjection = {
  schemaVersion: 1,
  code: 'unclassified',
  category: 'unclassified',
  messageKey: 'error.unclassified',
  retry: 'unknown'
}
```

No additional properties are permitted. The generic diagnostic projection contains the same fields plus the validated source `outcome`, defaulting to `unknown`.

## 5. Functional tests for the seven public operations

### 5.1 `resolveDefinition`

**Purpose:** Prove that source-owned error definitions are validated and resolved correctly.

| Test ID | Test input | Exact expected assertion |
|---|---|---|
| RES-001 | Valid catalogue and matching input code | `recognised`, correct source, revision and complete validated definition. |
| RES-002 | Valid catalogue and unmatched code | Exactly `{ resolution: 'unknown' }`. |
| RES-003 | Omitted or undefined input code | Exactly `{ resolution: 'unknown' }`. |
| RES-004 | Null input code | Exactly `{ resolution: 'invalid' }`. |
| RES-005 | Invalid token syntax | Exactly `{ resolution: 'invalid' }`. |
| RES-006 | Valid but unsupported schema version | Exactly `{ resolution: 'incompatible' }`. |
| RES-007 | Malformed schema version | Exactly `{ resolution: 'invalid' }`. |
| RES-008 | Empty valid catalogue | `unknown`. |
| RES-009 | Duplicate input codes | `invalid`, even when definitions are identical. |
| RES-010 | Two input codes sharing an identical stable definition | Both resolve successfully to the same stable code. |
| RES-011 | Aliases with conflicting semantics | Entire catalogue is `invalid`. |
| RES-012 | Missing or invalid required definition field | Entire catalogue is `invalid`. |
| RES-013 | Invalid supplied optional definition field | Entire catalogue is `invalid`. |
| RES-014 | Invalid definition appearing after a valid match | Entire catalogue is `invalid`; no partial result. |
| RES-015 | 256 valid definitions, match last | `recognised` with the correct last definition. |
| RES-016 | 257 definitions | `invalid`; individual entries must not be read. |
| RES-017 | Sparse array or inherited array entry | `invalid`. |
| RES-018 | Accessor on a definition field | `invalid`; accessor invocation count equals zero. |
| RES-019 | Case mismatch between otherwise valid codes | `unknown`. |
| RES-020 | Additional unrecognised definition properties | Valid definition resolves; additional properties absent from returned definition. |
| RES-021 | Same input code in two different source catalogues | Each resolves independently to its own source's definition. |

#### Validation precedence

- Unsupported valid schema version combined with invalid definitions returns `incompatible`.
- Supported schema version combined with invalid definitions returns `invalid`, regardless of the selected code.
- A malformed schema version returns `invalid` before catalogue entries are examined.

Repeat alias conflict tests independently for differences in `category`, `messageKey`, `retry`, `severity`, `field` and `correctionMessageKey`, including differences in optional field presence (omitted and own `undefined` are equivalent in a definition under the contract).

### 5.2 `classifyError`

**Purpose:** Prove that classification preserves the source definition and independently qualifies outcome and retry advice.

| Test ID | Required assertions |
|---|---|
| CLS-001 | A recognised mapping contains exactly the resolved definition, source, revision, qualified retry and validated outcome. |
| CLS-002 | The original `definition.retry` remains unchanged, even when the top-level retry advice is reduced. |
| CLS-003 | An unknown error has resolution `unknown` and retry `unknown`, with no definition, source or revision. |
| CLS-004 | An invalid catalogue produces resolution `invalid` and retry `unknown`. |
| CLS-005 | An incompatible catalogue produces resolution `incompatible` and retry `unknown`. |
| CLS-006 | Every valid source outcome survives every resolution state. |
| CLS-007 | Missing, invalid or inherited outcome becomes `unknown`. |
| CLS-008 | Classification never infers outcome from error category, error code or severity. |
| CLS-009 | Timeout classification does not establish that an operation failed to commit. |

Exercise all nine categories (`invalid`, `unauthenticated`, `forbidden`, `not_found`, `conflict`, `throttled`, `unavailable`, `internal`, `unclassified`) and all eight outcome values declared in the contract.

### 5.3 `qualifyRetryAdvice`

**Purpose:** Prove that repeat safety is not established merely by an error definition.

Mandatory retry truth table for a valid definition with `retry: 'yes'`:

| Source outcome | Repeat safety true | Repeat safety false or absent |
|---|---|---|
| `rejected` | `yes` | `conditional` |
| `failed` | `yes` | `conditional` |
| `not_committed` | `yes` | `conditional` |
| `committed` | `conditional` | `conditional` |
| `cancelled` | `conditional` | `conditional` |
| `timed_out` | `conditional` | `conditional` |
| `uncertain` | `conditional` | `conditional` |
| `unknown` | `conditional` | `conditional` |

| Test ID | Required assertions |
|---|---|
| RET-001 | `no` always remains `no` for valid definitions. |
| RET-002 | `conditional` always remains `conditional`. |
| RET-003 | `unknown` always remains `unknown`. |
| RET-004 | An invalid definition always produces `unknown`. |
| RET-005 | Only an own data property containing boolean `true` establishes `retrySafe`. |
| RET-006 | Values such as `"true"`, `1`, accessors and inherited properties do not establish repeat safety. |
| RET-007 | Invalid or absent outcome is treated as `unknown`. |
| RET-008 | No domain operation is performed, scheduled or retried. |
| RET-009 | No retry counters, timers, deadlines or back-off state are created. |

The core matrix covers all four hints, eight outcomes and three repeat-safety states: **96 combinations**, plus malformed-input cases.

### 5.4 `normaliseError`

**Purpose:** Prove that the complete normalisation operation produces independently controlled public and diagnostic projections.

#### Resolution and fallback assertions

| Test ID | Scenario | Required assertions |
|---|---|---|
| NRM-001 | Recognised error, no disclosure | Resolution `recognised`; public exactly generic; diagnostic exactly generic plus outcome. |
| NRM-002 | Unknown error, all choices true | Resolution `unknown`; both projections generic (diagnostic includes outcome). |
| NRM-003 | Invalid catalogue, all choices true | Resolution `invalid`; both views generic (diagnostic includes outcome). |
| NRM-004 | Incompatible catalogue, all choices true | Resolution `incompatible`; both views generic (diagnostic includes outcome). |
| NRM-005 | Public disclosure only | Public contains approved mapped fields; diagnostic generic plus outcome. |
| NRM-006 | Diagnostic disclosure only | Diagnostic contains approved mapped fields; public generic. |
| NRM-007 | Both audiences approved | Each projection contains exactly its independently approved fields. |
| NRM-008 | Valid outcome on an unrecognised error | Diagnostic preserves source outcome; public does not expose it. |
| NRM-009 | Unrecognised disclosure properties | No effect; not copied. |
| NRM-010 | Projection failure | Resolution `invalid`, both views generic, validated outcome preserved. |

Verify projection failure without adding a production test hook or violating the trusted-data boundary to manufacture an error. If the branch cannot be induced using valid supported data, document structural evidence and the reason it cannot be externally exercised, rather than claiming execution.

#### Exact field-level disclosure assertions

Test every optional field independently, with and without approval. The conditions below refer to mapped values; all mapped fields require a recognised resolution. The generic mandatory tuple is always present when mapped disclosure is denied. Mapped optional fields additionally require valid supplied values, where applicable.

| Output field | Public condition | Diagnostic condition |
|---|---|---|
| `schemaVersion` | Always `1` | Always `1` |
| `code` | `publicCode` | `diagnostic` |
| `category` | `publicCode` | `diagnostic` |
| `messageKey` | `publicCode` | `diagnostic` |
| `retry` | `publicCode` | `diagnostic` |
| `field` | `publicCode` and `publicField` | `diagnostic` and `diagnosticField` |
| `correctionMessageKey` | `publicCode` and `publicCorrection` | `diagnostic` and `diagnosticCorrection` |
| `parameters` | `publicCode` and `publicParameters` | `diagnostic` and `diagnosticParameters` |
| `source` | `publicCode` and `publicSource` | Recognised and `diagnostic` |
| `revision` | Never | Recognised and `diagnostic` |
| `severity` | Never | Recognised and `diagnostic`, when defined |
| `outcome` | Recognised, `publicCode` and `publicOutcome` | Always |
| `correlation` | Never | Recognised and appropriately approved |
| `cause` | Never | Recognised and appropriately approved |

Fields not permitted must be absent, rather than present with `null` or `undefined`. Boolean own data property `true` alone grants approval. Public and diagnostic choices are independent.

#### Private correlation projection tests

Test `preserveCorrelation` through public `normaliseError`, never by exporting it for testing.

| Test ID | Scenario | Required assertions |
|---|---|---|
| COR-001 | Both references without approval | Neither reference returned. |
| COR-002 | Individual approvals without diagnostic approval | Neither reference returned. |
| COR-003 | Diagnostic and correlation approval | Only valid supplied correlation token returned. |
| COR-004 | Diagnostic and cause approval | Only valid supplied cause token returned. |
| COR-005 | Diagnostic and both individual approvals | Both valid supplied tokens returned unchanged. |
| COR-006 | One valid and one invalid token | Only valid, approved token returned. |
| COR-007 | No reference supplied, all approvals true | No reference generated. |
| COR-008 | Unknown resolution, all approvals true | No references returned. |
| COR-009 | Invalid resolution, all approvals true | No references returned. |
| COR-010 | Incompatible resolution, all approvals true | No references returned. |
| COR-011 | Subsequent call without references | No earlier call's references appear. |
| COR-012 | Multiple independent sources | No cross-call or cross-source identifier leakage. |
| COR-013 | Public approval with any reference approval | References absent from public projection. |

#### Legacy approval precedence

Apply the truth table separately to `diagnosticCorrelation` and `diagnosticCause`, assuming recognised mapping, diagnostic approval and a valid corresponding reference.

| Legacy `correlation` | Individual choice | Reference present? |
|---|---|---|
| `true` | Absent | Yes |
| `true` | `true` | Yes |
| `true` | `false` | No |
| `true` | Own `undefined` | No |
| `true` | Accessor | No |
| `true` | Invalid value | No |
| `false` or absent | `true` | Yes |
| `false` or absent | Absent | No |
| `false` or absent | `false` | No |

Inherited individual choices are treated as absent. Accessors must not be invoked. Other invalid legacy values provide no approval.

Replace V15 with a recognised `normaliseError` call using valid reference(s) and legacy `correlation: true` but without `diagnostic: true`; assert generic diagnostic plus outcome, no references. Preserve V13/V14 reference approval behaviour.

### 5.5 `sanitiseError`

**Purpose:** Prove that sanitisation cannot bypass or diverge from normalisation.

| Test ID | Required assertions |
|---|---|
| SAN-001 | Equivalent inputs to `sanitiseError` and `normaliseError` produce deeply equal results. |
| SAN-002 | All recognised, unknown, invalid and incompatible resolution states behave identically. |
| SAN-003 | All disclosure combinations behave identically. |
| SAN-004 | Private correlation projection follows identical rules. |
| SAN-005 | Legacy positional calls remain supported. |
| SAN-006 | Request-record calls remain supported. |
| SAN-007 | Returned objects and arrays are independent, even when values are equal. |

Parameterise the full normalisation test suite so relevant assertions execute against both public operations.

### 5.6 `prepareMessageReference`

**Purpose:** Prove that safe, localisable message references can be constructed without formatting or executing their contents.

| Test ID | Test input | Required assertion |
|---|---|---|
| MSG-001 | Valid message key | Exactly the supplied key in `{ key }`. |
| MSG-002 | Invalid message key | Exactly `{ key: 'error.unclassified' }`. |
| MSG-003 | Invalid key with valid optional fields | Generic key only. |
| MSG-004 | Valid field | Field included unchanged. |
| MSG-005 | Invalid field | Field omitted; other valid fields retained. |
| MSG-006 | Valid correction message key | Correction key included unchanged. |
| MSG-007 | Invalid correction key | Correction omitted independently. |
| MSG-008 | Valid parameter list | All parameters copied in original order. |
| MSG-009 | Empty list | Parameters omitted. |
| MSG-010 | 16 valid parameters | All 16 included. |
| MSG-011 | 17 parameters | Entire list omitted; entries not read. |
| MSG-012 | Duplicate parameter names | Entire list omitted. |
| MSG-013 | One invalid parameter amongst valid entries | Entire list omitted; no partial inclusion. |
| MSG-014 | Token string, safe integer or boolean values | Values preserved with original types. |
| MSG-015 | Float, unsafe integer, null, object or invalid token value | Entire list omitted. |
| MSG-016 | Sparse or accessor-containing list | List omitted; no accessor invoked. |
| MSG-017 | Unknown properties on entries | Not copied. |
| MSG-018 | Parameter names resembling property paths or prototype keys | Valid tokens such as `constructor` and `a.b` remain literal data; reject `__proto__` because it begins with an underscore. No prototype mutation or property-path evaluation. |
| MSG-019 | Any valid message reference | No translation, message interpolation or correction generation. |

### 5.7 `formatStandardError`

**Purpose:** Prove that approved public information can be formatted into a contractual RFC 9457 Problem Details body safely.

| Test ID | Scenario | Required assertions |
|---|---|---|
| FMT-001 | Valid public projection and response facts | State `formatted`; body contains exactly permitted properties. |
| FMT-002 | Type omitted | `type` defaults to `about:blank`. |
| FMT-003 | Detail and instance omitted | Neither appears in the response body. |
| FMT-004 | Status 400 | Accepted unchanged. |
| FMT-005 | Status 599 | Accepted unchanged. |
| FMT-006 | Status 399 or 600 | Fallback, reason `invalid-response-facts`. |
| FMT-007 | Fractional, string, infinite or NaN status | Fallback, reason `invalid-response-facts`. |
| FMT-008 | Own `revision`, `severity`, `correlation` or `cause` property on view | Fallback, `invalid-public-view`, even with `undefined` value. |
| FMT-009 | Invalid required projection field | Fallback, `invalid-public-view`. |
| FMT-010 | Invalid supplied optional projection field | Fallback, `invalid-public-view`. |
| FMT-011 | Additional unknown view or response properties | Not copied. |
| FMT-012 | Invalid public view and invalid response facts | `invalid-public-view` takes precedence. |
| FMT-013 | Projection failure after valid inputs | Fallback, `projection-failed` (structural evidence if unreachable through supported data). |
| FMT-014 | Valid status differs from assumed category-specific status | Supplied status retained; no status inference. |
| FMT-015 | Formatting succeeds or fails | Source outcome remains unchanged. |
| FMT-016 | Valid formatting call | No HTTP response, file, network request or application event produced. |

#### Exact fallback assertion

Every fallback contains precisely this body:

```typescript
{
  type: 'about:blank',
  status: 500,
  title: 'Internal Server Error'
}
```

Containing result must have contractual `state` and `reason`. Reason must not be incorporated into the body. A structurally valid view does not establish audience authorisation; a generic diagnostic view could pass the structural check. The source must supply only its approved public view.

#### Response boundary assertions

| Field | Accepted boundary | Rejected boundary |
|---|---|---|
| Status | 400, 599 | 399, 600 |
| Title length | 1, 256 code units | 0, 257 |
| Detail length | 0, 2,048 code units | 2,049 |
| URI reference length | 1, 2,048 characters | 0, 2,049 |

Verify Unicode surrogate-pair handling, rejection of unpaired surrogates and controls, including tabs and line breaks.

#### URI validation assertions

| Example | Expected result |
|---|---|
| `https://example.com/problems/invalid` | Accepted |
| `HTTP://example.com/problem` | Accepted |
| `urn:example:invalid-request` | Accepted |
| `/problems/invalid` | Accepted |
| `about:blank` as type | Accepted |
| `about:blank` as instance | Rejected |
| `javascript:alert(1)` | Rejected |
| `data:text/plain,error` | Rejected |
| `//example.com/problem` | Rejected |
| `https://user:password@example.com` | Rejected |
| `https:///` | Rejected |
| `/problem%ZZ` | Rejected |
| Encoded controls such as `%00`, `%7F` or `%C2%9F` | Rejected |

Cover the entire accepted contract URI rule set, not just representative examples. A correctly formatted body copies the approved projection fields (`schemaVersion`, `code`, `category`, `messageKey`, `retry`, permitted optional `field`, `correctionMessageKey`, `parameters`, `source`, `outcome`) plus the permitted HTTP facts; no other members.

## 6. Security and robustness tests

Apply these assertions across the operations wherever relevant.

| Test ID | Test | Required assertions |
|---|---|---|
| SEC-001 | Raw exception containing confidential information | Raw message, stack and other contents never copied. |
| SEC-002 | Legacy raw exception with throwing getters | Getter invocation count equals zero. |
| SEC-003 | Legacy raw exception as hostile proxy | Proxy trap invocation count equals zero. |
| SEC-004 | Cyclic raw exception | Completes with normal contractual result; no traversal. |
| SEC-005 | Accessor on disclosure choice | No getter invoked; disclosure denied. |
| SEC-006 | Accessor on context field | No getter invoked; invalid optional information omitted or defaulted. |
| SEC-007 | Inherited disclosure approval | Does not authorise disclosure, subject to the documented individual-reference legacy precedence. |
| SEC-008 | Unknown property containing sentinel secret | Sentinel absent from result. |
| SEC-009 | Inputs with coercion methods | No `toString`, `valueOf` or similar caller code invoked. |
| SEC-010 | Token length 96 | Accepted when syntax valid. |
| SEC-011 | Token length 97 | Rejected. |
| SEC-012 | Empty token | Rejected. |
| SEC-013 | Token with whitespace, `/`, Unicode characters or invalid initial character | Rejected. |
| SEC-014 | Oversized arrays | Rejected before entries inspected. |
| SEC-015 | Missing optional values | Omitted from output, not represented as null. |
| SEC-016 | Arbitrary additional fields on recognised records | Ignored, not enumerated or copied. |
| SEC-017 | Supply-chain inventory and provenance | Dev-only dependencies and transitives inventoried with exact lockfile, origin, licences and security disposition. Zero runtime or peer dependencies; approved Action SHA pins and trusted sources. No unsupported component or unresolved blocking finding in accepted profile. |
| SEC-018 | Package distribution safety | Inspect packaged file inventory, root exports and declarations against accepted profile; production contains no test double, test alias, development hook, secret, unintended private export or extraneous exposed functionality. |
| SEC-019 | Secure delivery and remediation | Exact candidate frozen install, tracked ESM/declaration regeneration matches, required SAST/dependency/secret checks and protected quality gate evidenced; failed/cancelled applicable prerequisite cannot yield green gate. Record accepted security remediation policy and any owner-approved exception, no invented deadlines. |
| SEC-020 | Security applicability and residual risks | SC-01–09 all mapped to exact accepted control/revision, owner, requirement, tests or assessment and open residual risks; trusted-data and source responsibility boundary retained. No statement of ASVS certification or accepted control without evidence. |

**Important distinction:** These tests establish structural validation and disclosure enforcement. They cannot establish that a syntactically valid string is not confidential. The consuming capability must ensure approved tokens, parameters and response facts contain no sensitive information.

Except for the opaque legacy raw argument, arbitrary hostile proxies are outside the supported trust boundary. Do not treat safe handling of every possible executable JavaScript object as a contractual guarantee.

## 7. Statelessness, determinism and purity

These tests are particularly important to prove that the artefact does not own or retain data.

| Test ID | Test | Required assertions |
|---|---|---|
| STA-001 | Repeated identical calls | Deeply equal results. |
| STA-002 | Frozen inputs | Calls succeed without attempting mutation. |
| STA-003 | Inspect inputs before and after call | All original values and property descriptors unchanged. |
| STA-004 | Returned nested objects | Do not share object or array references with input data. |
| STA-005 | Mutate a returned object in isolated runtime test | No effect on earlier or subsequent results. |
| STA-006 | Sequential calls with different catalogues | No effect from previously processed catalogues. |
| STA-007 | Same catalogue identity with changed definitions in controlled fixture | Supplied catalogue evaluated anew; no stale cache result. This is a library-isolation test, not permission for the source to change meanings without revision. |
| STA-008 | Interleaved calls from independent consumers | Each produces expected result without interference. |
| STA-009 | Instrument filesystem and network boundaries | Zero calls. |
| STA-010 | Instrument logging, event and telemetry boundaries | Zero calls. |
| STA-011 | Instrument clock and randomness sources | Zero calls. |
| STA-012 | Repeated calls with distinct correlation identifiers | No identifiers retained or subsequently retrieved. |
| STA-013 | At least 10,000 calls | Evidence of no retained per-call information or catalogue indexes. |
| STA-014 | Logging, Audit and Observability unavailable | Library operation independent of provider availability. |

**Figure 1. Independent transformations; no retained call information.**

```mermaid
flowchart TD
    A[Input A] --> B[Error Normalisation]
    B --> C[Result A]
    D[Input B] --> E[Error Normalisation]
    E --> F[Result B]
    C --> G[Owned by caller A]
    F --> H[Owned by caller B]
    B -.-> I[No retained call information]
    E -.-> I
```

Each call is an independent transformation. Neither previous inputs nor previous results influence subsequent calls. The caller owns the returned value. The editable Mermaid source is Figure 1 (Mermaid source above).

Garbage collection is runtime-controlled. Do not assert that process memory returns to an identical byte count immediately after each call. Acceptance evidence establishes absence of retained call state through implementation inspection and controlled allocation measurements.

## 8. Compatibility and portability tests

| Test ID | Required assertions |
|---|---|
| CMP-001 | Equivalent request-record and positional calls return deeply equal values. |
| CMP-002 | Zero arguments produce generic `invalid`, with outcome `unknown`. |
| CMP-003 | Two arguments produce the same invalid result. |
| CMP-004 | Three to five arguments select the positional form. |
| CMP-005 | Arguments after the fifth ignored. |
| CMP-006 | A one-argument call is treated as request record regardless of content. |
| CMP-007 | `prepareMessageReference` retains three-argument compatibility. |
| CMP-008 | Existing valid schema-version-1 catalogue fixtures remain conformant. |
| CMP-009 | Existing compatible consumers require no application changes, apart from explicitly accepted contract migration. |
| CMP-010 | Independent Node.js 26+ application can install and use packaged artefact through root entry point. |
| CMP-011 | Independent ES2022-capable browser application can use same public interface. |
| CMP-012 | Node and browser results deeply equal for shared conformance fixtures. |
| CMP-013 | Package installation requires no consumer-side compilation or initialisation. |

Existing consumer fixtures should use actual accepted integration contracts wherever available.

## 9. Performance and resource consumption tests

The design and existing target contract establish measurable performance acceptance thresholds.

| Test ID | Measurement | Pass criterion |
|---|---|---|
| PERF-001 | Catalogue processing | 256 valid definitions, selected definition last, completes correctly. |
| PERF-002 | Parameter processing | 16 valid parameters correctly projected into both approved views. |
| PERF-003 | Normalisation throughput | At least 10,000 warmed calls per reference environment. |
| PERF-004 | 95th percentile execution time | ≤ 10 ms |
| PERF-005 | 99th percentile execution time | ≤ 25 ms |
| PERF-006 | Maximum normalised result | ≤ 16,384 UTF-8 JSON bytes |
| PERF-007 | Maximum Problem Details body | ≤ 65,536 UTF-8 JSON bytes |
| PERF-008 | Oversized input handling | No processing of entries beyond validated maximum. |
| PERF-009 | Computational complexity | At most linear work and temporary allocation with bounded input size. |
| PERF-010 | Retained call state | No accumulating catalogue indexes, diagnostic references or per-call result storage. |

Run the benchmark independently in the reference Node.js environment (as recorded in `toolchain.json`) and Chromium browser, recording exact runtime versions, sample count, execution environment, percentile timings and peak temporary allocation. Include the maximum valid case with a last-match catalogue, 16 parameters and both views enabled. Verify rejection paths separately. These are CI/owner acceptance targets, not guarantees for a suspended or starved process.

## 10. Consuming capability integration tests

These tests do not belong solely in the Error Normalisation repository. They establish that a capability uses the library correctly.

| Test ID | Scenario | Required assertions |
|---|---|---|
| INT-001 | Capability encounters known error | Source adapter selects documented input code and supplies approved catalogue. |
| INT-002 | Unexpected provider error | Safe unmatched or omitted code; no invented stable error code. |
| INT-003 | Source catalogue revision | Correct revision supplied and stable code meanings preserved. |
| INT-004 | Unauthenticated or unauthorised request | No unauthorised source information disclosed. |
| INT-005 | Forbidden versus missing resource | Indistinguishable permitted responses, status and headers when existence concealment required. |
| INT-006 | Cross-tenant request | No reuse of another tenant's disclosure authority or diagnostic information. |
| INT-007 | Retry advice returned | Source policy still governs whether operation may be retried. |
| INT-008 | Uncertain operation outcome | No automatic retry, inferred rollback or invented outcome. |
| INT-009 | HTTP response | Only approved public projection or formatted body transmitted. |
| INT-010 | HTTP formatter fallback | Actual HTTP status equals 500; internal fallback reason not transmitted. |
| INT-011 | User-facing validation error | Correct localised message and approved field correction presented accessibly. |
| INT-012 | Missing translation | Generic localised error; no raw key or exception exposed. |
| INT-013 | Public response consumption | Does not independently produce duplicate diagnostics or audit evidence. |

## 11. Logging, Audit and Observability integration tests

The Error Normalisation library itself must never persist an encountered error. The integrated platform must prove that consuming capabilities fulfil their retention and accountability obligations.

**Figure 2. Independent source-owned diagnostic, accountable and technical submission paths, receipts and reconciliation.**

```mermaid
flowchart TD
    A[Actual capability operation] --> B[Error Normalisation]
    B --> C[Public projection]
    B --> D[Diagnostic projection]
    C --> E[Public response]
    D --> F[Source-owned diagnostic mapping]
    A --> G[Source-owned accountable facts]
    A --> H[Actual technical observations]
    F --> I[Logging]
    G --> J[Audit]
    H --> K[Observability]
    I --> L[Logging receipt]
    J --> M[Audit custody receipt]
    K --> N[Telemetry receipt]
    L --> O[Source reconciliation]
    M --> O
    N --> O
```

The editable Mermaid source is Figure 2 (Mermaid source above). Audit capture may precede failure normalisation where policy mandates prior intent. The diagram illustrates the post-operation submission paths, not a prohibition on prior capture. The source separately establishes accountability facts and observed telemetry; no audit or telemetry assertion is automatically inferred from the normalised error.

### 11.1 Logging

| Test ID | Required assertion |
|---|---|
| LOG-001 | Source constructs diagnostic submission from approved information and declared Logging definitions. |
| LOG-002 | Raw unapproved exception information does not reach Logging. |
| LOG-003 | Submitted event identity, scope, classification, purpose and retention requirements correct. |
| LOG-004 | Accepted durable committed receipt contains required record identity and evidence. |
| LOG-005 | Pending, filtered, throttled or unavailable submission not represented as durably persisted. |
| LOG-006 | Loss of acknowledgement results in receipt reconciliation using original event identity. |
| LOG-007 | Retrying authorised submission does not create duplicate durable records or repeat domain operation. |
| LOG-008 | Authorised record retrieval returns correct admitted diagnostic record. |
| LOG-009 | Unauthorised retrieval denied. |
| LOG-010 | Logging failure does not mutate established source operation outcome. |
| LOG-011 | Source tests ordinary hand-off separately from mandatory durable mode; only accepted committed receipt with required record/evidence identity satisfies that mode. Uncertain acknowledgement reconciled before authorised replay; conflicting immutable content refused and no silent downgrading. |

### 11.2 Audit

| Test ID | Required assertion |
|---|---|
| AUD-001 | Ordinary non-auditable technical error does not automatically generate an audit assertion. |
| AUD-002 | Auditable operation generates independently required accountable evidence. |
| AUD-003 | Audit records source-attested operation outcome rather than inferring it from error classification. |
| AUD-004 | Verified source, actor, scope and assurance established through accepted Audit contract. |
| AUD-005 | Correct Audit event definition, capture tier and policy applied. |
| AUD-006 | Mandatory accepted custody confirmed by required evidence identity and receipt. |
| AUD-007 | Queue acknowledgement or pending receipt does not establish confirmed custody. |
| AUD-008 | Required prior-intent evidence obtained before protected effect where policy mandates it. |
| AUD-009 | Intent and actual outcome have distinct event identities. |
| AUD-010 | Required custody cannot be bypassed through direct invocation of source operation. |
| AUD-011 | Unavailable Audit provider does not cause already committed effect to be falsely represented as rolled back. |
| AUD-012 | Mandatory accountability obligations survive outage and are reconciled through source's approved mechanism. |
| AUD-013 | Duplicate submission attempts preserve event identity and immutable assertion content. |
| AUD-014 | Successful Logging or Observability submission cannot satisfy Audit obligation. |
| AUD-015 | Authorised evidence retrieval verifies correct admitted evidence. |
| AUD-016 | Standard capture: durable source-owned event/outcome committed under its accepted rules; custody may reconcile later, and pending custody is not reported as confirmed. |
| AUD-017 | Controlled capture: continue only as policy permits; pending capture is visible and reconciliation is bounded by the accepted policy, not a guessed timeout. |
| AUD-018 | Critical capture: absent required prior-intent custody prevents protected effect or puts it in the approved pending state; if effect already established, do not assert false rollback or finality before required separate actual-outcome custody. |

### 11.3 Observability

| Test ID | Required assertion |
|---|---|
| OBS-001 | Only declared telemetry instruments and approved dimensions used. |
| OBS-002 | Counts, spans and durations correspond to actual observations. |
| OBS-003 | Bounded error code and category dimensions used only where declared. |
| OBS-004 | Raw messages, personal data and arbitrary correlation identifiers not used as metric labels. |
| OBS-005 | Accepted, sampled, rejected, limited and unknown item states remain distinguishable. |
| OBS-006 | Diagnostic-mode buffering not represented as durable operational retention. |
| OBS-007 | Confirmed operational retention established only through provider's required receipt. |
| OBS-008 | Dropped or sampled observations not interpreted as absence of failures. |
| OBS-009 | Telemetry loss does not change source operation outcome. |
| OBS-010 | Unknown duration or outcome does not become invented measurement. |
| OBS-011 | Authorised retrieval from operational retention returns correct admitted observation. |
| OBS-012 | Stable observation/request identities survive permitted receipt reconciliation; each item and committed/pending/unconfirmed intake state assessed independently. Sampling/drop/overflow/outage coverage is explicit, buffered diagnostic mode may lose observations, no duplicate domain work or false durable claim. |

### 11.4 Combined provider failure tests

A separate integration suite exercises simultaneous provider failures.

| Test ID | Scenario | Required assertion |
|---|---|---|
| SINK-001 | Logging unavailable | Source outcome preserved; diagnostic loss or uncertainty handled according to policy. |
| SINK-002 | Audit unavailable | Mandatory capture obligations remain enforceable; no false claim of custody or finality. |
| SINK-003 | Observability unavailable | Monitoring degradation handled without changing domain outcome. |
| SINK-004 | Logging and Audit unavailable | Independent obligations and delivery states preserved. |
| SINK-005 | All providers unavailable | No recursive error-reporting loop, fabricated successful submissions, unapproved emergency persistence or replay of domain work. |

Provider test doubles establish source-side behaviour during development. They do **not** establish actual retention. That requires accepted integration with the real provider. Keep independent provider receipt semantics separate; for detailed policy and capture tiers use the accepted provider contracts and revised design and build specification.

## 12. Worked example of an executable assertion

Every test should follow a consistent arrangement of inputs, expected output and negative assertions. The following illustrative Vitest-style test exercises private correlation behaviour through the public operation.

```typescript
it('COR-005: projects approved references into diagnostics only', () => {
  const result = normaliseError({
    catalogue,
    inputCode: 'TIMEOUT',
    context: {
      outcome: 'uncertain',
      correlation: 'trace-123',
      cause: 'cause-456'
    },
    disclosure: {
      publicCode: true,
      diagnostic: true,
      diagnosticCorrelation: true,
      diagnosticCause: true
    }
  })

  expect(result).toStrictEqual({
    resolution: 'recognised',
    public: {
      schemaVersion: 1,
      code: 'order.timeout',
      category: 'unavailable',
      messageKey: 'order.timeout',
      retry: 'conditional'
    },
    diagnostic: {
      schemaVersion: 1,
      code: 'order.timeout',
      category: 'unavailable',
      messageKey: 'order.timeout',
      retry: 'conditional',
      source: 'orders',
      revision: '1',
      outcome: 'uncertain',
      severity: 'error',
      correlation: 'trace-123',
      cause: 'cause-456'
    }
  })

  expect(result.public).not.toHaveProperty('correlation')
  expect(result.public).not.toHaveProperty('cause')
  expect(result.public).not.toHaveProperty('revision')
  expect(result.public).not.toHaveProperty('severity')
})
```

This establishes both approved disclosure and absence of unauthorised information, without directly invoking or exposing the private function. This is an illustrative assertion, not an executed test or a choice of mandatory test framework.

## 13. Recommended test suite organisation

Proposed organisation, subject to existing accepted repository conventions:

```text
tests/
├── architecture/
│   ├── boundary.test.ts
│   ├── dependency.test.ts
│   └── public-interface.test.ts
├── contract/
│   ├── contract-vectors.test.ts
│   ├── exports.test.ts
│   ├── types.test-d.ts
│   └── limits.test.ts
├── operations/
│   ├── resolve-definition.test.ts
│   ├── classify-error.test.ts
│   ├── qualify-retry-advice.test.ts
│   ├── normalise-error.test.ts
│   ├── sanitise-error.test.ts
│   ├── prepare-message-reference.test.ts
│   └── format-standard-error.test.ts
├── security/
│   ├── disclosure.test.ts
│   ├── correlation.test.ts
│   ├── hostile-raw-input.test.ts
│   ├── accessor.test.ts
│   └── input-boundaries.test.ts
├── behaviour/
│   ├── purity.test.ts
│   ├── determinism.test.ts
│   └── statelessness.test.ts
├── compatibility/
│   ├── positional-overloads.test.ts
│   └── existing-consumers.test.ts
├── acceptance/
│   ├── node.test.ts
│   └── browser.test.ts
├── performance/
│   ├── normalisation.bench.ts
│   └── retained-state.test.ts
└── fixtures/
    ├── catalogues.ts
    ├── context.ts
    ├── disclosure.ts
    └── expected-results.ts
```

Actual source-operation, Logging, Audit and Observability integration suites belong in respective consuming capability repositories and the platform test harness where applicable.

## 14. Required acceptance gates

| Gate | Required evidence | Acceptance condition |
|---|---|---|
| G1 — Design | Reconciled architecture, descriptor, index and target contract | Seven-operation design accepted by owner. |
| G2 — Implementation | Complete public contract, implementation, declarations and prepared tests | All specified functionality implemented; no unauthorised scope changes. |
| G3 — Independent verification | Successful contract, architecture, security, functional, compatibility, browser, Node and performance checks | All applicable library assertions satisfied by exact candidate revision. |
| G4 — Integrated verification | Real capability operations and applicable provider integration evidence | All applicable integration and retention obligations demonstrated. |

### Mandatory CI acceptance criteria

- All applicable mandatory assertions pass.
- All seven public operations verified.
- All contractual conformance vectors preserved or appropriately revised.
- No prohibited dependencies, side effects or public interfaces.
- All disclosure and correlation precedence cases pass.
- All boundary-value and invalid-input cases pass.
- Existing supported compatibility requirements pass.
- Performance and size thresholds met.
- Every applicable mandatory requirement traceable to verification evidence.
- Missing, skipped or unavailable mandatory integration evidence prevents acceptance of affected integration scope.

Code coverage alone must not prove correctness: a suite can achieve high statement coverage without asserting actual contractual behaviour. Tests are prepared for CI or owner-local execution only. Do not run tests, builds, linting or type-checking in the coding agent's session, and do not monitor CI. Report pull requests and validation requirements separately.

## 15. Single requirements-to-evidence mapping

Recommended artefact document: `docs/test-specification.md`. Each specified test should contain:

| Field | Purpose |
|---|---|
| Test ID | Stable, unique identifier. |
| Requirement reference | Traceability to architecture and design specification. |
| Contract reference | Exact contractual rule verified. |
| Preconditions | Required environment and initial conditions. |
| Input | Exact fixture or parameterised input matrix. |
| Expected result | Exact output, state and permitted fields. |
| Negative assertions | Information and effects that must not occur. |
| Execution environment | Node, browser, static verification or integration. |
| Acceptance gate | G1, G2, G3 or G4. |
| Evidence | Recorded result against a specific candidate revision. |

**Complete contractual requirement coverage, not a predetermined number of test cases, is the central acceptance criterion.**

### 15.1 Applicability and governance assertions

| Test ID | Required assertion |
|---|---|
| GOV-001 | Candidate canonical record, descriptor, generated index, contract and accepted versions are identified, with all CDC-01–38 individually assessed in the architecture PR, including explicit reasons for inapplicability and evidence for CDC-37. Owner acceptance is recorded before G2; no unresolved material conflict silently bypassed. |
| GOV-002 | Each named assertion, parameterised group and structural assessment has an authoritative source and traceable requirement, public or internal operation boundary, relevant owner, G1–G4 gate, method and expected result. No orphan mandatory requirement, unexplained test or duplicated provider logic. |
| GOV-003 | Verification manifest under §16 records actual accepted toolchain, candidate and package resolution, exact commands and script definitions, fixtures, source baseline, environments, security applicability and evidence status before execution. No guessed version, fabricated lockfile or test result. |
| GOV-004 | Each applicable gate has actual candidate evidence and separately identified blockers, failures, not-run and non-applicable items. Provider doubles never certify G4, and skipped applicable prerequisite cannot satisfy quality. |

### 15.2 Bidirectional mapping (authoritative working register)

The rows below link every named assertion group to the build specification's stable EN/EN-C/EN-A requirements and T01–T18 acceptance objectives, the relevant contract section or governing source, the owning interface/responsibility, verification environment and gate. Expand ranges inclusively (e.g. RES-001–021 means every numbered assertion within that group). IDs may appear in more than one row where a test proves more than one requirement. The assertions and preconditions in §§2–14 and 15.1 are part of this mapping; do not duplicate them into an independent register. Record actual implementation location, case ID/parameter, CI evidence and outcome beside these rows in the owning specification. All evidence states are **not run / pending**. Contract references follow the retrieved target contract's section numbering and are to be rechecked against the accepted seven-operation revision. No new contract behaviour is imposed by test IDs.

| T / gate | Governing requirement / authority | Interface or owner | Test IDs (inclusive) | Method / environment |
|---|---|---|---|---|
| T01 G2/G3 | EN-01,02; CONTRACT §§2,4.2–4.3,8.6 | resolveDefinition; catalogue | RES-001–021; SEC-010–014; CON-012–013 | Unit, boundaries, structural; Node/browser |
| T02 G3 | EN-02,04; CONTRACT §§3,4.1,4.6 | all operations; raw/own-data boundary | SEC-001–009,015–016; STA-002–005,009–011 | Runtime sentinels and static inspection; Node/browser |
| T03 G3 | EN-03; CONTRACT §§4.2,4.4–4.5 | classifyError, qualifyRetryAdvice | CLS-001–009; RET-001–009 (96-case matrix plus invalid facts) | Parameterised contract tests; Node/browser |
| T04 G3 | EN-04,05; CONTRACT §§4.6–4.8 revised | normaliseError, sanitiseError | NRM-001–010; COR-001–013; field and reference matrices; SEC-005–008,015–016 | Exact results and prohibited properties; Node/browser |
| T05 G3 | EN-04; CONTRACT §§4.6,8.3 | normaliseError, sanitiseError | SAN-001–007; CMP-001–007; CON-003–004,011 | Type and runtime overload tests; Node/browser |
| T06 G3 | EN-05; CONTRACT §§4.7–4.8 revised | prepareMessageReference; internal reference projection | MSG-001–019; COR-001–013; CON-005,009–010,014; ARC-003,014 | Unit/structural/type; Node/browser |
| T07 G3 | EN-06; CONTRACT §4.9,8.6 | formatStandardError | FMT-001–016; response-length and URI matrices | Unit; Node/browser; source wire assertions T11 |
| T08 G3 | EN-01–06; CONTRACT §§1–4,8.6; TypeScript Package Standard | all root interface and package use | ARC-001–014; CON-001–014; CMP-008,010–013; STA-009–011 | Static/types, isolated packaged Node/browser consumer, canonical input |
| T09 G3 | EN-02; CONTRACT §§2,4.1,8.4,8.6 | all; no retained state | PERF-001–010; STA-001–008,012–013; RES-015–017 | Warm Node and Chromium benchmark, allocation/static evidence |
| T10 G3 | EN-C07; CONTRACT §8.3,8.6; ADR-0008 | existing compatible consumers | CMP-001–009,012–013; CON-011 | Baseline vs candidate resolution and unchanged consumer diff |
| T11 G4 | EN-C01–07; CONTRACT §§3,5,7,8.6; accepted source contracts | source code/authority/recovery/transport/presentation | INT-001–013; FMT-015; RET-008/009 (library predicates, not G4 proof) | Actual source/host, direct and remote paths, UI/HTTP where applicable |
| T12 G3 | EN-C08,09; CONTRACT §§4.1,4.11,8.2; EN-A01 | all; zero provider ports or emissions | ARC-006–011,014; STA-009–014; NRM-001–010 | Static and runtime independent of sink status, no provider doubles injected |
| T13 G4 | EN-C09,10,13; accepted Logging contract, design §6.4 | consuming source/Logging | LOG-001–011; SINK-001,004,005 | Real declared operations, committed receipt and authorised retrieval |
| T14 G4 | EN-C09,11,13; accepted Audit contract, design §6.5 | consuming source/Audit | AUD-001–018; SINK-002,004,005 | Real protected operations and custody; policy/tier, outage/reconciliation |
| T15 G4 | EN-C09,12,13; accepted Observability contract, design §6.6 | consuming source/Observability | OBS-001–012; SINK-003,005 | Real source observations, receipt mode and authorised retrieval |
| T16 G4 | EN-C08–13; CONTRACT §5,8.6, source contracts, design §6.7 | source/all sinks | SINK-001–005; INT-005–008,013; LOG-006–010; AUD-008–014,016–018; OBS-005–012 | Actual source/provider combination, scope and receipt separation |
| T17 G2/G3 | EN-07, EN-A01; Security/Privacy Standards, SC-01–09, ASVS 5.0.0 | library/supply-chain owner and source control assignment | SEC-001–020; ARC-004–010; CON-009–014; FMT-008–013; STA-009–014; GOV-003–004 | Threat applicability review, static scans, package provenance, runtime tests; source parts separately T11–16 |
| T18 G1–G3 | EN-A01, EN-01–07; CDC-01–38, Engineering Standard, ADR-0013 | canonical documentation and verification harness | GOV-001–004; ARC-001–014; CON-001–014; CMP-010–013 | Review/owner acceptance, static and type checks, CI/owner only |

**Figure 3. Requirement traceability, verification and separate owner acceptance.**

```mermaid
flowchart TD
    A[Accepted architecture and CDC review] --> C[Accepted seven-operation CONTRACT.md]
    C --> R[EN requirements and T objectives]
    R --> T[One assertion mapping and harness manifest]
    T --> I[G2 implementation and prepared tests]
    I --> G[G3 isolated Node, browser and security verification]
    I --> S[G4 actual source and retention-provider verification]
    G --> E[Exact candidate evidence and owner decision]
    S --> E
    E --> L[Scope-specific acceptance; separate release approval]
```

Editable diagram source: Figure 3 (Mermaid source above).

### 15.3 Reverse reconciliation and gate rule

All seven public functions appear in T01–T08; the private correlation helper appears only under normalisation and sanitisation and public absence checks. EN-A01 and EN-01–07 and EN-C01–13 appear in the governing column. T01–T18, all named assertion ID ranges in §§2–14/15.1, and the original V01–V21 vectors (with V15 amended) must be represented in the reviewable register and executed or supported by justified alternative evidence. V01–08 map principally to T01/T04/T05; V09–10 to T03; V11–15 to T04/T06; V16–17 to T06; V18–21 to T07. Full V-vector fixtures retain the accepted contract's precise assertions. Reconcile operation ↔ requirement, permission/surface ↔ authority (no library-owned permissions/surfaces), dependency ↔ interface (no library provider ports), and tests ↔ required outcomes both ways. Scope-specific source requirements must be traced in the source's own test records; the rows above do not confer ownership on the library. Use exact revisions and actual environment evidence; do not invent thresholds or mark unresolved requirements non-applicable. Check ranges, matrix expansion and any new IDs during PR preparation, not just coverage percentage. Missing named test row or governing behaviour is a review blocker. G1/G2 are document/preparation gates, not test-pass evidence.

## 16. Reproducible harness and execution specification (T18)

### 16.1 Authority and required environment manifest

Use the accepted [ADR-0013 Development Toolchain Baseline](https://github.com/nuxt-layers/architecture/blob/master/docs/decisions/ADR-0013-development-toolchain-baseline.md), its accepted Development Tools catalogue and repository `toolchain.json`. No new framework or test runner is mandated; preserve accepted repository conventions. The current target repo's package.json/scripts and actual toolchain record were not inspected in this documentation review, so exact script names/versions, accepted browser build and candidate SHAs remain G2-entry/preparation facts to be filled from authorised actual evidence. Do not install arbitrary versions or introduce Vitest/Playwright solely because illustrative examples use their syntax. If accepted baseline incompatible with Node 26+ or browser requirements, stop and obtain owner resolution; do not silently raise/lower supported runtime. This is specification of the manifest, not proof of environment availability.

| Required manifest entry | Evidence to record before execution |
|---|---|
| Source authority | Accepted architecture commit, descriptor/index, approved target contract commit, test-spec version and implementation candidate commit |
| Development tools | Accepted Development Tools catalogue commit, actual `toolchain.json`, Node, Corepack, pnpm, TypeScript, test runner, coverage/static/security tools and exact resolved versions |
| Distribution | Candidate root ESM and declarations, package manifest/exports, generated artefact digest, lockfile digest, clean checkout and exact package resolution |
| Reference platforms | OS/architecture, Node 26+ accepted reference, exact current Chromium build and ES2022 support, isolated browser profile, CPU/memory/power constraints; no unspecified browser claim |
| Consumer fixtures | Independent Node/browser application revisions, own lockfiles and candidate resolution; existing compatible baseline and comparison; source/provider G4 revisions separately |
| Command manifest | Actual script names, working directory, active branch, command and prerequisite order, expected outputs and CI job/check identity; owner-local equivalents when applicable |
| Security | Approved registry and action pins, supply-chain policy, control/ASVS release, scan policy and accepted remediation or risk exception; no credentials or user data in evidence |

### 16.2 Fixture, isolation and verification method

| Suite | Arrangement and verification |
|---|---|
| Contract/type | Import through packaged root; compile positive/negative fixtures for all seven signatures, constants, overloads and removed export. Reject unsupported subpath. Use type assertions rather than runtime mocks for declarations. |
| Catalogue, message and projection | Pure typed fixture factories with fresh plain records and dense arrays, explicit invalid values at controlled runtime boundary. Clone/freeze fixture inputs independently. Exact independent expected objects, fixture table and every V01–21 vector; don't call implementation to calculate oracle. |
| Hostile inputs and disclosure | Throwing getters and counting raw proxy traps only where contract permits; own-data/inherited descriptors safely constructed, no untrusted real payloads. Assert zero invocations, exact output, absence of data and no mutation. Reset spies after each case. Don't inspect opaque raw object in the test assertion. |
| Statelessness | Use fresh fixtures, repeat and interleave calls, mutate returned copy in isolated runtime test and compare later outputs. Observe side-effect boundaries and static imports, no hidden global cache. Independent workers/processes if needed for parallel consumer acceptance; no fake async API. |
| Deterministic data generation | Parameterise finite enum/boolean/length/approval sets; include absent/own undefined/accessor and malformed cases, both call forms and both audiences. For useful property-based/fuzz additions use accepted dev tool, fixed recorded seed, bounded input/iteration count, report seed, shrunk case and generator version on failure. Do not rely on uncontrolled randomness or retry a failed test to mask instability. |
| Packaged consumer | Install exact candidate using supported GitHub distribution/root package and genuine generated frozen lockfile in fresh independent Node and browser consumers; no private source import, no Nuxt setup, no testing alias. Verify package version, actual resolved commit, root path, public declarations, generated JS and expected shared vectors. Use same vectors for Node and Chromium. |
| Security and packaging | Protected branch and supply-chain checks, exact frozen graph, dev-only dependencies, package file listing, public exports, reproducible generated outputs, secret/static/dependency checks per accepted policy. Keep test doubles in dev/test only. SC-01–09 and actual control applicability documented. |
| Source/provider | Real source-owned operations with isolated authorised test tenant/scope and real accepted provider for G4. Test-only conforming doubles are for controlled unavailability before real integration; may never mock functionality under test or substitute for custody. Use synthetic event IDs and payload, declared release/version, genuine receipts, authorised query/retrieval, cleanup under provider policy (never remove held audit evidence). Reconcile uncertain receipt under same identity and scope. |

Setup and teardown: clean isolated checkout or temporary consumer directory; lockfile and runtime verification before use; initialise only the runner or actual source-owned provider prerequisites (library has none); fresh fixtures per case; explicitly restore spies/instrumented boundaries, close browser, terminate temporary processes and remove test-owned disposable artifacts. No shared mutable fixtures, unbounded wait or sleep-based correctness. No time/randomness injection into library; use controlled test-runner clocks only to check prohibited use, genuine benchmark monotonic clock outside library. Use deterministic barriers for source integration where needed; await actual documented readiness and bounded accepted receipt policy; failure/timeout not a false pass. Required unavailable provider is a G4 blocker; do not weaken test, substitute provider or mark it N/A. Source test cleanup must respect retention/holds and real-evidence rules.

### 16.3 Ordered command handover and CI

The specific script names below are **proposed command-role conventions, not verified existing scripts**. The coding agent must resolve actual equivalents from authorised repository/package/toolchain and document the exact runnable commands and cwd in the owning test specification/PR, retaining existing names wherever possible; no guessed invocation or unapproved framework. CI or owner executes only after prerequisites. A proposed name without a real manifest definition is not an executable command or acceptance evidence.

| Phase | Planned command role / example | Required pass evidence |
|---|---|---|
| 0: identify baseline | `git status --short`; `git rev-parse HEAD`; `node --version`; `pnpm --version` in explicitly identified repository/branch | Expected candidate, clean appropriate worktree, versions match accepted manifest. Record `git` provenance and actual selected package commit. |
| 1: dependencies | `pnpm install --frozen-lockfile` using accepted Corepack/pnpm and trusted configured registries | Real frozen install; correct resolved graph / integrity / peer constraints; no artificial lockfile. |
| 2: source checks | Proposed `pnpm run lint`, `pnpm run typecheck`, `pnpm run test:contract` (actual existing equivalents required) | Static boundaries, type fixtures, all applicable contractual vectors and exact output checks. |
| 3: security, unit | Proposed `pnpm run test`, `pnpm run test:security`, approved scan jobs, coverage reporter | Required suites and SEC/STA controls; no ignored failure, report line/branch/function/statement coverage and unexercised paths. |
| 4: distribution | Proposed `pnpm run build` and approved generated-output diff/package-inventory check | Genuine ESM/declarations regenerated from same exact input; compare committed outputs and root exports, no runtime deps/dev alias; commit generated output through authorised process. |
| 5: independent consumption | Proposed `pnpm run test:consumer:node` and `pnpm run test:consumer:browser` or actual isolated fixture commands | Exact package installed through root, actual resolution captured, matching Node/browser vectors and legacy compatibility. Use explicit browser setup/teardown command if runner requires it. |
| 6: performance | Proposed `pnpm run test:performance` or actual benchmark command per reference platform | 10,000+ warmed calls and exact thresholds/size and allocation evidence (§9); unknown and oversized paths. |
| 7: consumer/provider G4 | Actual accepted source/harness scripts with labelled service terminal, provider readiness, separate acceptance terminal, exact branch/lockfile and authorised fixture scope | Independent source operations, custody/retrieval, combined faults, no rerunning domain effect; separately report actual receipt and access evidence. Clean up permitted test state and stop processes before dependency changes. |

Architecture PR: prescribed Markdown, schema, link and generated-index checks as distinct evidence per architecture schema guidance; no artificial package-manager setup. Consumer upgrades: record prior and candidate exact accepted resolutions, application source comparison and genuine lockfile; isolate unaccepted candidate only under approved acceptance branch, reconcile to accepted revision before merge/affected acceptance. Stable required `quality` context aggregates actual applicable prerequisite results fail-closed, runs even when prerequisite fails, does not pass cancelled/failed or silently skipped applicable tasks. Keep required security/review gates intact; never claim CI, release or production readiness absent evidence. CI/owner executes; agent prepares changes and exact fail-fast command blocks, reports PR URLs, no test/build/lint/typecheck execution or monitoring. The actual command manifest is an explicit G2 preparation deliverable, not an unverified tool choice.

### 16.4 Boundary and performance acceptance details

Each timed run uses maximum valid 256-definition catalogue with last-match, 16 valid parameters, both views approved; build fixtures outside measured interval, warm up and record warm-up count/method, measure individual durations with monotonic harness clock after warm-up, at least 10,000 measured calls per accepted reference environment. Use one documented percentile method consistently (nearest rank: sorted durations at rank ceil(p × n)); p95 <= 10 ms and p99 <= 25 ms in both reference Node and current Chromium. Report all samples/counts, repeat runs and variation, environment, maximum temporary allocation or documented measurement limitation, and reject conclusory evidence if limitation prevents verifying a mandatory requirement. Measure unknown/unmatched and oversized rejection separately; no new latency threshold beyond approved target. Verify UTF-8 JSON serialisation length using independent byte measurement, including maximum permissible values; no silent trimming to fit. Inspect linear algorithm and compare workloads across 0, typical and maximum sizes under controlled conditions; structural bound evidence in addition to timing, no fabricated memory ceiling. Retained-state tests compare repeated distinct catalogues/references, code inspection and controlled allocation; do not assert exact post-GC heap size. Performance not required on a suspended/starved process; record starvation and rerun under accepted controlled conditions rather than conceal failures.

### 16.5 Reporting, limitations and acceptance

Test runner reports must preserve named ID, expanded parameter case (seed if generated), requirement/T objective and pass/fail, expected/actual with sensitive data excluded. PR records exact candidate/environment, coverage metrics with unexercised paths and justified risk-based additional checks, package/provenance/security evidence, G1–G4 and each applicable criterion status (pass, fail, pending, not run, explicitly N/A with reason). Coverage thresholds follow approved policy; do not invent percentage targets or lower gates. Structural or manual evidence can justify a non-inducible path under the supported trust boundary, never a fabricated passing runtime test. ASVS evidence is control-scoped, not an application certification. Owner acceptance and release remain separate. No additional test document is necessary; keep this mapping and harness in the owning repository and reference from the PR.

### References and editorial notes

- [Authoritative architecture repository](https://github.com/nuxt-layers/architecture), including the error-normalisation stateless library record and descriptor (to be reconciled).
- [Error Normalisation CONTRACT.md](https://github.com/nuxt-layers/error-normalisation/blob/master/CONTRACT.md), retrieved target contract; seven-operation revision pending reconciliation at the time of the response.
- `error-normalisation-build-specification.md`, revised 25 December 2026, requirements EN-01–06, EN-C01–13 and evidence T01–T16, supplied in the separate developer help bundle.
- `error-normalisation-architecture-revision-brief.md` and `error-normalisation-implementation-brief.md`, supplied in the separate developer help bundle.

Editorial clarification from the preceding response: MSG-018 now correctly rejects `__proto__`, since the contract token begins with an ASCII alphanumeric character; `constructor` and `a.b` are valid tokens but must remain literal names. The field matrix also explicitly distinguishes mapped fields from mandatory generic fields. Projection-failure checks are identified as structural where not inducible through supported data. These clarifications do not change the proposed seven-operation design.

The test identifiers, fixture names and directory layout are recommendations, subject to accepted repository conventions. The previous bundle described 224 named assertions; the four-letter PERF prefix was excluded from that count (234 prior named IDs). This revision contains 252 distinct named IDs including performance and new assurance, receipt, sink and governance assertions. This revision adds SC-linked security checks, capture-tier and receipt details, named combined-sink cases, four governance checks and the unified traceability/harness sections. Candidate G1 assessment is in the revised build specification, not evidence of acceptance. No tests have been run and no repositories have been changed.
