export declare const SCHEMA_VERSION: 1;
export declare const LIMITS: Readonly<{
    token: 96;
    definitions: 256;
    messageParameters: 16;
}>;
export type Category = 'invalid' | 'unauthenticated' | 'forbidden' | 'not_found' | 'conflict' | 'throttled' | 'unavailable' | 'internal' | 'unclassified';
export type Retry = 'yes' | 'no' | 'conditional' | 'unknown';
export type Outcome = 'rejected' | 'failed' | 'cancelled' | 'timed_out' | 'uncertain' | 'unknown' | 'not_committed' | 'committed';
export type Severity = 'info' | 'warning' | 'error' | 'critical';
export interface Definition {
    readonly inputCode: string;
    readonly code: string;
    readonly category: Category;
    readonly messageKey: string;
    readonly retry: Retry;
    readonly severity?: Severity;
    readonly field?: string;
}
export interface Catalogue {
    readonly schemaVersion: 1;
    readonly source: string;
    readonly revision: string;
    readonly definitions: readonly Definition[];
}
export interface Context {
    readonly outcome?: Outcome;
    readonly retrySafe?: boolean;
    readonly correlation?: string;
    readonly cause?: string;
}
export interface Disclosure {
    readonly publicCode?: boolean;
    readonly publicField?: boolean;
    readonly diagnostic?: boolean;
    readonly correlation?: boolean;
}
export interface MessageParameter {
    readonly name: string;
    readonly value: string | number | boolean;
}
export interface MessageReference {
    readonly key: string;
    readonly field?: string;
    readonly parameters?: readonly MessageParameter[];
}
export interface Projection {
    readonly schemaVersion: 1;
    readonly code: string;
    readonly category: Category;
    readonly messageKey: string;
    readonly retry: Retry;
    readonly field?: string;
}
export interface Diagnostic extends Projection {
    readonly source?: string;
    readonly revision?: string;
    readonly outcome: Outcome;
    readonly severity?: Severity;
    readonly correlation?: string;
    readonly cause?: string;
}
export type Resolution = 'recognised' | 'unknown' | 'invalid' | 'incompatible';
export interface Result {
    readonly resolution: Resolution;
    readonly public: Projection;
    readonly diagnostic: Diagnostic;
}
export type DefinitionResolution = {
    readonly resolution: Exclude<Resolution, 'recognised'>;
} | {
    readonly resolution: 'recognised';
    readonly source: string;
    readonly revision: string;
    readonly definition: Definition;
};
export declare function resolveDefinition(inputCode: unknown, catalogue: Catalogue): DefinitionResolution;
/** Parameters are explicitly approved by the caller, never extracted from the raw error. */
export declare function prepareMessageReference(key: unknown, field?: unknown, parameters?: readonly MessageParameter[]): MessageReference;
export declare function classifyError(inputCode: unknown, catalogue: Catalogue, context?: Context): DefinitionResolution & {
    readonly retry: Retry;
    readonly outcome: Outcome;
};
/** Raw input is deliberately opaque. Only an explicitly extracted source code can select a mapping. */
export declare function normaliseError(_raw: unknown, inputCode: unknown, catalogue: Catalogue, context?: Context, disclosure?: Disclosure): Result;
export declare function sanitiseError(raw: unknown, inputCode: unknown, catalogue: Catalogue, context?: Context, disclosure?: Disclosure): Result;
