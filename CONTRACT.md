# Error Normalisation contract

> **Summary:** the complete public contract of `@nuxt-layers/error-normalisation`: what a consumer installs and supplies, every export, type, rule, limit and failure, and the behaviour a conforming implementation or test double must show. A consumer needs no other document.

## Status

| | |
|---|---|
| **Lifecycle** | **Proposed seven-operation target (draft).** G1 and target-contract owner acceptance are pending. This candidate is not a release or verification record. |
| **Artefact** | `error-normalisation`: stateless technical library, framework-independent |
| **Package** | `@nuxt-layers/error-normalisation` |
| **Contract** | `ErrorNormalisation`, version `1.0.0-target`; catalogue schema `1` |
| **Implemented** | Candidate TypeScript source implements the seven-operation target; compiled runtime and declarations are still the partial 0.1.0 baseline until genuine CI/owner generation. Not verified. |
| **Released** | No |
| **Verified** | The target contract is not verified |
| **Canonical records** | The accepted eight-operation architecture remains authoritative until G1 reconciles it with this proposed target. This draft is authorised for preparation only; do not merge or adopt before G1 and target-contract approval. |
| **Discovery interfaces** | `resolve-definition`, `classify-error`, `normalise-error`, `sanitise-error`, `prepare-message-reference`, `format-standard-error`, `qualify-retry-advice` |

### Checked-in packaged baseline compared with this proposed contract

| Area | Available in `0.1.0` as specified | Differs or not yet available |
|---|---|---|
| Operations (§4) | `resolveDefinition`, `classifyError`, positional `normaliseError` and `sanitiseError`, `prepareMessageReference` with up to three arguments | Request-record form of `normaliseError` and `sanitiseError`; `qualifyRetryAdvice`, `formatStandardError` |
| Fields | All fields not named opposite | `correctionMessageKey`; `Context.parameters`; `parameters`, `source` and `outcome` in the public view; `field` and `parameters` in the diagnostic view |
| Disclosure | `publicCode`, `publicField`, `diagnostic`, `correlation` | Every other choice. **`0.1.0` ignores them**: `diagnosticCorrelation: false` and `diagnosticCause: false` do not withhold a reference when `correlation` is `true` |
| Validation | Required fields and token syntax | `0.1.0` treats an accessor on `severity` or `field` as absent instead of rejecting the definition |
| Limits | `LIMITS.token`, `definitions`, `messageParameters` | The other `LIMITS` members |
| Runtime (§1) | As specified | None |

Calling the request-record form on the checked-in 0.1.0 runtime returns the generic `invalid` result. The draft source changes are not distributable until CI or the owner regenerates runtime and declarations and verifies conformance. Do not use this draft as an accepted dependency.

Words follow their RFC 2119 meaning: **must** is mandatory, **should** recommended, **may** optional.

## 1. Install

```json
"@nuxt-layers/error-normalisation": "github:nuxt-layers/error-normalisation#master"
```

```ts
import { normaliseError, type Catalogue } from '@nuxt-layers/error-normalisation'
```

- One entry point, the package root. No other import path is public.
- Native ECMAScript modules with TypeScript declarations. No CommonJS build.
- No runtime or peer dependencies, install scripts, consumer compilation, Nuxt, Nitro or Vue. An install from the repository contains ready-to-run JavaScript and declarations, so generated output is committed with its source.
- Node.js 26 or later, and browsers that support ECMAScript 2022. Works in Nuxt and Nitro hosts as an ordinary dependency.
- No composition call, plugin, registration, initialisation or shutdown.

A library that exposes this package's types in its own interface should declare it as a peer dependency, so that a host holds one copy.

## 2. Settings

None. No environment variables, files, global registry or ambient state affect a result. Every choice is an argument of the call.

`LIMITS` publishes the bounds:

| Member | Value | Bounds |
|---|---|---|
| `token` | 96 | Characters in a token |
| `definitions` | 256 | Definitions in a catalogue |
| `messageParameters` | 16 | Entries in a parameter list |
| `resultBytes` | 16384 | A normalised result serialised as UTF-8 JSON |
| `problemBytes` | 65536 | A Problem Details body serialised as UTF-8 JSON |
| `title` | 256 | UTF-16 code units in a problem title |
| `detail` | 2048 | UTF-16 code units in a problem detail |
| `uriReference` | 2048 | UTF-16 code units in `type` or `instance` |

