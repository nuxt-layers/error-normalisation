# @nuxt-layers/error-normalisation

> **AI-driven development.** This repository is part of Nuxt Layers, an experimental initiative that develops software with AI under human direction. The project owner decides requirements, governance, acceptance and releases. All contributions meet the same standards; see [CONTRIBUTING.md](CONTRIBUTING.md).

A small, stateless TypeScript library that turns an artefact's own error codes into consistent results that are safe to show, with a separate view for diagnosis. It needs no framework, service, storage or configuration.

## Is it for you?

| It does | It leaves to you |
|---|---|
| Validate your error catalogue and classify a code | Define your codes and extract them from exceptions |
| Disclose nothing unless you explicitly allow it | Decide who may see what |
| Qualify retry advice against what you know about the outcome | Retry, reconcile or compensate |
| Prepare message references for translation | Write, translate and present messages |
| Format RFC 9457 Problem Details | Choose the status and send the response |

## Status

Draft candidate: seven-operation TypeScript source and contract prepared for review; G1 and target-contract approval are outstanding. The committed runtime is the existing partial 0.1.0 baseline until CI/owner regeneration. Do not merge or adopt the candidate before the required approvals and checks. See [CONTRACT.md](CONTRACT.md) and [test specification](docs/test-specification.md).

## Getting started

Add the dependency; supported runtimes are listed in the contract:

```json
"@nuxt-layers/error-normalisation": "github:nuxt-layers/error-normalisation#master"
```

This example uses only implemented behaviour:

```ts
import { normaliseError, type Catalogue } from '@nuxt-layers/error-normalisation'

const catalogue: Catalogue = {
  schemaVersion: 1, source: 'orders', revision: '1',
  definitions: [{
    inputCode: 'STALE', code: 'order.stale', category: 'conflict',
    messageKey: 'order.stale', retry: 'conditional'
  }]
}

const result = normaliseError(new Error('never read'), 'STALE', catalogue,
  { outcome: 'rejected' }, { publicCode: true })
// send result.public only
```

## Documentation

| Document | Holds |
|---|---|
| [CONTRACT.md](CONTRACT.md) | The complete public contract and how to verify conformance |
| [CHANGELOG.md](CHANGELOG.md) | Major changes |
| [CONTRIBUTING.md](CONTRIBUTING.md) | How to contribute |
| [AGENTS.md](AGENTS.md) | Instructions for machine-assisted work |
| [RESOURCES.md](RESOURCES.md) | External references |

No runtime dependencies. MIT licensed: see [LICENSE](LICENSE).
