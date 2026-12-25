import test from 'node:test';
import assert from 'node:assert/strict';
import * as api from '@nuxt-layers/error-normalisation';

const { resolveDefinition, classifyError, qualifyRetryAdvice, normaliseError,
  sanitiseError, prepareMessageReference, formatStandardError, SCHEMA_VERSION, LIMITS } = api;
const S = {inputCode:'STALE',code:'order.stale',category:'conflict',messageKey:'order.stale',retry:'conditional'};
const T = {inputCode:'TIMEOUT',code:'order.timeout',category:'unavailable',messageKey:'order.timeout',retry:'yes',severity:'error'};
const Q = {inputCode:'QTY',code:'order.quantity',category:'invalid',messageKey:'order.quantity',retry:'no',severity:'warning',field:'quantity',correctionMessageKey:'order.quantity.correct'};
const C = {schemaVersion:1,source:'orders',revision:'1',definitions:[S,T,Q]};
const G = {schemaVersion:1,code:'unclassified',category:'unclassified',messageKey:'error.unclassified',retry:'unknown'};
const generic = (resolution='recognised', outcome='unknown') => ({resolution,public:{...G},diagnostic:{...G,outcome}});
const request = (inputCode, context, disclosure) => ({catalogue:C,inputCode,context,disclosure});
const fallback = reason => ({state:'fallback',reason,body:{type:'about:blank',status:500,title:'Internal Server Error'}});
const diag = {schemaVersion:1,code:T.code,category:T.category,messageKey:T.messageKey,retry:'conditional',source:'orders',revision:'1',outcome:'unknown',severity:'error'};
const throwingAccessor = (o,k) => Object.defineProperty(o,k,{get(){throw new Error('getter invoked')},enumerable:true});
const raw = new Proxy({}, { get(){throw new Error('raw read')}, ownKeys(){throw new Error('raw enumerated')}, getOwnPropertyDescriptor(){throw new Error('raw inspected')} });
const allPublic = {publicCode:true,publicField:true,publicCorrection:true,publicParameters:true,publicSource:true,publicOutcome:true};
const allDiagnostic = {diagnostic:true,diagnosticField:true,diagnosticCorrection:true,diagnosticParameters:true,diagnosticCorrelation:true,diagnosticCause:true};
const all = {...allPublic,...allDiagnostic};

