import test from 'node:test';
import assert from 'node:assert/strict';
import { performance } from 'node:perf_hooks';
import { normaliseError, formatStandardError, LIMITS } from '@nuxt-layers/error-normalisation';

const definitions=Array.from({length:LIMITS.definitions},(_,i)=>({
  inputCode:'input'+i,code:'source.code'+i,category:'internal',messageKey:'source.message'+i,
  retry:'yes',severity:'error',field:'quantity',correctionMessageKey:'source.correct'
}));
const catalogue={schemaVersion:1,source:'source',revision:'1',definitions};
const context={outcome:'failed',retrySafe:true,correlation:'trace',cause:'cause',
  parameters:Array.from({length:LIMITS.messageParameters},(_,i)=>({name:'name'+i,value:'v'.repeat(96)}))};
const disclosure={publicCode:true,publicField:true,publicCorrection:true,publicParameters:true,publicSource:true,publicOutcome:true,
  diagnostic:true,diagnosticField:true,diagnosticCorrection:true,diagnosticParameters:true,diagnosticCorrelation:true,diagnosticCause:true};

test('PERF: maximum input, bounded output, repeated independent results and reference timing', t=>{
  const request={catalogue,inputCode:'input255',context,disclosure};
  for(let i=0;i<500;i++) normaliseError(request);
  const elapsed=[]; let peakHeap=process.memoryUsage().heapUsed;
  const reference=normaliseError(request);
  for(let i=0;i<10000;i++) {
    const start=performance.now(); const result=normaliseError(request); elapsed.push(performance.now()-start);
    if(i%100===0) {
      assert.deepEqual(result,reference);
      peakHeap=Math.max(peakHeap,process.memoryUsage().heapUsed);
    }
  }
  elapsed.sort((a,b)=>a-b);
  const p95=elapsed[Math.ceil(elapsed.length*.95)-1],p99=elapsed[Math.ceil(elapsed.length*.99)-1];
  t.diagnostic(JSON.stringify({node:process.version,platform:process.platform,arch:process.arch,calls:elapsed.length,p95,p99,sampledPeakHeapBytes:peakHeap,
    note:'Sampled process heap is not an isolated peak temporary allocation measurement; collect allocator evidence separately at acceptance.'}));
  assert.equal(reference.resolution,'recognised');
  assert.ok(Buffer.byteLength(JSON.stringify(reference),'utf8')<=LIMITS.resultBytes);
  const formatted=formatStandardError(reference.public,{status:503,title:'x'.repeat(256),detail:'x'.repeat(2048),type:'/x'.padEnd(2048,'a'),instance:'/y'.padEnd(2048,'a')});
  assert.equal(formatted.state,'formatted');
  assert.ok(Buffer.byteLength(JSON.stringify(formatted.body),'utf8')<=LIMITS.problemBytes);
  assert.ok(p95<=10,'reference p95 <= 10 ms');
  assert.ok(p99<=25,'reference p99 <= 25 ms');
  assert.equal(normaliseError({...request,inputCode:'missing'}).resolution,'unknown');
  assert.equal(normaliseError({...request,catalogue:{...catalogue,definitions:[...definitions,definitions[0]]}}).resolution,'invalid');
  const changed=normaliseError({...request,disclosure:{}});
  assert.equal(changed.public.code,'unclassified');
  assert.equal('correlation' in changed.diagnostic,false);
});
