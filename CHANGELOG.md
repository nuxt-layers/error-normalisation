# Changelog

All notable changes to `@nuxt-layers/error-normalisation`, newest first. Release versions resume once the owner approves a release lifecycle.

## Unreleased

### 2026-12-23: target contract established (not implemented)

- `CONTRACT.md` now specifies the complete target contract, `1.0.0-target`. Its status table separates what the package provides today.
- Target additions: request-record normalisation, `qualifyRetryAdvice`, `preserveCorrelation`, `formatStandardError`, correction message keys, further disclosure choices and published limits.
- The runtime minimum is Node.js 26. The conceptual design and this contract are the canonical records the implementation is built from.
- Added repository instructions, resources, capability, infrastructure and toolchain declarations and shared Git, editor and Node configuration. No code changed.

### 2026-12-02: compiled runtime

- The package ships compiled ECMAScript modules and TypeScript declarations for Node.js, browser and Nuxt consumers.

### 2026-12-02: first implementation

- Catalogue resolution, classification, safe public and diagnostic projections, retry qualification and message references with bounded parameters (catalogue schema 1).