The two size bounds are guaranteed by the other limits; callers need not check them.

## 3. Host passes

Nothing to compose. Each caller supplies per call:

| Input | Owner and obligation |
|---|---|
| Catalogue | The source artefact owns it, its codes and their meanings |
| Input code | Extracted and approved by the source's adapter. The library never extracts it from an exception |
| Context | Facts the source can attest: outcome, retry safety, references, parameters |
| Disclosure | Choices the source or authorised host has made for this audience and this call |
| Response facts | HTTP status and wording chosen by the transport owner |

**Trust boundary.** Catalogue, context, disclosure, response facts and public views **must** be plain data records and dense arrays created by trusted code. Never pass a request body, provider payload, proxy or executable object as one of them. An input code **may** be an untrusted primitive. A raw error **may** be anything: it is never read.

## 4. Client and server functions

Every operation is synchronous and works identically in browsers and on servers.

### 4.1 Guarantees common to every operation

- **Pure.** No mutation of inputs, retained state, I/O, clock, randomness, logging, events or caller code.
- **Deterministic.** Equal inputs give equal values. A repeated call is not evidence that any source work was repeated.
- **Independent results.** Every call returns new objects and arrays that share nothing with the inputs or earlier results. Concurrent calls cannot affect one another.
- **No exceptions.** Invalid input gives the documented safe result. Inputs outside the trust boundary of §3 are not covered.
- **Bounded.** Oversized lists are rejected before their entries are read. Work and memory grow at most linearly with the bounded inputs.
- **Own data only.** Only named own data properties and indexed list entries are read. Accessors are never invoked; inherited properties are absent; unknown fields are ignored and never copied; values are never coerced.
- **Absence.** An omitted property and an own property holding `undefined` are the same, except for `diagnosticCorrelation` and `diagnosticCause` (§4.7). Absent optional output fields are omitted, never `null`.

There are no timeouts, cancellation, retries, dependency failures, degraded modes, persistence, expiry or recovery: a call completes when it returns. Property order in results is not part of the contract.

### 4.2 Types

