import * as api from '@nuxt-layers/error-normalisation';
const output=document.querySelector('#result');
function check(condition,message){if(!condition) throw new Error(message);}
try {
  const definitions=Array.from({length:256},(_,i)=>({inputCode:'i'+i,code:'c'+i,category:'internal',messageKey:'message'+i,retry:'yes'}));
  const catalogue={schemaVersion:1,source:'local',revision:'1',definitions};
  const context={outcome:'failed',retrySafe:true,correlation:'trace',parameters:Array.from({length:16},(_,i)=>({name:'n'+i,value:'x'}))};
  const disclosure={publicCode:true,publicParameters:true,diagnostic:true,diagnosticParameters:true,diagnosticCorrelation:true};
  const input={catalogue,inputCode:'i255',context,disclosure};
  const r=api.normaliseError(input);
  check(r.resolution==='recognised' && r.public.code==='c255' && r.diagnostic.correlation==='trace','recognised projection');
  check(!('correlation' in r.public),'public isolation');
  check(Object.keys(api).filter(k=>typeof api[k]==='function').length===7 && !('preserveCorrelation' in api),'root inventory');
  check(api.formatStandardError(r.public,{status:503,title:'Service Unavailable'}).state==='formatted','Problem Details');
  for(let i=0;i<500;i++) api.normaliseError(input);
  const times=[];
  for(let i=0;i<10000;i++){const t=performance.now();api.normaliseError(input);times.push(performance.now()-t);}
  times.sort((a,b)=>a-b);
  const p95=times[9499],p99=times[9899];
  check(p95<=10 && p99<=25,'reference environment latency');
  output.textContent=JSON.stringify({status:'passed',environment:navigator.userAgent,calls:times.length,p95,p99},null,2);
} catch(error){
  output.textContent=JSON.stringify({status:'failed',message:String(error)},null,2);
  throw error;
}
