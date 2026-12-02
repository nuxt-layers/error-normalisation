export const SCHEMA_VERSION = 1;
export const LIMITS = Object.freeze({ token: 96, definitions: 256, messageParameters: 16 });
const categories = ['invalid', 'unauthenticated', 'forbidden', 'not_found', 'conflict', 'throttled', 'unavailable', 'internal', 'unclassified'];
const retries = ['yes', 'no', 'conditional', 'unknown'];
const outcomes = ['rejected', 'failed', 'cancelled', 'timed_out', 'uncertain', 'unknown', 'not_committed', 'committed'];
const severities = ['info', 'warning', 'error', 'critical'];
function member(values, value) {
    return typeof value === 'string' && values.includes(value);
}
function token(value) {
    return typeof value === 'string' && value.length <= LIMITS.token && /^[A-Za-z0-9][A-Za-z0-9_.:-]*(?![\s\S])/.test(value);
}
// Only own data properties of trusted policy objects are read; never inspect raw exceptions.
function own(value, key) {
    if (typeof value !== 'object' || value === null)
        return undefined;
    const d = Object.getOwnPropertyDescriptor(value, key);
    return d && 'value' in d ? d.value : undefined;
}
function definition(value) {
    const inputCode = own(value, 'inputCode'), code = own(value, 'code'), category = own(value, 'category'), messageKey = own(value, 'messageKey'), retry = own(value, 'retry'), severity = own(value, 'severity'), field = own(value, 'field');
    if (!token(inputCode) || !token(code) || !member(categories, category) || !token(messageKey) || !member(retries, retry) || (severity !== undefined && !member(severities, severity)) || (field !== undefined && !token(field)))
        return undefined;
    return { inputCode, code, category, messageKey, retry, ...(severity === undefined ? {} : { severity }), ...(field === undefined ? {} : { field }) };
}
export function resolveDefinition(inputCode, catalogue) {
    try {
        const version = own(catalogue, 'schemaVersion');
        if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1)
            return { resolution: 'invalid' };
        if (version !== SCHEMA_VERSION)
            return { resolution: 'incompatible' };
        const source = own(catalogue, 'source'), revision = own(catalogue, 'revision'), entries = own(catalogue, 'definitions');
        if (!token(source) || !token(revision) || !Array.isArray(entries))
            return { resolution: 'invalid' };
        const length = own(entries, 'length');
        if (typeof length !== 'number' || !Number.isSafeInteger(length) || length < 0 || length > LIMITS.definitions)
            return { resolution: 'invalid' };
        const seen = new Set();
        const meanings = new Map();
        let match;
        for (let i = 0; i < length; i++) {
            const entry = definition(own(entries, String(i)));
            if (!entry || seen.has(entry.inputCode))
                return { resolution: 'invalid' };
            seen.add(entry.inputCode);
            const previous = meanings.get(entry.code);
            if (previous && (previous.category !== entry.category || previous.messageKey !== entry.messageKey || previous.retry !== entry.retry || previous.severity !== entry.severity || previous.field !== entry.field))
                return { resolution: 'invalid' };
            meanings.set(entry.code, entry);
            if (entry.inputCode === inputCode)
                match = entry;
        }
        if (!token(inputCode))
            return { resolution: inputCode === undefined ? 'unknown' : 'invalid' };
        return match ? { resolution: 'recognised', source, revision, definition: match } : { resolution: 'unknown' };
    }
    catch {
        return { resolution: 'invalid' };
    }
}
/** Parameters are explicitly approved by the caller, never extracted from the raw error. */
export function prepareMessageReference(key, field, parameters) {
    if (!token(key))
        return { key: 'error.unclassified' };
    const base = { key, ...(token(field) ? { field } : {}) };
    if (parameters === undefined)
        return base;
    try {
        if (!Array.isArray(parameters))
            return base;
        const length = own(parameters, 'length');
        if (typeof length !== 'number' || !Number.isSafeInteger(length) || length < 1 || length > LIMITS.messageParameters)
            return base;
        const approved = [];
        const seen = new Set();
        for (let i = 0; i < length; i++) {
            const entry = own(parameters, String(i));
            const name = own(entry, 'name'), value = own(entry, 'value');
            if (!token(name) || seen.has(name) || !(token(value) || typeof value === 'boolean' || (typeof value === 'number' && Number.isSafeInteger(value))))
                return base;
            seen.add(name);
            approved.push({ name, value });
        }
        return { ...base, parameters: approved };
    }
    catch {
        return base;
    }
}
function fallback() {
    return { schemaVersion: 1, code: 'unclassified', category: 'unclassified', messageKey: 'error.unclassified', retry: 'unknown' };
}
export function classifyError(inputCode, catalogue, context = {}) {
    const resolved = resolveDefinition(inputCode, catalogue);
    try {
        const supplied = own(context, 'outcome');
        const outcome = member(outcomes, supplied) ? supplied : 'unknown';
        let retry = resolved.resolution === 'recognised' ? resolved.definition.retry : 'unknown';
        if (retry === 'yes' && (own(context, 'retrySafe') !== true || !['rejected', 'failed', 'not_committed'].includes(outcome)))
            retry = 'conditional';
        return { ...resolved, retry, outcome };
    }
    catch {
        return { resolution: 'invalid', retry: 'unknown', outcome: 'unknown' };
    }
}
/** Raw input is deliberately opaque. Only an explicitly extracted source code can select a mapping. */
export function normaliseError(_raw, inputCode, catalogue, context = {}, disclosure = {}) {
    const classified = classifyError(inputCode, catalogue, context);
    const safe = fallback();
    const base = { ...safe, outcome: classified.outcome };
    if (classified.resolution !== 'recognised')
        return { resolution: classified.resolution, public: safe, diagnostic: base };
    try {
        const { definition: d, source, revision, retry, outcome } = classified;
        const projection = { schemaVersion: 1, code: d.code, category: d.category, messageKey: d.messageKey, retry };
        const publicView = own(disclosure, 'publicCode') === true ? { ...projection, ...(own(disclosure, 'publicField') === true && d.field ? { field: d.field } : {}) } : safe;
        const correlation = own(context, 'correlation'), cause = own(context, 'cause');
        const diagnostic = own(disclosure, 'diagnostic') === true ? { ...projection, source, revision, outcome, ...(d.severity ? { severity: d.severity } : {}), ...(own(disclosure, 'correlation') === true && token(correlation) ? { correlation } : {}), ...(own(disclosure, 'correlation') === true && token(cause) ? { cause } : {}) } : base;
        return { resolution: 'recognised', public: publicView, diagnostic };
    }
    catch {
        return { resolution: 'invalid', public: safe, diagnostic: base };
    }
}
export function sanitiseError(raw, inputCode, catalogue, context = {}, disclosure = {}) {
    return normaliseError(raw, inputCode, catalogue, context, disclosure);
}