```ts
export declare const SCHEMA_VERSION: 1
export declare const LIMITS: Readonly<{
  token: 96; definitions: 256; messageParameters: 16; resultBytes: 16384
  problemBytes: 65536; title: 256; detail: 2048; uriReference: 2048
}>                                                    // frozen

export type Category =
  'invalid' | 'unauthenticated' | 'forbidden' | 'not_found' | 'conflict'
  | 'throttled' | 'unavailable' | 'internal' | 'unclassified'
export type Severity = 'info' | 'warning' | 'error' | 'critical'
export type Retry = 'yes' | 'no' | 'conditional' | 'unknown'
export type Outcome =
  'rejected' | 'failed' | 'cancelled' | 'timed_out' | 'uncertain'
  | 'unknown' | 'not_committed' | 'committed'
export type Resolution = 'recognised' | 'unknown' | 'invalid' | 'incompatible'

export interface Definition {
  readonly inputCode: string                 // token; unique in its catalogue
  readonly code: string                      // token; stable meaning
  readonly category: Category
  readonly messageKey: string                // token
  readonly retry: Retry                      // the source's advice
  readonly severity?: Severity
  readonly field?: string                    // token
  readonly correctionMessageKey?: string     // token
}

export interface Catalogue {
  readonly schemaVersion: 1
  readonly source: string                    // token; public artefact identifier
  readonly revision: string                  // token
  readonly definitions: readonly Definition[]   // 0 to 256, dense
}

export interface MessageParameter {
  readonly name: string                      // token; unique in its list
  readonly value: string | number | boolean  // token, safe integer or boolean
}

export interface Context {
  readonly outcome?: Outcome
  readonly retrySafe?: boolean
  readonly correlation?: string              // opaque token
  readonly cause?: string                    // opaque token
  readonly parameters?: readonly MessageParameter[]   // 1 to 16
}

export interface Disclosure {
  readonly publicCode?: boolean
  readonly publicField?: boolean
  readonly publicCorrection?: boolean
  readonly publicParameters?: boolean
  readonly publicSource?: boolean
  readonly publicOutcome?: boolean
  readonly diagnostic?: boolean
  readonly diagnosticField?: boolean
  readonly diagnosticCorrection?: boolean
  readonly diagnosticParameters?: boolean
  readonly diagnosticCorrelation?: boolean
  readonly diagnosticCause?: boolean
  readonly correlation?: boolean             // legacy combined reference approval
}

export interface MessageReference {
  readonly key: string
  readonly field?: string
  readonly correctionMessageKey?: string
  readonly parameters?: readonly MessageParameter[]
}

export interface Projection {
  readonly schemaVersion: 1
  readonly code: string
  readonly category: Category
  readonly messageKey: string
  readonly retry: Retry
  readonly field?: string
  readonly correctionMessageKey?: string
  readonly parameters?: readonly MessageParameter[]
  readonly source?: string
  readonly outcome?: Outcome
}

export interface Diagnostic extends Projection {
  readonly outcome: Outcome
  readonly revision?: string
  readonly severity?: Severity
  readonly correlation?: string
  readonly cause?: string
}

export interface Result {
  readonly resolution: Resolution
  readonly public: Projection
  readonly diagnostic: Diagnostic
}

export interface NormaliseRequest {
  readonly catalogue: Catalogue
  readonly inputCode?: unknown
  readonly context?: Context
  readonly disclosure?: Disclosure
}

export type DefinitionResolution =
  | { readonly resolution: Exclude<Resolution, 'recognised'> }
  | { readonly resolution: 'recognised'; readonly source: string
      readonly revision: string; readonly definition: Definition }

export type Classification =
  DefinitionResolution & { readonly retry: Retry; readonly outcome: Outcome }

export interface ResponseFacts {
  readonly status: number                    // integer 400 to 599
  readonly title: string
  readonly type?: string                     // URI reference
  readonly detail?: string
  readonly instance?: string                 // URI reference
}

export interface ProblemDetails extends Projection {
  readonly type: string
  readonly status: number
  readonly title: string
  readonly detail?: string
  readonly instance?: string
}

export type FormatResult =
  | { readonly state: 'formatted'; readonly body: ProblemDetails }
  | { readonly state: 'fallback'
      readonly reason: 'invalid-public-view' | 'invalid-response-facts' | 'projection-failed'
      readonly body: { readonly type: 'about:blank'; readonly status: 500
                       readonly title: 'Internal Server Error' } }
```

**Token:** 1 to 96 ASCII characters, matching `[A-Za-z0-9][A-Za-z0-9_.:-]*` as a whole string. Codes are case-sensitive.

| Category | Meaning |
|---|---|
| `invalid` | Request or input violates source rules |
| `unauthenticated` | Identity proof is absent or invalid |
| `forbidden` | Access or action is not allowed |
| `not_found` | Item not found, or its existence withheld |
| `conflict` | Request conflicts with known state or rules |
| `throttled` | Rate or usage limit reached |
| `unavailable` | Required resource or service unavailable |
| `internal` | Source identifies an internal fault |
| `unclassified` | No safe, known classification |

| Outcome | What the source knows |
|---|---|
| `rejected` | Request refused |
| `failed` | Work failed; rollback is not established and partial effects are possible |
| `cancelled` | Work cancelled; rollback is not established |
| `timed_out` | Time limit elapsed; final effect may be unknown |
| `uncertain` | Effect explicitly in doubt |
| `unknown` | No reliable outcome supplied |
| `not_committed` | Proof that the relevant change did not take effect |
| `committed` | Proof that the relevant change took effect |

### 4.3 `resolveDefinition`

```ts
export declare function resolveDefinition(inputCode: unknown, catalogue: Catalogue): DefinitionResolution
```

The whole catalogue is validated on every call, in this order; the first failing step decides.

