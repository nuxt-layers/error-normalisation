import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normaliseError,resolveDefinition} from '@nuxt-layers/error-normalisation';
const catalogue = {schemaVersion:1,source:'payment',revision:'1',definitions:[{inputCode:'TIMEOUT',code:'payment.timeout',category:'unavailable',messageKey:'payment.timeout',retry:'yes'}]};
test('opaque hostile input and uncertain outcome',()=>{
  const raw = new Proxy({}, {get(){throw Error('read')},ownKeys(){throw Error('enumerated')},getOwnPropertyDescriptor(){throw Error('inspected')}});
  const result = normaliseError(raw,'TIMEOUT',catalogue,{outcome:'uncertain',retrySafe:true},{publicCode:true,diagnostic:true});
  assert.equal(result.public.retry,'conditional');
  assert.equal(result.diagnostic.outcome,'uncertain');
});
test('default disclosure and unknown mapping',()=>{
  assert.equal(normaliseError(Error('secret'),'TIMEOUT',catalogue).public.code,'unclassified');
  assert.equal(normaliseError(null,'OTHER',catalogue).resolution,'unknown');
  assert.equal(resolveDefinition('TIMEOUT',{...catalogue,schemaVersion:2}).resolution,'incompatible');
});
test('catalogue accessors not executed',()=>{
  let called=false;
  const entry={...catalogue.definitions[0],get code(){called=true;return 'secret'}};
  assert.equal(resolveDefinition('TIMEOUT',{...catalogue,definitions:[entry]}).resolution,'invalid');
  assert.equal(called,false);
});
test('duplicate mappings rejected',()=>{
  assert.equal(resolveDefinition('TIMEOUT',{...catalogue,definitions:[...catalogue.definitions,...catalogue.definitions]}).resolution,'invalid');
});
test('correlation explicitly authorised',()=>{
  const ctx={correlation:'trace-123',cause:'cause-1'};
  assert.equal(normaliseError(null,'TIMEOUT',catalogue,ctx,{diagnostic:true}).diagnostic.correlation,undefined);
  assert.equal(normaliseError(null,'TIMEOUT',catalogue,ctx,{diagnostic:true,correlation:true}).diagnostic.correlation,'trace-123');
});

test('all public operations consume only the package root', async () => {
  const { classifyError, sanitiseError, prepareMessageReference, SCHEMA_VERSION, LIMITS } = await import('@nuxt-layers/error-normalisation');
  assert.equal(SCHEMA_VERSION, 1);
  assert.equal(LIMITS.definitions, 256);
  assert.equal(classifyError('TIMEOUT',catalogue,{outcome:'timed_out',retrySafe:true}).retry,'conditional');
  assert.deepEqual(sanitiseError(null,'TIMEOUT',catalogue),normaliseError(null,'TIMEOUT',catalogue));
  assert.deepEqual(prepareMessageReference('order.invalid','quantity'),{key:'order.invalid',field:'quantity'});
  assert.deepEqual(prepareMessageReference('invalid key','quantity'),{key:'error.unclassified'});
});
test('reject malformed tokens, versions, sizes and contradictory aliases', () => {
  for (const schemaVersion of [NaN, Infinity, 0, -1, 1.5, '1']) {
    assert.equal(resolveDefinition('TIMEOUT',{...catalogue,schemaVersion}).resolution,'invalid');
  }
  for (const inputCode of ['TIMEOUT\n','TIMEOUT\r','A'.repeat(97),{},null]) {
    assert.equal(resolveDefinition(inputCode,catalogue).resolution,'invalid');
  }
  const original = catalogue.definitions[0];
  assert.equal(resolveDefinition('TIMEOUT',{...catalogue,definitions:[original,{...original,inputCode:'OTHER',category:'conflict'}]}).resolution,'invalid');
  assert.equal(resolveDefinition('OTHER',{...catalogue,definitions:[original,{...original,inputCode:'OTHER'}]}).resolution,'recognised');
  assert.equal(resolveDefinition('TIMEOUT',{...catalogue,definitions:Array(257).fill(original)}).resolution,'invalid');
  assert.equal(resolveDefinition('TIMEOUT',{...catalogue,definitions:[original,,]}).resolution,'invalid');
});
test('public and technical outputs have independently controlled disclosure', () => {
  const source = {schemaVersion:1,source:'orders',revision:'2',definitions:[{inputCode:'MISSING',code:'order.missing',category:'not_found',messageKey:'order.missing',field:'orderId',severity:'warning',retry:'no'}]};
  const context = {outcome:'rejected',correlation:'trace-1',cause:'cause-1'};
  const raw = new Error('secret credential');
  raw.cause = raw;
  const hidden = normaliseError(raw,'MISSING',source,context,{diagnostic:true,correlation:true});
  assert.deepEqual(hidden.public,{schemaVersion:1,code:'unclassified',category:'unclassified',messageKey:'error.unclassified',retry:'unknown'});
  assert.equal(hidden.diagnostic.source,'orders');
  assert.equal(hidden.diagnostic.correlation,'trace-1');
  assert.equal(JSON.stringify(hidden).includes('secret credential'),false);
  const visible = normaliseError(raw,'MISSING',source,context,{publicCode:true,publicField:true});
  assert.equal(visible.public.field,'orderId');
  assert.equal(visible.diagnostic.source,undefined);
  assert.equal(visible.diagnostic.correlation,undefined);
  assert.deepEqual(normaliseError(raw,'MISSING',source,context,{publicCode:true,publicField:true}),visible);
});
test('unconditional retry requires explicit source qualification', () => {
  for (const outcome of ['cancelled','timed_out','uncertain','unknown','committed']) {
    assert.equal(normaliseError(null,'TIMEOUT',catalogue,{outcome,retrySafe:true},{publicCode:true}).public.retry,'conditional');
  }
  for (const outcome of ['rejected','failed','not_committed']) {
    assert.equal(normaliseError(null,'TIMEOUT',catalogue,{outcome},{publicCode:true}).public.retry,'conditional');
    assert.equal(normaliseError(null,'TIMEOUT',catalogue,{outcome,retrySafe:true},{publicCode:true}).public.retry,'yes');
  }
  assert.equal(normaliseError(null,'OTHER',catalogue,{outcome:'uncertain',retrySafe:true},{publicCode:true}).public.retry,'unknown');
});

test('message parameters are bounded, explicitly approved and never execute accessors', async () => {
  const { prepareMessageReference } = await import('@nuxt-layers/error-normalisation');
  const parameters = [{name:'minimum',value:1},{name:'unit',value:'items'},{name:'required',value:true}];
  assert.deepEqual(prepareMessageReference('order.invalid','quantity',parameters),{key:'order.invalid',field:'quantity',parameters});
  let touched = false;
  const hostile = [{name:'private',get value(){touched=true;return 'secret'}}];
  for (const input of [hostile,[{name:'text',value:'secret text'}],[{name:'n',value:Infinity}],[parameters[0],parameters[0]],Array(17).fill(parameters[0])]) {
    assert.deepEqual(prepareMessageReference('order.invalid','quantity',input),{key:'order.invalid',field:'quantity'});
  }
  assert.equal(touched,false);
});