test('ARC-002/003, CON-009/012/013: root inventory and frozen limits', () => {
  assert.deepEqual(Object.keys(api).sort(), ['LIMITS','SCHEMA_VERSION','classifyError','formatStandardError','normaliseError','prepareMessageReference','qualifyRetryAdvice','resolveDefinition','sanitiseError'].sort());
  assert.equal(SCHEMA_VERSION,1);
  assert.deepEqual(LIMITS,{token:96,definitions:256,messageParameters:16,resultBytes:16384,problemBytes:65536,title:256,detail:2048,uriReference:2048});
  assert.ok(Object.isFrozen(LIMITS));
  assert.equal('preserveCorrelation' in api,false);
});
test('RES: complete catalogue validation, lookup precedence and copies', () => {
  assert.deepEqual(resolveDefinition('QTY',C),{resolution:'recognised',source:'orders',revision:'1',definition:Q});
  assert.notStrictEqual(resolveDefinition('QTY',C).definition,Q);
  for (const c of [undefined,null,{}, {...C,schemaVersion:0},{...C,schemaVersion:1.5},{...C,schemaVersion:NaN},{...C,schemaVersion:'1'}]) assert.deepEqual(resolveDefinition('QTY',c),{resolution:'invalid'});
  assert.deepEqual(resolveDefinition(null,{...C,schemaVersion:2,definitions:null}),{resolution:'incompatible'});
  for (const input of [undefined,'OTHER']) assert.deepEqual(resolveDefinition(input,C),{resolution:'unknown'});
  for (const input of [null,42,'', 'a b','a\n','__proto__','x'.repeat(97)]) assert.deepEqual(resolveDefinition(input,C),{resolution:'invalid'});
  assert.deepEqual(resolveDefinition('QTY',{...C,definitions:[]}),{resolution:'unknown'});
  for (const c of [{...C,source:'bad source'},{...C,revision:''},{...C,definitions:null},{...C,definitions:Array(1)},{...C,definitions:[Q,Q]},{...C,definitions:[Q,{...Q,inputCode:'NEW',correctionMessageKey:'different'}]},{...C,definitions:[Q,{...T,severity:null}]},{...C,definitions:[Q,{...T,field:'bad field'}]}]) assert.deepEqual(resolveDefinition('QTY',c),{resolution:'invalid'});
  for (const k of Object.keys(Q)) assert.deepEqual(resolveDefinition('QTY',{...C,definitions:[Q,throwingAccessor({...T},k)]}),{resolution:'invalid'});
  assert.deepEqual(resolveDefinition('QTY',{...C,definitions:[Q,{...Q,inputCode:'ALIAS',extra:'ignored'}]}).definition,Q);
  assert.deepEqual(resolveDefinition('ALIAS',{...C,definitions:[Q,{...Q,inputCode:'ALIAS'}]}).definition,{...Q,inputCode:'ALIAS'});
  const ds = Array.from({length:256},(_,i)=>({...Q,inputCode:'I'+i,code:'C'+i}));
  assert.equal(resolveDefinition('I255',{...C,definitions:ds}).resolution,'recognised');
  assert.equal(resolveDefinition('I255',{...C,definitions:[...ds,Q]}).resolution,'invalid');
  assert.equal(resolveDefinition('QTY',{...C,definitions:[Q,throwingAccessor({},'inputCode')]}).resolution,'invalid');
});
test('CLS / RET: exhaustive retry and outcome matrix', () => {
  const outcomes = ['rejected','failed','cancelled','timed_out','uncertain','unknown','not_committed','committed'];
  for (const retry of ['yes','no','conditional','unknown']) for (const outcome of outcomes) for (const retrySafe of [undefined,false,true]) {
    const d={...T,retry}; const context={outcome,retrySafe}; const expected=retry==='yes' && !(retrySafe===true && ['rejected','failed','not_committed'].includes(outcome))?'conditional':retry;
    assert.equal(qualifyRetryAdvice(d,context),expected);
    const r=classifyError('TIMEOUT',{...C,definitions:[d]},context);
    assert.equal(r.outcome,outcome); assert.equal(r.retry,expected); assert.equal(r.definition.retry,retry);
  }
  for (const state of ['unknown','invalid','incompatible']) {
    const c=state==='incompatible'?{...C,schemaVersion:2}:C; const code=state==='invalid'?null:'OTHER';
    assert.deepEqual(classifyError(code,c,{outcome:'uncertain',retrySafe:true}),{resolution:state,outcome:'uncertain',retry:'unknown'});
  }
  assert.equal(qualifyRetryAdvice({...T,retry:'invalid'},{retrySafe:true,outcome:'failed'}),'unknown');
  assert.equal(qualifyRetryAdvice(T,{retrySafe:'true',outcome:'failed'}),'conditional');
  assert.equal(classifyError('TIMEOUT',C,{outcome:'invalid'}).outcome,'unknown');
});
test('V01–V15 / NRM / COR: default denial, exact projections and independent approvals', () => {
  assert.deepEqual(normaliseError(request('STALE')),generic());
  assert.deepEqual(normaliseError(raw,'STALE',C),generic());
  assert.deepEqual(normaliseError(request('STALE',undefined,{publicCode:true})).public,{schemaVersion:1,code:S.code,category:S.category,messageKey:S.messageKey,retry:S.retry});
  assert.deepEqual(normaliseError(request('OTHER',{outcome:'uncertain'},all)),generic('unknown','uncertain'));
  assert.deepEqual(normaliseError(request(undefined)),generic('unknown'));
  assert.deepEqual(normaliseError(request(null)),generic('invalid'));
  assert.deepEqual(resolveDefinition('QTY',{...C,schemaVersion:2}),{resolution:'incompatible'});
  assert.deepEqual(resolveDefinition('QTY',{...C,definitions:[Q,Q]}),{resolution:'invalid'});
  const parameters=[{name:'maximum',value:10}];
  const both=normaliseError(request('QTY',{outcome:'rejected',parameters,correlation:'trace-1',cause:'cause-1'},all));
  assert.deepEqual(both.public,{schemaVersion:1,code:Q.code,category:Q.category,messageKey:Q.messageKey,retry:'no',field:'quantity',correctionMessageKey:Q.correctionMessageKey,parameters,source:'orders',outcome:'rejected'});
  assert.deepEqual(both.diagnostic,{...both.public,revision:'1',severity:'warning',correlation:'trace-1',cause:'cause-1'});
  assert.notStrictEqual(both.public.parameters,both.diagnostic.parameters);
  assert.notStrictEqual(both.public.parameters[0],both.diagnostic.parameters[0]);
  assert.deepEqual(normaliseError(request('QTY',undefined,{publicField:true})).public,G);
  const context={correlation:'trace-1',cause:'cause-1'};
  assert.deepEqual(normaliseError(request('TIMEOUT',context,{diagnostic:true,correlation:true})),{resolution:'recognised',public:G,diagnostic:{...diag,...context}});
  assert.deepEqual(normaliseError(request('TIMEOUT',context,{diagnostic:true,correlation:true,diagnosticCause:false})).diagnostic,{...diag,correlation:'trace-1'});
  assert.deepEqual(normaliseError(request('TIMEOUT',context,{correlation:true})),generic()); // V15
  for (const key of ['diagnosticCorrelation','diagnosticCause']) {
    for (const value of [true,false,undefined,null,'true',0]) {
      const d={diagnostic:true,correlation:true,[key]:value};
      const result=normaliseError(request('TIMEOUT',context,d)).diagnostic;
      assert.equal(key==='diagnosticCorrelation'?'correlation' in result:'cause' in result,value===true);
    }
    const result=normaliseError(request('TIMEOUT',context,throwingAccessor({diagnostic:true,correlation:true},key))).diagnostic;
    assert.equal(key==='diagnosticCorrelation'?'correlation' in result:'cause' in result,false);
  }
  assert.deepEqual(normaliseError(request('TIMEOUT',{correlation:'bad ref',cause:'ok'},{diagnostic:true,diagnosticCorrelation:true,diagnosticCause:true})).diagnostic,{...diag,cause:'ok'});
  assert.deepEqual(normaliseError(request('OTHER',context,all)),generic('unknown'));
  assert.deepEqual(normaliseError({catalogue:{...C,schemaVersion:2},inputCode:'TIMEOUT',context,disclosure:all}),generic('incompatible'));
  assert.deepEqual(normaliseError(request('TIMEOUT',context,Object.create({diagnostic:true,correlation:true}))),generic());
});
test('NRM / STA / SEC: invocation forms, opaque raw, fresh outputs, source authority', () => {
  for (const fn of [normaliseError,sanitiseError]) {
    assert.deepEqual(fn(),generic('invalid'));
    assert.deepEqual(fn(raw,'QTY'),generic('invalid'));
    assert.deepEqual(fn(raw,'QTY',C,{outcome:'failed'},all,raw),fn(request('QTY',{outcome:'failed'},all)));
    assert.deepEqual(fn(request('QTY',{outcome:'failed'},all)),normaliseError(request('QTY',{outcome:'failed'},all)));
    assert.deepEqual(fn(undefined),generic('invalid'));
  }
  const ctx={parameters:[{name:'n',value:1}],correlation:'c',cause:'x'};
  const r1=normaliseError(request('QTY',ctx,all)),r2=normaliseError(request('QTY',ctx,all));
  r1.public.parameters[0].value=3;
  assert.equal(r2.public.parameters[0].value,1);
  assert.equal(ctx.parameters[0].value,1);
  assert.equal(r1.diagnostic.parameters[0].value,1);
  assert.deepEqual(normaliseError(request('QTY')),generic());
  const frozen=Object.freeze({...C,definitions:Object.freeze(C.definitions.map(d=>Object.freeze({...d})))});
  assert.equal(normaliseError({catalogue:frozen,inputCode:'QTY',disclosure:all}).resolution,'recognised');
  const privateCatalogue={...C,source:'other',definitions:[{...Q,code:'other.qty'}]};
  assert.equal(normaliseError({catalogue:privateCatalogue,inputCode:'QTY',disclosure:{publicCode:true}}).public.code,'other.qty');
  assert.deepEqual(normaliseError(request('QTY',throwingAccessor({},'outcome'),throwingAccessor({},'publicCode'))),generic());
});
test('V16–V17 / MSG: independent optional keys and all-or-nothing copied parameters', () => {
  assert.deepEqual(prepareMessageReference('bad key','quantity'),{key:'error.unclassified'});
  assert.deepEqual(prepareMessageReference(Q.messageKey,'quantity',[{name:'unit',value:'two words'}],Q.correctionMessageKey),{key:Q.messageKey,field:'quantity',correctionMessageKey:Q.correctionMessageKey});
  const params=[{name:'a',value:true,private:'never copied'},{name:'b',value:-1},{name:'c',value:'ok'}];
  assert.deepEqual(prepareMessageReference('ok','field',params,'correction'),{key:'ok',field:'field',correctionMessageKey:'correction',parameters:[{name:'a',value:true},{name:'b',value:-1},{name:'c',value:'ok'}]});
  for(const p of [[],null,Array(1),[{name:'a',value:1},{name:'a',value:2}],[{name:'__proto__',value:'ok'}],[{name:'a',value:1.5}],[{name:'a',value:Number.MAX_SAFE_INTEGER+1}],[{name:'a',value:null}],[throwingAccessor({name:'a'},'value')],Array.from({length:17},(_,i)=>({name:'a'+i,value:0}))]) assert.deepEqual(prepareMessageReference('ok',undefined,p),{key:'ok'});
  assert.equal(prepareMessageReference('ok',undefined,Array.from({length:16},(_,i)=>({name:'a'+i,value:0}))).parameters.length,16);
  assert.deepEqual(prepareMessageReference('ok','bad field',undefined,'valid'),{key:'ok',correctionMessageKey:'valid'});
  assert.deepEqual(prepareMessageReference('ok','valid',undefined,'bad field'),{key:'ok',field:'valid'});
});
test('FMT / V18–V21: Problem Details exact allowlist, fallback precedence and boundaries', () => {
  const v=normaliseError(request('QTY',{outcome:'rejected',parameters:[{name:'maximum',value:10}]},allPublic)).public;
  assert.deepEqual(formatStandardError(v,{status:422,title:'Unprocessable Content',private:raw}),{state:'formatted',body:{type:'about:blank',status:422,title:'Unprocessable Content',...v}});
  assert.deepEqual(formatStandardError({...v,private:raw},{status:400,title:'Bad Request',detail:'',instance:'/errors/1'}),{state:'formatted',body:{type:'about:blank',status:400,title:'Bad Request',detail:'',instance:'/errors/1',...v}});
  for(const k of ['revision','severity','correlation','cause']) for(const value of [undefined,null,'secret']) assert.deepEqual(formatStandardError({...v,[k]:value},{status:503,title:'Service Unavailable'}),fallback('invalid-public-view'));
  assert.deepEqual(formatStandardError(diag,{status:503,title:'Service Unavailable'}),fallback('invalid-public-view'));
  for(const status of [399,600,200,400.5,'400',NaN,Infinity]) assert.deepEqual(formatStandardError(G,{status,title:'Bad Request'}),fallback('invalid-response-facts'));
  for(const status of [400,599,503]) assert.equal(formatStandardError(G,{status,title:'Error'}).body.status,status);
  assert.deepEqual(formatStandardError(G,{status:400,title:'Bad Request',instance:'javascript:alert(1)'}),fallback('invalid-response-facts'));
  for(const k of ['schemaVersion','code','category','messageKey','retry','field','correctionMessageKey','source','outcome','parameters']) {
    assert.deepEqual(formatStandardError({...G,[k]:null},{status:200,title:''}),fallback('invalid-public-view'));
    assert.deepEqual(formatStandardError(throwingAccessor({...G},k),{status:400,title:'Bad Request'}),fallback('invalid-public-view'));
  }
  assert.deepEqual(formatStandardError(G,throwingAccessor({status:400,title:'Error'},'detail')),fallback('invalid-response-facts'));
  for(const title of ['', 'x'.repeat(257),'a\n','a\t','\u007f','\u009f','\ud800','\udc00']) assert.deepEqual(formatStandardError(G,{status:400,title}),fallback('invalid-response-facts'));
  for(const title of ['x','x'.repeat(256),'\u{1F600}']) assert.equal(formatStandardError(G,{status:400,title}).state,'formatted');
  for(const detail of ['','x'.repeat(2048),'\u{1F600}']) assert.equal(formatStandardError(G,{status:400,title:'Error',detail}).state,'formatted');
  for(const detail of ['x'.repeat(2049),'\u0000','\ud800']) assert.deepEqual(formatStandardError(G,{status:400,title:'Error',detail}),fallback('invalid-response-facts'));
  for(const type of ['https://example.com/problems/invalid','HTTP://example.com/problem','urn:example:invalid-request','/problems/invalid','about:blank','relative?x=1#part','?x=1','#part','https://[::1]:8080/a','x'.repeat(2048)]) assert.equal(formatStandardError(G,{status:400,title:'Error',type}).state,'formatted',type);
  for(const type of ['', 'x'.repeat(2049),'javascript:alert(1)','data:text/plain,error','//example.com/problem','https://user:password@example.com','https:///','/problem%ZZ','/x%00','/x%7F','/x%C2%9F','/x%1f','http://','https://[bad]','http://a:word','/x#x#y','/bad space','/bad[bracket]','a:b','urn::x','urn:x:']) assert.deepEqual(formatStandardError(G,{status:400,title:'Error',type}),fallback('invalid-response-facts'),type);
  assert.deepEqual(formatStandardError(G,{status:400,title:'Error',instance:'about:blank'}),fallback('invalid-response-facts'));
  assert.equal(formatStandardError(v,{status:503,title:'Error'}).body.outcome,'rejected');
});