| Step | Rule | Failure |
|---|---|---|
| 1 | `schemaVersion` is a positive safe integer | `invalid` |
| 2 | `schemaVersion` equals `1` | `incompatible` |
| 3 | `source` and `revision` are tokens; `definitions` is an array of at most 256 | `invalid` |
| 4 | Every index holds a valid definition. An accessor on any definition field, a missing entry or an invalid required or supplied optional field is invalid | `invalid` |
| 5 | Input codes are unique. Definitions that share a `code` agree exactly, including absence, on `category`, `messageKey`, `retry`, `severity`, `field` and `correctionMessageKey` | `invalid` |
| 6 | `inputCode` is a token, or omitted or `undefined` | `invalid` (includes `null`) |
| 7 | `inputCode` matches a definition | `unknown` (includes omitted) |

`recognised` returns `source`, `revision` and a copy of the definition holding only the fields of `Definition`. Every other state returns `{ resolution }` alone. No state warrants repeating a domain operation: correct the code or catalogue, or select a compatible revision, and call again.

### 4.4 `classifyError`

```ts
export declare function classifyError(inputCode: unknown, catalogue: Catalogue, context?: Context): Classification
```

Returns `resolveDefinition`'s result plus:

- `outcome`: `context.outcome` if it is a listed outcome, otherwise `unknown`. It survives every lookup state.
- `retry`: the qualified advice of §4.5, or `unknown` when not recognised. `definition.retry` remains the source's unqualified advice.

The result is source-side information: it contains the matched definition.

### 4.5 `qualifyRetryAdvice`

```ts
export declare function qualifyRetryAdvice(definition: Definition, context?: Context): Retry
```

1. An invalid definition (§4.3 step 4) gives `unknown`.
2. `no`, `conditional` and `unknown` are returned unchanged.
3. `yes` is kept only when `context.retrySafe` is `true` **and** `context.outcome` is `rejected`, `failed` or `not_committed`; otherwise it becomes `conditional`.

Advice never permits execution. Timeout, cancellation, uncertainty or HTTP status prove neither commitment nor rollback. A `failed` operation may have committed partial effects, so assert `retrySafe` only when repeating is safe even then. Back-off, `Retry-After`, idempotency keys, deadlines, counters and reconciliation belong to the source or transport.

### 4.6 `normaliseError` and `sanitiseError`

```ts
export declare function normaliseError(request: NormaliseRequest): Result
export declare function normaliseError(raw: unknown, inputCode: unknown, catalogue: Catalogue,
  context?: Context, disclosure?: Disclosure): Result
// sanitiseError declares the same two overloads in the same order and returns the same value.
```

- **Form** is chosen by argument count alone: one argument is a request record; three or more is positional, ignoring any after the fifth. Zero or two arguments give the generic result with `resolution: 'invalid'` and `outcome: 'unknown'`.
- **Declaration order is part of the contract.** The positional overload is declared last, so `Parameters<typeof normaliseError>` and `ReturnType<typeof normaliseError>` describe it.
- `raw` is never read, copied or enumerated.
- New code should use the request form. The positional form remains supported.

The **generic projection** is exactly:

```ts
{ schemaVersion: 1, code: 'unclassified', category: 'unclassified',
  messageKey: 'error.unclassified', retry: 'unknown' }
```

When the lookup is not `recognised`, `public` is the generic projection and `diagnostic` is the generic projection plus `outcome`, whatever was disclosed. When it is `recognised`:

**Public view.** Without `publicCode: true` it is the generic projection. With it, it holds `schemaVersion`, `code`, `category`, `messageKey`, qualified `retry`, plus:

| Field | Also requires | Present when |
|---|---|---|
| `field` | `publicField` | The definition has one |
| `correctionMessageKey` | `publicCorrection` | The definition has one |
| `parameters` | `publicParameters` | `context.parameters` is valid (§4.8) |
| `source` | `publicSource` | Always |
| `outcome` | `publicOutcome` | Always; `unknown` if not supplied |

**Diagnostic view.** Without `diagnostic: true` it is the generic projection plus `outcome`. With it, it holds `schemaVersion`, `code`, `category`, `messageKey`, qualified `retry`, `source`, `revision`, `outcome`, `severity` if defined, plus:

