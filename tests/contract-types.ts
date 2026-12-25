import {
  normaliseError, sanitiseError, resolveDefinition, classifyError, qualifyRetryAdvice,
  prepareMessageReference, formatStandardError, type Catalogue, type Context,
  type Disclosure, type Result, type NormaliseRequest, type FormatResult, type Classification,
  type DefinitionResolution, type Retry, type MessageReference,
} from '@nuxt-layers/error-normalisation';
// @ts-expect-error The helper is intentionally private.
import { preserveCorrelation } from '@nuxt-layers/error-normalisation';
// @ts-expect-error There is no public helper-only type.
import type { CorrelationReferences } from '@nuxt-layers/error-normalisation';
// @ts-expect-error Package publication has a root entry point only.
import type {} from '@nuxt-layers/error-normalisation/shared/index.js';
type Equal<A,B> = (<T>()=> T extends A ? 1 : 2) extends (<T>()=> T extends B ? 1 : 2) ? true : false;
type Must<T extends true> = T;
type Legacy = [unknown,unknown,Catalogue,Context?,Disclosure?];
type NormaliseLegacy = Must<Equal<Parameters<typeof normaliseError>, Legacy>>;
type SanitiseLegacy = Must<Equal<Parameters<typeof sanitiseError>, Legacy>>;
type NormaliseReturn = Must<Equal<ReturnType<typeof normaliseError>,Result>>;
declare const catalogue: Catalogue;
declare const req: NormaliseRequest;
const a: Result = normaliseError(req);
const b: Result = sanitiseError(undefined,'QTY',catalogue);
const c: DefinitionResolution = resolveDefinition('QTY',catalogue);
const d: Classification = classifyError('QTY',catalogue);
declare const definition: Catalogue['definitions'][number];
const e: Retry = qualifyRetryAdvice(definition);
const f: MessageReference = prepareMessageReference('error.unclassified');
const g: FormatResult = formatStandardError(a.public,{status:400,title:'Bad Request'});
