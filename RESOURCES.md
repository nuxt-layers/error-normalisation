# Resources

> **Summary:** every external document this repository relies on, one row each, at the revision checked. Other documents name a row here instead of linking out. Software dependencies are not listed.

**Normative** rows bind this repository; **informative** rows explain or guide. **Verified** means read at the stated revision; **Unverified** means relied on but not reviewed for this file.

## Governing architecture

Normative and verified at `nuxt-layers/architecture` commit `c557688acce978b5c5b74dfb3c8e9817e4cc8a79`.

| Entry | Relied on for | Reference |
|---|---|---|
| Architecture instructions | Machine-assisted work | [AGENTS.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/AGENTS.md) |
| Development protocol | Method and acceptance gates | [CONTRIBUTING.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/CONTRIBUTING.md) |
| Error Normalisation design | Approved responsibilities and behaviour behind `CONTRACT.md` | [Design](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/libraries/error-normalisation/stateless-library-record.md) |
| Error Normalisation descriptor | Interface identifiers | [artefact.json](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/libraries/error-normalisation/artefact.json) |
| Information architecture | Canonical public contracts and error exchange | [information.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/architecture/information.md) |
| Common Engineering Standard | Source directories and test specification | [engineering-standard.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/standards/engineering-standard.md) |
| TypeScript Package Standard | Exports and dependencies | [typescript-package-standard.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/standards/typescript-package-standard.md) |
| Capability Standard | Root documents and declarations | [capability-standard.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/standards/capability-standard.md) |
| Security Standard | Error handling and disclosure | [security-standard.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/standards/security-standard.md) |
| Privacy Standard | No personal data in results | [privacy-standard.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/standards/privacy-standard.md) |
| Composition Standard | Consumption and integration | [composition-standard.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/standards/composition-standard.md) |
| Presentation Standard | Consumer presentation duties | [presentation-standard.md](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/standards/presentation-standard.md) |
| Declaration schemas | Capability, infrastructure and toolchain declarations | [schemas](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/schemas/README.md) |
| ADR-0008 | Compatibility and versioning | [ADR-0008](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/decisions/ADR-0008-independent-layer-delivery.md) |
| ADR-0009 | Headless core | [ADR-0009](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/decisions/ADR-0009-headless-capability-layers.md) |
| ADR-0010 | Root documents | [ADR-0010](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/decisions/ADR-0010-documentation-style.md) |
| ADR-0011 | Message ownership | [ADR-0011](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/decisions/ADR-0011-content-rich-text-help-and-internationalisation.md) |
| ADR-0012 | Contract structure and dependencies | [ADR-0012](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/decisions/ADR-0012-trivial-composition.md) |
| ADR-0013 | Toolchain | [ADR-0013](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/decisions/ADR-0013-development-toolchain-baseline.md) |
| ADR-0016 | Composition | [ADR-0016](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/decisions/ADR-0016-controlled-layer-specialisation-and-composition.md) |
| ADR-0019 | Framework independence | [ADR-0019](https://github.com/nuxt-layers/architecture/blob/c557688acce978b5c5b74dfb3c8e9817e4cc8a79/docs/decisions/ADR-0019-framework-independent-software-architecture.md) |

## Shared repository resources

| Entry | Provides | Reference |
|---|---|---|
| Shared repository resources | Common instructions, Git, editor and Node configuration and the toolchain catalogue; verified at `7c6d160bf069d82a63b19903e1a210ab32dafced49ee3bd29082014108c8cd69` | [docs](https://github.com/nuxt-layers-test/development-tools/tree/7c6d160bf069d82a63b19903e1a210ab32dafced49ee3bd29082014108c8cd69/docs) |

## Technical specifications

| Entry | Kind | Relied on for | Reference |
|---|---|---|---|
| RFC 2119 | Normative, unverified | Requirement words | [RFC 2119](https://www.rfc-editor.org/info/rfc2119/) |
| RFC 9457 | Normative, unverified | Problem Details | [RFC 9457](https://www.rfc-editor.org/info/rfc9457/) |
| RFC 9110 | Normative, unverified | Status codes and phrases | [RFC 9110](https://www.rfc-editor.org/info/rfc9110/) |
| RFC 3986 | Normative, unverified | URI references | [RFC 3986](https://www.rfc-editor.org/info/rfc3986/) |
| ECMAScript 2022 | Normative, unverified | Language level | [ECMA-262 13th edition](https://262.ecma-international.org/13.0/) |
| OWASP ASVS V16 | Normative, unverified | Error handling controls | [ASVS 5.0.0 V16](https://github.com/OWASP/ASVS/blob/v5.0.0/5.0/en/0x25-V16-Security-Logging-and-Error-Handling.md) |
| WCAG 2.2 | Informative, unverified | Consumer presentation | [WCAG 2.2](https://www.w3.org/TR/2024/REC-WCAG22-20241212/) |
| OpenTelemetry error recording | Informative, unverified | Telemetry consumers | [Recording errors](https://github.com/open-telemetry/semantic-conventions/blob/cb629e688f3df8aca08b597bed3144afc9e44aaa/docs/general/recording-errors.md) |

## Consumer contracts

Informative. Published contracts whose use of this library was checked for compatibility, at the stated commit. Verified means the passages mentioning this library were read.

| Entry | Reference |
|---|---|
| accounting | [CONTRACT.md](https://github.com/nuxt-layers/accounting/blob/b5a84d8f3189e68114b5ca61f1160e1238c65774/CONTRACT.md) |
| api-gateway | [CONTRACT.md](https://github.com/nuxt-layers/api-gateway/blob/5b59dd8c8f7987941ff420aea099960c27392c50/CONTRACT.md) |
| assessment | [CONTRACT.md](https://github.com/nuxt-layers/assessment/blob/56fe92503831121d497e8fc285ab3842966a44f7/CONTRACT.md) |
| asset | [CONTRACT.md](https://github.com/nuxt-layers/asset/blob/219dd5f93a77edf1c06c781ed820bf530e623b8d/CONTRACT.md) |
| attendance | [CONTRACT.md](https://github.com/nuxt-layers/attendance/blob/30e0b21448511631c71760e0cd5a47e801f14293/CONTRACT.md) |
| audit | [CONTRACT.md](https://github.com/nuxt-layers/audit/blob/c1dab896a14efafb3c7f747282385da8ad81a463/CONTRACT.md) |
| authorisation | [CONTRACT.md](https://github.com/nuxt-layers/authorisation/blob/188c252eddef4b7499a7019735e4455fe76b39f9/CONTRACT.md) |
| billing | [CONTRACT.md](https://github.com/nuxt-layers/billing/blob/2c8375439dcfcaa888d18562685ace4822012c30/CONTRACT.md) |
| booking | [CONTRACT.md](https://github.com/nuxt-layers/booking/blob/17675651c5c9c0adb3fce2a66e5a8b845af89373/CONTRACT.md) |
| caching | [CONTRACT.md](https://github.com/nuxt-layers/caching/blob/951557e9422d896197339d1c8ab1858ab8050d3b/CONTRACT.md) |
| clock | [CONTRACT.md](https://github.com/nuxt-layers/clock/blob/edc70238941b3e11bbed9a6b4e33441f80c2b362/CONTRACT.md) |
| configuration | [CONTRACT.md](https://github.com/nuxt-layers/configuration/blob/501c3296bedc7a784b56e4677bb42b147a13d861/CONTRACT.md) |
| cryptographic | [CONTRACT.md](https://github.com/nuxt-layers/cryptographic/blob/56e66b124b6974c99ca3c639c2a71872ecbb451a4912b1f67e086d4d7511931f/CONTRACT.md) |
| location | [CONTRACT.md](https://github.com/nuxt-layers/location/blob/205c3172fba25b7200353be24419016ea098352f/CONTRACT.md) |
| theme-manager | [CONTRACT.md](https://github.com/nuxt-layers/theme-manager/blob/0decbacb1c8566ab4e1f9d0b784a27bf4c47115e/CONTRACT.md) |
| uuid-generator | [CONTRACT.md](https://github.com/nuxt-layers/uuid-generator/blob/ea5f2d390a553a681f04fdc2988d8a438a3995d7/CONTRACT.md) |
| authentication | [CONTRACT.md](https://github.com/nuxt-layers/authentication/blob/89af881802f06a67ba62cc1a63446ddcad4b1524/CONTRACT.md) |