| Field | Also requires |
|---|---|
| `field` | `diagnosticField` |
| `correctionMessageKey` | `diagnosticCorrection` |
| `parameters` | `diagnosticParameters` |
| `correlation`, `cause` | The approvals of §4.7 |

If projection itself fails, both views are generic, `resolution` is `invalid` and an already validated outcome is kept.

### 4.7 Disclosure and private diagnostic reference projection

- Only an own data property equal to boolean `true` grants a choice. Everything else denies.
- Public approvals never grant diagnostic disclosure, or the reverse.
- A reference needs `diagnostic: true` and its own approval. `diagnosticCorrelation` governs `correlation`; `diagnosticCause` governs `cause`.
- **Legacy rule:** `correlation: true` approves a reference only while that reference's own choice is not an own property at all. A supplied `false`, `undefined` or accessor denies it.
- A reference is included only if it is a valid token; each is checked independently.
- References never appear in a public view. No identifier, timestamp or identity is generated.

The private projection is performed only during normalisation of a recognised mapping with diagnostic approval. It is not a callable public operation, generates nothing, and neither registers, retains, retrieves nor persists references. Sanitisation uses the same path. Generic or public views never include references.

### 4.8 `prepareMessageReference`

```ts
export declare function prepareMessageReference(key: unknown, field?: unknown,
  parameters?: readonly MessageParameter[], correctionMessageKey?: unknown): MessageReference
```

- An invalid `key` returns `{ key: 'error.unclassified' }` and nothing else.
- Invalid `field` or `correctionMessageKey` are omitted independently.
- A parameter list is included whole or not at all. It must be an array of 1 to 16 entries, none missing, each with a unique token `name` and a `value` that is a token, safe integer or boolean, both as data properties. Order is kept; entries are copied with `name` and `value` only; names are never used as property paths.

The result is a reference, not translated text.

### 4.9 `formatStandardError`

```ts
export declare function formatStandardError(view: Projection, response: ResponseFacts): FormatResult
```

Builds an RFC 9457 Problem Details body. It sends nothing and infers no status or outcome. Pass **only** an approved `Result.public` (or an equivalent view), after current disclosure authority is established.

**View.** Invalid if it has an own property `revision`, `severity`, `correlation` or `cause` (whatever its value); if a required `Projection` field or a supplied optional one is invalid or is an accessor; or if `parameters` is supplied but fails §4.8. Unknown fields are ignored. Passing this check does **not** prove approval: a generic diagnostic view would pass.

**Response facts.**

| Field | Rule |
|---|---|
| `status` | Required integer 400–599 |
| `title` | Required, 1–256 code units |
| `detail` | Optional, 0–2048 code units |
| `type` | Optional URI reference; defaults to `about:blank` |
| `instance` | Optional URI reference; `about:blank` is not allowed |

`title` and `detail` are plain Unicode text without unpaired surrogates or control characters U+0000–U+001F and U+007F–U+009F (so no line breaks or tabs). With `about:blank`, `title` should be the status's recommended phrase or an approved translation; the library does not check this.

**URI reference**, 1–2048 characters:

- only characters RFC 3986 allows, with valid `%HH` escapes, in URI-reference syntax;
- no escape of a control character (`%00`–`%1F`, `%7F`, `%C2%80`–`%C2%9F`, any letter case);
- one of: `http` or `https` with a non-empty host and no user information; `urn:<namespace>:<name>`; a relative reference that does not begin `//` and has no `:` in its first path segment; or, for `type` only, exactly `about:blank`. Scheme names are compared case-insensitively.

Nothing is resolved or fetched.

**Result.** `formatted`, with a body holding `type`, `status`, `title`, the supplied `detail` and `instance`, and the view's `schemaVersion`, `code`, `category`, `messageKey`, `retry` and supplied `field`, `correctionMessageKey`, `parameters`, `source` and `outcome`. No other member.

Otherwise `fallback`, whose body is exactly `{ type: 'about:blank', status: 500, title: 'Internal Server Error' }` and whose `reason` is the first that applies: `invalid-public-view`, `invalid-response-facts`, `projection-failed`. **Never send `reason` to a client.**

