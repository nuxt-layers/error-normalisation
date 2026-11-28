import {test} from 'node:test';
import assert from 'node:assert/strict';
import {normaliseError,resolveDefinition} from '../src/index.ts';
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
