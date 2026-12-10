# Error Normalisation public contract

Package: @nuxt-layers/error-normalisation, initial version 0.1.0. Compiled ESM JavaScript runtime with TypeScript declarations at the package root. The canonical TypeScript source is retained in `shared/`; Node and browser bundlers consume the generated JavaScript rather than installed raw TypeScript. No consumer-side compilation or install scripts are required. No runtime dependencies, initialisation, storage, network, framework or service calls. Browser and Nuxt/Nitro compatibility require independent consumer verification.

## Install

Install from the accepted repository master following the governing dependency policy. During candidate acceptance use the exact candidate commit. Development: `pnpm build` regenerates `runtime/index.js` and `runtime/index.d.ts` using the pinned TypeScript compiler. Both files are committed with source changes; CI rebuilds and checks for drift before testing package exports.

```ts
import { normaliseError, type Catalogue } from '@nuxt-layers/error-normalisation'
const catalogue: Catalogue = {
  schemaVersion: 1, source: 'orders', revision: '1',
  definitions: [{
    inputCode: 'STALE', code: 'order.stale', category: 'conflict',
    messageKey: 'order.stale', retry: 'conditional'
  }]
}
const result = normaliseError(new Error('private'), 'STALE', catalogue,
  { outcome: 'rejected' }, { publicCode: true, diagnostic: true })
```

## Settings

None. Policies are explicit immutable caller inputs.

## Host passes

A source-owned catalogue, an explicitly extracted code and optional trusted context/disclosure. No service, connection or initialisation is required.

## Client and server functions

- normaliseError(raw, inputCode, catalogue, context?, disclosure?): Result; raw is opaque and never inspected. Source adapters explicitly extract and approve codes before calling.
- sanitiseError: same signature and safe projections.
- resolveDefinition(inputCode, catalogue): DefinitionResolution; validates the entire catalogue, rejects duplicate input codes and contradictory meanings for the same stable code, reports recognised, unknown, invalid or incompatible.
- classifyError(inputCode, catalogue, context?): resolution plus advisory retry and supplied outcome. Intended for authorised source-side use only; contains matched definition.
- prepareMessageReference(key, field?, parameters?): MessageReference; approved token key, optional field and optional caller-approved parameters. Parameters are at most 16 distinct { name, value } entries (token names and token strings, safe integers or booleans); invalid parameter lists are omitted entirely. They are not automatically propagated into public or diagnostic views. An invalid key returns the generic fallback.
- SCHEMA_VERSION and LIMITS; public types exported from the root.

Catalogue schema 1: source, revision, definitions (inputCode, code, category, messageKey, retry, optional severity and field). Maximum 256 definitions; tokens are 1–96 ASCII letters/digits plus underscore, dot, colon or hyphen, starting alphanumeric. No coercion. Only own data properties are read. Catalogue and context must be trusted caller-created data objects, not proxies or attacker-controlled policy. Raw errors including proxies, cyclic objects and nested causes are never traversed. Code extraction is the source adapter's responsibility. Never pass personal data, secrets or arbitrary provider text as tokens; syntax validation cannot establish confidentiality.

Categories: invalid, unauthenticated, forbidden, not_found, conflict, throttled, unavailable, internal, unclassified. Severity: info, warning, error, critical. Retry: yes, no, conditional, unknown. Outcome: rejected, failed, cancelled, timed_out, uncertain, unknown, not_committed, committed. Only the source can assert outcomes. Retry yes is downgraded to conditional unless the source explicitly asserts retrySafe and a rejected, failed or not_committed outcome. Advice never authorises execution.

Default public and diagnostic projections are generic. Explicit publicCode permits mapped code, category, message key and retry; publicField additionally permits mapped field. Diagnostic permits mapped code, source, revision, category, message key, severity and retry; correlation additionally permits explicitly supplied opaque correlation and cause references. Diagnostic includes the supplied outcome (unknown if absent/invalid). Never send the entire Result to an external client: use only the public projection after source authorisation. Resolution and diagnostic are source-side information. No raw message, stack, payload or cause traversal. Unknown or invalid mappings produce a generic unclassified projection. No translated text or HTTP mapping. RFC 9457 projection is optional and remains the caller's responsibility. Never pass arbitrary provider text or sensitive values as message parameters.

## Permissions

None requested by the library. The caller must authorise all disclosure and correlation.

## Screens

Not applicable. No production GUI, routes or dashboard.

## Headless surface

All root exports above are synchronous and framework-independent.

## You will hit this

Maintain code meanings across revisions; incompatible schema versions fail safely. Consumers own mapping revision selection, permissions, tenant scope, disclosure, recovery, commit truth and independent logging/audit/reporting submissions. No implicit dispatch.