The sender uses the body's `status` as the response status, the media type `application/problem+json`, and its own access and cache controls. Formatting success or failure says nothing about the source operation. There is no HTML, markup or output encoding; the presenter encodes for its context.

### 4.10 Example

```ts
const catalogue: Catalogue = {
  schemaVersion: 1, source: 'orders', revision: '1',
  definitions: [{
    inputCode: 'STALE', code: 'order.stale', category: 'conflict',
    messageKey: 'order.stale', retry: 'conditional'
  }]
}

const result = normaliseError({
  catalogue, inputCode: 'STALE',
  context: { outcome: 'rejected' },
  disclosure: { publicCode: true, publicOutcome: true, diagnostic: true }
})

const problem = formatStandardError(result.public, { status: 409, title: 'Conflict' })
```

### 4.11 Events, endpoints and components

Not applicable: no HTTP endpoints, events, messages, subscriptions, components, composables, slots, stored data or queries.

## 5. Permissions

The library asks about none and has no identity, role, tenant or entitlement model. It enforces supplied disclosure choices and nothing else.

The caller **must**:

- establish identity, assurance, tenant and resource scope, and authority to disclose, before using any result, and again before reusing one;
- never derive disclosure choices from request flags, membership names or unverified client claims; account, organisation, group, subscription or platform-administration status grants none by itself;
- use the catalogue, context and choices of the scope concerned, and never reuse one scope's diagnostic or authorisation in another;
- return a generic public view when scope, identity or permission cannot be established;
- give identical public views, status, body and headers to `forbidden` and `not_found` wherever existence must be concealed;
- send only `Result.public` or a formatted body outside the trusted boundary. `Result`, `diagnostic`, resolutions and classifications are restricted source-side information;
- keep secrets, personal data, raw messages, stacks and provider text out of catalogues, parameters, references and response facts. Token syntax does not make a value safe to disclose.

Catalogue identity (`source` with `revision`) and codes are not credentials. Codes are scoped to their source; keep the source context when a public view omits it.

## 6. Screens

Not applicable. No pages, routes, rendering, message catalogues, help or settings screen.

## 7. Headless surface

A screen presenting these results belongs to the consumer and **must**:

- translate `messageKey` and `correctionMessageKey` from the source's or presenter's own message resources, with the usual language fallback;
- show a generic localised error for a missing key, never a raw key, unapproved parameter or exception;
- use only approved parameters as interpolation values, never as markup or property paths;
- identify the field in error, offer only a known and approved correction, and announce status changes accessibly, meeting WCAG 2.2 AA;
- not offer automatic repetition because `retry` is `yes` or `conditional`;
- receive only public views or message references, never catalogues or diagnostics that are private.

## 8. You will hit this

### 8.1 Rules found by failing

- A code containing a space, `/`, or more than 96 characters is invalid, and one invalid definition invalidates the whole catalogue.
- Two input codes may share a stable `code` only if every other field matches.
- Parameter values are tokens: `'2 items'`, `1.5` and `null` drop the whole list.
- `publicField`, `publicSource` and the rest do nothing without `publicCode`.
- A diagnostic view is rejected by `formatStandardError` once it carries `revision`, `severity` or a reference.
- `detail` cannot contain line breaks.
- The library does not log, emit or retry. The source decides what to record and calls Logging, Audit or Observability through their contracts. If that delivery fails, keep the source outcome and do not normalise the delivery failure recursively. The source selects authorised diagnostic events, accountable assertions and technical observations separately under their owners' public contracts; a projection is not an admitted record. Hand-off, pending and uncertain receipts do not establish durable commitment or accountable custody. Preserve mandatory evidence/refusal/hold rules and independent receipt reconciliation using immutable source identities; never substitute telemetry or logging for audit, fabricate custody or replay domain work to obtain a receipt. Providers own retention, access and disposition.

### 8.2 Relationships

Error Normalisation requires no artefact and no infrastructure, so it has no dependency cycle and can be installed and used first. Every relationship runs one way: a source artefact consumes it.

