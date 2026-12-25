import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
test('all 252 normative assertion IDs have exactly one primary verification route',()=>{
  const specification=read('../docs/test-specification.md');
  const ids=[...specification.matchAll(/^\| ([A-Z]{3,4}-\d{3}) \|/gm)].map(x=>x[1]).sort();
  const entries=JSON.parse(read('acceptance/assertion-inventory.json'));
  assert.equal(ids.length,252);
  assert.equal(new Set(ids).size,252);
  assert.deepEqual(entries.map(x=>x.id).sort(),ids);
  const local=read('requirements.test.mjs'), external=read('acceptance/evidence.test.mjs');
  for(const {id,method,file} of entries){
    assert.ok(['local','external-evidence'].includes(method));
    assert.equal(file,method==='local'?'tests/requirements.test.mjs':'tests/acceptance/evidence.test.mjs');
    assert.ok((method==='local'?local:external).includes("'"+id+"'"),id+' missing from expected suite');
  }
});
