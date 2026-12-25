export const SCHEMA_VERSION = 1 as const;
export const LIMITS = Object.freeze({ token: 96, definitions: 256, messageParameters: 16, resultBytes: 16384, problemBytes: 65536, title: 256, detail: 2048, uriReference: 2048 } as const);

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

const categories = Object.freeze(['invalid','unauthenticated','forbidden','not_found','conflict','throttled','unavailable','internal','unclassified'] as const);
const retries = Object.freeze(['yes','no','conditional','unknown'] as const);
const outcomes = Object.freeze(['rejected','failed','cancelled','timed_out','uncertain','unknown','not_committed','committed'] as const);
const severities = Object.freeze(['info','warning','error','critical'] as const);
const accessor = Symbol('accessor');

function member<T extends string>(values: readonly T[], value: unknown): value is T {
  return typeof value === 'string' && (values as readonly string[]).includes(value);
}
function token(value: unknown): value is string {
  return typeof value === 'string' && value.length <= LIMITS.token && /^[A-Za-z0-9][A-Za-z0-9_.:-]*(?![\s\S])/.test(value);
}
function record(value: unknown): value is object {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}
// Read only fixed own descriptors. Accessors cannot establish facts or be copied.
function descriptor(value: unknown, key: PropertyKey): PropertyDescriptor | undefined {
  return typeof value === 'object' && value !== null ? Object.getOwnPropertyDescriptor(value,key) : undefined;
}
function strictOwn(value: unknown, key: PropertyKey): unknown {
  const d = descriptor(value,key);
  return d === undefined ? undefined : 'value' in d ? d.value : accessor;
}
function own(value: unknown, key: PropertyKey): unknown {
  const d = descriptor(value,key);
  return d && 'value' in d ? d.value : undefined;
}
function approved(value: unknown, key: keyof Disclosure): boolean {
  return own(value,key) === true;
}
function boundedLength(value: unknown, min: number, max: number): number | undefined {
  if (!Array.isArray(value)) return undefined;
  const length = strictOwn(value,'length');
  return typeof length === 'number' && Number.isSafeInteger(length) && length >= min && length <= max ? length : undefined;
}
function definition(value: unknown): Definition | undefined {
  if (!record(value)) return undefined;
  const inputCode = strictOwn(value,'inputCode'), code = strictOwn(value,'code'),
    category = strictOwn(value,'category'), messageKey = strictOwn(value,'messageKey'),
    retry = strictOwn(value,'retry'), severity = strictOwn(value,'severity'),
    field = strictOwn(value,'field'), correctionMessageKey = strictOwn(value,'correctionMessageKey');
  if (!token(inputCode) || !token(code) || !member(categories,category) || !token(messageKey) || !member(retries,retry)
    || (severity !== undefined && !member(severities,severity))
    || (field !== undefined && !token(field))
    || (correctionMessageKey !== undefined && !token(correctionMessageKey))) return undefined;
  return {inputCode,code,category,messageKey,retry,
    ...(severity === undefined ? {} : {severity}),
    ...(field === undefined ? {} : {field}),
    ...(correctionMessageKey === undefined ? {} : {correctionMessageKey})};
}
function equalMeaning(a: Definition,b: Definition): boolean {
  return a.category===b.category && a.messageKey===b.messageKey && a.retry===b.retry
    && a.severity===b.severity && a.field===b.field && a.correctionMessageKey===b.correctionMessageKey;
}
export function resolveDefinition(inputCode: unknown, catalogue: Catalogue): DefinitionResolution {
  try {
    if (!record(catalogue)) return {resolution:'invalid'};
    const version = strictOwn(catalogue,'schemaVersion');
    if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 1) return {resolution:'invalid'};
    if (version !== SCHEMA_VERSION) return {resolution:'incompatible'};
    const source = strictOwn(catalogue,'source'), revision = strictOwn(catalogue,'revision'), entries = strictOwn(catalogue,'definitions');
    const length = boundedLength(entries,0,LIMITS.definitions);
    if (!token(source) || !token(revision) || length === undefined) return {resolution:'invalid'};
    const seen = new Set<string>(), meanings = new Map<string,Definition>();
    let match: Definition | undefined;
    for (let i=0;i<length;i++) {
      const item = definition(strictOwn(entries,String(i)));
      if (!item || seen.has(item.inputCode)) return {resolution:'invalid'};
      seen.add(item.inputCode);
      const previous = meanings.get(item.code);
      if (previous && !equalMeaning(previous,item)) return {resolution:'invalid'};
      meanings.set(item.code,item);
      if (item.inputCode === inputCode) match = item;
    }
    if (!token(inputCode)) return {resolution:inputCode===undefined?'unknown':'invalid'};
    return match ? {resolution:'recognised',source,revision,definition:match} : {resolution:'unknown'};
  } catch { return {resolution:'invalid'}; }
}
function sourceOutcome(context: unknown): Outcome {
  const value = own(context,'outcome');
  return member(outcomes,value) ? value : 'unknown';
}
function retryFor(d: Definition,context: unknown,outcome: Outcome): Retry {
  return d.retry === 'yes' && !(own(context,'retrySafe') === true &&
    (outcome === 'rejected' || outcome === 'failed' || outcome === 'not_committed')) ? 'conditional' : d.retry;
}
export function qualifyRetryAdvice(value: Definition,context?: Context): Retry {
  try {
    const d = definition(value);
    return d ? retryFor(d,context,sourceOutcome(context)) : 'unknown';
  } catch { return 'unknown'; }
}
export function classifyError(inputCode: unknown,catalogue: Catalogue,context?: Context): Classification {
  let outcome: Outcome = 'unknown';
  try {
    outcome = sourceOutcome(context);
    const resolved = resolveDefinition(inputCode,catalogue);
    return {...resolved,outcome,retry:resolved.resolution==='recognised'?retryFor(resolved.definition,context,outcome):'unknown'};
  } catch { return {resolution:'invalid',retry:'unknown',outcome}; }
}
function copyParameters(value: unknown): MessageParameter[] | undefined {
  const length = boundedLength(value,1,LIMITS.messageParameters);
  if (length===undefined) return undefined;
  const seen = new Set<string>(), result: MessageParameter[] = [];
  for (let i=0;i<length;i++) {
    const item = strictOwn(value,String(i));
    if (!record(item)) return undefined;
    const name = strictOwn(item,'name'), entry = strictOwn(item,'value');
    if (!token(name) || seen.has(name) || !(token(entry) || typeof entry==='boolean' || (typeof entry==='number' && Number.isSafeInteger(entry)))) return undefined;
    seen.add(name);
    result.push({name,value:entry});
  }
  return result;
}
export function prepareMessageReference(key: unknown,field?: unknown,parameters?: readonly MessageParameter[],correctionMessageKey?: unknown): MessageReference {
  if (!token(key)) return {key:'error.unclassified'};
  const base = {key,...(token(field)?{field}:{}),...(token(correctionMessageKey)?{correctionMessageKey}:{})};
  try {
    const copied = copyParameters(parameters);
    return copied ? {...base,parameters:copied} : base;
  } catch { return base; }
}
function genericProjection(): Projection {
  return {schemaVersion:SCHEMA_VERSION,code:'unclassified',category:'unclassified',messageKey:'error.unclassified',retry:'unknown'};
}
function genericResult(resolution: Resolution,outcome: Outcome): Result {
  return {resolution,public:genericProjection(),diagnostic:{...genericProjection(),outcome}};
}
function mappedProjection(d: Definition,retry: Retry): Projection {
  return {schemaVersion:SCHEMA_VERSION,code:d.code,category:d.category,messageKey:d.messageKey,retry};
}
function permittedFields(d: Definition,context: unknown,disclosure: unknown,view: 'public'|'diagnostic'): Partial<Projection> {
  const fieldKey = view==='public'?'publicField':'diagnosticField';
  const correctionKey = view==='public'?'publicCorrection':'diagnosticCorrection';
  const parameterKey = view==='public'?'publicParameters':'diagnosticParameters';
  const parameters = approved(disclosure,parameterKey) ? copyParameters(own(context,'parameters')) : undefined;
  return {...(approved(disclosure,fieldKey) && d.field!==undefined ? {field:d.field}:{}),
    ...(approved(disclosure,correctionKey) && d.correctionMessageKey!==undefined ? {correctionMessageKey:d.correctionMessageKey}:{}),
    ...(parameters===undefined?{}:{parameters})};
}
// Private projection, invoked only from the recognised, diagnostic-authorised normalisation path.
function preserveCorrelation(context: unknown, disclosure: unknown): Pick<Diagnostic,'correlation'|'cause'> {
  if (!approved(disclosure,'diagnostic')) return {};
  const allowed = (key: 'diagnosticCorrelation'|'diagnosticCause'): boolean => {
    const choice = descriptor(disclosure,key);
    return choice===undefined ? approved(disclosure,'correlation') : 'value' in choice && choice.value===true;
  };
  const correlation = allowed('diagnosticCorrelation') ? own(context,'correlation') : undefined;
  const cause = allowed('diagnosticCause') ? own(context,'cause') : undefined;
  return {...(token(correlation)?{correlation}:{}),...(token(cause)?{cause}:{})};
}
function normaliseArguments(args: IArguments): Result {
  let outcome: Outcome = 'unknown';
  try {
    if (args.length!==1 && args.length<3) return genericResult('invalid',outcome);
    let catalogue: unknown, inputCode: unknown, context: unknown, disclosure: unknown;
    if (args.length===1) {
      const request: unknown=args[0];
      if (!record(request)) return genericResult('invalid',outcome);
      context=own(request,'context'); disclosure=own(request,'disclosure');
      catalogue=strictOwn(request,'catalogue'); inputCode=strictOwn(request,'inputCode');
    } else {
      // The legacy raw argument is never read, even for hostile or cyclic values.
      inputCode=args[1]; catalogue=args[2]; context=args[3]; disclosure=args[4];
    }
    outcome=sourceOutcome(context);
    const found=resolveDefinition(inputCode,catalogue as Catalogue);
    if (found.resolution!=='recognised') return genericResult(found.resolution,outcome);
    const {definition:d,source,revision}=found;
    const retry=retryFor(d,context,outcome);
    const publicView: Projection = approved(disclosure,'publicCode')
      ? {...mappedProjection(d,retry),...permittedFields(d,context,disclosure,'public'),
        ...(approved(disclosure,'publicSource')?{source}:{}),
        ...(approved(disclosure,'publicOutcome')?{outcome}:{})}
      : genericProjection();
    const diagnostic: Diagnostic = approved(disclosure,'diagnostic')
      ? {...mappedProjection(d,retry),source,revision,outcome,
        ...(d.severity===undefined?{}:{severity:d.severity}),
        ...permittedFields(d,context,disclosure,'diagnostic'),...preserveCorrelation(context,disclosure)}
      : {...genericProjection(),outcome};
    return {resolution:'recognised',public:publicView,diagnostic};
  } catch { return genericResult('invalid',outcome); }
}
export function normaliseError(request: NormaliseRequest): Result;
export function normaliseError(raw: unknown,inputCode: unknown,catalogue: Catalogue,context?: Context,disclosure?: Disclosure): Result;
export function normaliseError(_requestOrRaw?: unknown,_inputCode?: unknown,_catalogue?: Catalogue,_context?: Context,_disclosure?: Disclosure): Result {
  return normaliseArguments(arguments);
}
export function sanitiseError(request: NormaliseRequest): Result;
export function sanitiseError(raw: unknown,inputCode: unknown,catalogue: Catalogue,context?: Context,disclosure?: Disclosure): Result;
export function sanitiseError(_requestOrRaw?: unknown,_inputCode?: unknown,_catalogue?: Catalogue,_context?: Context,_disclosure?: Disclosure): Result {
  return normaliseArguments(arguments);
}
function validatedProjection(value: unknown): Projection | undefined {
  if (!record(value)) return undefined;
  for (const key of ['revision','severity','correlation','cause']) if (descriptor(value,key)!==undefined) return undefined;
  const schemaVersion=strictOwn(value,'schemaVersion'), code=strictOwn(value,'code'), category=strictOwn(value,'category'),
    messageKey=strictOwn(value,'messageKey'), retry=strictOwn(value,'retry'), field=strictOwn(value,'field'),
    correctionMessageKey=strictOwn(value,'correctionMessageKey'), source=strictOwn(value,'source'),
    outcome=strictOwn(value,'outcome'), parameters=strictOwn(value,'parameters');
  if (schemaVersion!==SCHEMA_VERSION || !token(code) || !member(categories,category) || !token(messageKey) || !member(retries,retry)
    || (field!==undefined && !token(field)) || (correctionMessageKey!==undefined && !token(correctionMessageKey))
    || (source!==undefined && !token(source)) || (outcome!==undefined && !member(outcomes,outcome))) return undefined;
  const copied=parameters===undefined?undefined:copyParameters(parameters);
  if (parameters!==undefined && copied===undefined) return undefined;
  return {schemaVersion,code,category,messageKey,retry,
    ...(field===undefined?{}:{field}),...(correctionMessageKey===undefined?{}:{correctionMessageKey}),
    ...(copied===undefined?{}:{parameters:copied}),...(source===undefined?{}:{source}),...(outcome===undefined?{}:{outcome})};
}
function plainText(value: unknown,min: number,max: number): value is string {
  if (typeof value!=='string' || value.length<min || value.length>max) return false;
  for (let i=0;i<value.length;i++) {
    const c=value.charCodeAt(i);
    if (c<=0x1f || (c>=0x7f && c<=0x9f)) return false;
    if (c>=0xd800 && c<=0xdbff) {
      if (++i>=value.length) return false;
      const low=value.charCodeAt(i); if (low<0xdc00 || low>0xdfff) return false;
    } else if (c>=0xdc00 && c<=0xdfff) return false;
  }
  return true;
}
// RFC 3986 character classes. Validate syntax without resolving or using WHATWG URL
// (which normalises some invalid inputs and has different host semantics).
const pathChars = /^[A-Za-z0-9._~!$&'()*+,;=:@%/-]*$/;
const queryChars = /^[A-Za-z0-9._~!$&'()*+,;=:@%/?-]*$/;
const regNameChars = /^[A-Za-z0-9._~!$&'()*+,;=%-]+$/;
function ipv4(value:string):boolean {
  const parts=value.split('.');
  return parts.length===4 && parts.every(x=>/^(?:0|[1-9][0-9]{0,2})$/.test(x) && Number(x)<=255);
}
function ipLiteral(value:string):boolean {
  if (/^[vV][0-9A-Fa-f]+\.[A-Za-z0-9._~!$&'()*+,;=:-]+$/.test(value)) return true;
  const parts=value.split('::');
  if (parts.length>2) return false;
  const left=parts[0]===''?[]:parts[0].split(':');
  const right=parts.length===2 && parts[1]!==''?parts[1].split(':'):[];
  const segments=[...left,...right]; let count=0;
  for (let i=0;i<segments.length;i++) {
    const segment=segments[i];
    if (segment.includes('.')) {
      if (i!==segments.length-1 || !ipv4(segment) || (parts.length===2 && right.length===0)) return false;
      count+=2;
    } else {
      if (!/^[0-9A-Fa-f]{1,4}$/.test(segment)) return false;
      count++;
    }
  }
  return parts.length===2?count<8:count===8;
}
function authority(value:string):boolean {
  if (!value || value.includes('@')) return false;
  if (value.startsWith('[')) {
    const match=/^\[([^\]]+)\](?::([0-9]*))?$/.exec(value);
    return match!==null && ipLiteral(match[1]);
  }
  const match=/^([^:]+)(?::([0-9]*))?$/.exec(value);
  return match!==null && regNameChars.test(match[1]);
}
function uriReference(value:unknown,isType:boolean):value is string {
  if (typeof value!=='string' || value.length<1 || value.length>LIMITS.uriReference
      || /[^\x21-\x7e]/.test(value) || /%(?![0-9A-Fa-f]{2})/.test(value) || /%(?:0[0-9a-f]|1[0-9a-f]|7f)|%c2%(?:8[0-9a-f]|9[0-9a-f])/i.test(value)) return false;
  if (value==='about:blank') return isType;
  const hash=value.indexOf('#'), beforeHash=hash<0?value:value.slice(0,hash);
  if (hash>=0 && !queryChars.test(value.slice(hash+1))) return false;
  const question=beforeHash.indexOf('?'), main=question<0?beforeHash:beforeHash.slice(0,question);
  if (question>=0 && !queryChars.test(beforeHash.slice(question+1))) return false;
  const scheme=/^([A-Za-z][A-Za-z0-9+.-]*):/.exec(main);
  if (scheme) {
    const name=scheme[1].toLowerCase(), rest=main.slice(scheme[0].length);
    if (name==='http' || name==='https') {
      if (!rest.startsWith('//')) return false;
      const after=rest.slice(2), slash=after.indexOf('/');
      return authority(slash<0?after:after.slice(0,slash)) && (slash<0 || pathChars.test(after.slice(slash)));
    }
    if (name==='urn') {
      const colon=rest.indexOf(':');
      return colon>0 && /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/.test(rest.slice(0,colon))
        && rest.length>colon+1 && pathChars.test(rest.slice(colon+1));
    }
    return false;
  }
  return !main.startsWith('//') && !main.split('/',1)[0].includes(':') && pathChars.test(main);
}
function validatedResponse(value:unknown): (ResponseFacts & {type:string}) | undefined {
  if (!record(value)) return undefined;
  const status=strictOwn(value,'status'), title=strictOwn(value,'title'), type=strictOwn(value,'type'),
    detail=strictOwn(value,'detail'), instance=strictOwn(value,'instance');
  if (typeof status!=='number' || !Number.isInteger(status) || status<400 || status>599
    || !plainText(title,1,LIMITS.title) || (detail!==undefined && !plainText(detail,0,LIMITS.detail))
    || (type!==undefined && !uriReference(type,true)) || (instance!==undefined && !uriReference(instance,false))) return undefined;
  return {status,title,type:type===undefined?'about:blank':type,
    ...(detail===undefined?{}:{detail}),...(instance===undefined?{}:{instance})};
}
function formatFallback(reason:Extract<FormatResult,{state:'fallback'}>['reason']):FormatResult {
  return {state:'fallback',reason,body:{type:'about:blank',status:500,title:'Internal Server Error'}};
}
export function formatStandardError(view:Projection,response:ResponseFacts):FormatResult {
  let projection:Projection|undefined;
  try { projection=validatedProjection(view); } catch { return formatFallback('invalid-public-view'); }
  if (!projection) return formatFallback('invalid-public-view');
  let facts:(ResponseFacts & {type:string})|undefined;
  try { facts=validatedResponse(response); } catch { return formatFallback('invalid-response-facts'); }
  if (!facts) return formatFallback('invalid-response-facts');
  try { return {state:'formatted',body:{...facts,...projection}}; }
  catch { return formatFallback('projection-failed'); }
}