| Aspect | Value |
|---|---|
| Provider and consumer | Error Normalisation provides; the originating artefact or authorised host consumes |
| Interface | The package root (§4) |
| Exchanged | Catalogue, code, context and choices in; projections, references and problem bodies out |
| Owner of the information | The source owns facts, codes, outcome and disclosure; the library owns only the shapes and rules |
| Context | Whatever scope the source operation has; the library is scope-neutral |
| Failure | Safe generic result; the source operation is unchanged |
| Unavailability | A missing package is a build or composition failure of the consumer, not a runtime state |
| Ordering | None |

Sources publish catalogues conforming to §4.2 and need not import this package to do so. A consumer that projects another artefact's catalogue passes it unchanged.

### 8.3 Compatibility and versioning

- Schema version `1` shapes, limits, enumerated values, defaults and the generic projection are stable. Removing or renaming a member, adding an enumerated value, tightening a limit or changing a default is a breaking change needing a new contract version, coordinated consumers and, for catalogue shape, a new schema version.
- Additions must be optional, denied by default and leave existing calls' results unchanged.
- The positional form, the three-argument message reference and `correlation` are retained and not deprecated.
- A catalogue of another schema version is `incompatible`, never guessed at.
- Sources keep a stable code's meaning across catalogue revisions and change `revision` when definitions change.
- Some consumers declare the exact peer version `0.1.0`. Change the package version only after they accept the new one. The reviewed 0.1.0 source, runtime and declarations contain five callable operations and no standalone correlation operation or helper-only public type. Actual affected consumer evidence has not been obtained; G1 and compatibility approval remain pending.

Two changes from `0.1.0` can reject input it accepted: a catalogue using `correctionMessageKey` with a non-token or with aliases that disagree on it, and an accessor on `severity` or `field`. Data-only catalogues that do not use `correctionMessageKey` are unaffected.

### 8.4 Performance

For a catalogue of 256 definitions matched on the last entry, with 16 parameters and both views enabled, a warmed call takes at most 10 ms at the 95th percentile and 25 ms at the 99th, over at least 10 000 calls on each reference environment: the Node.js version in the implementation's `toolchain.json`, and a current Chromium browser. These are acceptance targets, not guarantees for a suspended or starved process.

### 8.5 Test doubles

The library is pure and cheap, so a consumer normally uses the real package for what it implements. For operations not yet implemented, a consumer may write a test-only double that:

- declares the types and signatures of §4 exactly;
- reproduces the default denial, generic fallbacks and resolution states, at least for the vectors below;
- returns the generic projection or `fallback` for any case it does not model, never a more disclosing result;
- lives only in test or development code and is never shipped or aliased into a production build.

A double is not a second contract. Where it and this document differ, this document holds.

#### Conformance vectors

`C` is `{ schemaVersion: 1, source: 'orders', revision: '1', definitions: [S, T, Q] }`:

```ts
const S = { inputCode: 'STALE', code: 'order.stale', category: 'conflict',
  messageKey: 'order.stale', retry: 'conditional' }
const T = { inputCode: 'TIMEOUT', code: 'order.timeout', category: 'unavailable',
  messageKey: 'order.timeout', retry: 'yes', severity: 'error' }
const Q = { inputCode: 'QTY', code: 'order.quantity', category: 'invalid',
  messageKey: 'order.quantity', retry: 'no', severity: 'warning',
  field: 'quantity', correctionMessageKey: 'order.quantity.correct' }
```

`G` is the generic projection. Where a row's call is only a record `{…}`, it stands for `normaliseError({catalogue: C, …})`.

| ID | Call | Expected |
|---|---|---|
| V01 | `normaliseError({catalogue: C, inputCode: 'STALE'})` | `recognised`; public `G`; diagnostic `G` + `outcome: 'unknown'` |
| V02 | `normaliseError(new Error('private'), 'STALE', C)` | Equal to V01 |
| V03 | `{inputCode: 'STALE', disclosure: {publicCode: true}}` | public: `schemaVersion 1`, `order.stale`, `conflict`, `order.stale`, `conditional`, nothing else |
| V04 | `{inputCode: 'OTHER', context: {outcome: 'uncertain'}, disclosure: {publicCode: true, diagnostic: true}}` | `unknown`; public `G`; diagnostic `G` + `outcome: 'uncertain'` |
| V05 | `{}` (no input code) | `unknown` |
| V06 | `{inputCode: null}` | `invalid` |
| V07 | `resolveDefinition('STALE', {...C, schemaVersion: 2})` | `{resolution: 'incompatible'}` |
| V08 | `resolveDefinition('STALE', {...C, definitions: [S, S]})` | `{resolution: 'invalid'}` |
| V09 | `qualifyRetryAdvice(T, {outcome: 'failed', retrySafe: true})` | `'yes'` |
| V10 | `qualifyRetryAdvice(T, {outcome: 'timed_out', retrySafe: true})` | `'conditional'` |
| V11 | `{inputCode: 'QTY', context: {outcome: 'rejected', parameters: [{name: 'maximum', value: 10}]}, disclosure: {publicCode, publicField, publicCorrection, publicParameters, publicSource, publicOutcome: all true}}` | public: `order.quantity`, `invalid`, `retry 'no'`, `field`, `correctionMessageKey`, the parameters, `source: 'orders'`, `outcome: 'rejected'`; diagnostic `G` + `outcome: 'rejected'` |
| V12 | `{inputCode: 'QTY', disclosure: {publicField: true}}` | public `G` |
| V13 | `{inputCode: 'TIMEOUT', context: {correlation: 'trace-1', cause: 'cause-1'}, disclosure: {diagnostic: true, correlation: true}}` | diagnostic: `order.timeout`, `unavailable`, `retry 'conditional'`, `source 'orders'`, `revision '1'`, `outcome 'unknown'`, `severity 'error'`, both references; public `G` |
| V14 | V13 with `diagnosticCause: false` added | As V13 without `cause` |
| V15 | `{inputCode: 'TIMEOUT', context: {correlation: 'trace-1', cause: 'cause-1'}, disclosure: {correlation: true}}` | `recognised`; public `G`; diagnostic `G` + `outcome: 'unknown'`; neither reference |
| V16 | `prepareMessageReference('bad key', 'quantity')` | `{key: 'error.unclassified'}` |
| V17 | `prepareMessageReference('order.quantity', 'quantity', [{name: 'unit', value: 'two words'}], 'order.quantity.correct')` | `key`, `field`, `correctionMessageKey`; no `parameters` |
| V18 | `formatStandardError(V11.public, {status: 422, title: 'Unprocessable Content'})` | `formatted`; `type 'about:blank'`, the status, the title and every V11 public field |
| V19 | `formatStandardError(V13.diagnostic, {status: 503, title: 'Service Unavailable'})` | `fallback`, `invalid-public-view` |
| V20 | `formatStandardError(G, {status: 200, title: 'OK'})` | `fallback`, `invalid-response-facts` |
| V21 | `formatStandardError(G, {status: 400, title: 'Bad Request', instance: 'javascript:alert(1)'})` | `fallback`, `invalid-response-facts` |

### 8.6 Acceptance

An implementation conforms when all of the following are demonstrated through the package root alone:

1. Exactly seven public callable operations; no public correlation helper or alternative entry point. Every export, type and rule of §2 and §4, including all vectors and both call forms, with `Parameters` and `ReturnType` of the positional overload unchanged.
2. Independent Node and browser consumers install and run it with this document, without a framework, dependencies or setup.
3. Catalogues at empty, typical, maximum and oversized sizes; sparse lists, inherited properties, accessors, malformed tokens and unsupported versions; cyclic raw errors and hostile raw proxies are never read.
4. Default denial, independent approvals, legacy precedence, and no public or diagnostic field beyond those specified.
5. Every retry and outcome combination.
6. Every response-fact and URI boundary; the fallback body has exactly three members.
7. No mutation, I/O or state retained across 10 000 repeated calls; the size limits of §2; the targets of §8.4, with environment, sample size and peak temporary allocation reported.
8. Existing consumers upgrade without application changes.

Integrated acceptance additionally exercises real source paths: an indistinguishable denied or missing response, a field correction presented accessibly, an uncertain outcome with no automatic retry, and an HTTP Problem Details response.
