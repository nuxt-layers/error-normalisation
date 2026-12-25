// This suite validates evidence from real independent consumers/providers; it does not
// substitute simulated provider behaviour for execution of their accepted contracts.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const sha=process.env.ERROR_NORMALISATION_CANDIDATE;
const path=process.env.ERROR_NORMALISATION_EVIDENCE;
let manifest;
const load=()=>{
  assert.match(sha??'',/^[0-9a-f]{40}$/);
  assert.ok(path,'ERROR_NORMALISATION_EVIDENCE is required (missing evidence is failure)');
  manifest??=JSON.parse(readFileSync(path,'utf8'));
  assert.equal(manifest.candidateSha,sha);
  assert.ok(Array.isArray(manifest.observations));
  return manifest;
};
const same=(x,a,b)=>{assert.ok(Object.hasOwn(x,a)&&Object.hasOwn(x,b),a+' and '+b+' required');assert.deepEqual(x[a],x[b],a+' must equal '+b);};
const required=(x,...keys)=>{for(const k of keys)assert.ok(typeof x[k]==='string'&&x[k].trim(),k+' required');};
const empty=(x,...keys)=>{for(const k of keys)assert.deepEqual(x[k],[],k+' must be empty');};
const check=(x,expected)=>{for(const [k,v] of Object.entries(expected))assert.deepEqual(x[k],v,k);};
const match=(x,k,values)=>assert.ok(values.includes(x[k]),k+' unexpected');
const receipt=x=>{check(x,{receiptState:'committed',durable:true});required(x,'recordId','evidenceId','eventId');};
const unchanged=x=>same(x,'sourceOutcomeBefore','sourceOutcomeAfter');
const identity=x=>{required(x,'originalEventId','reconciledEventId');same(x,'originalEventId','reconciledEventId');};
const absence=x=>empty(x,'unapprovedFields');
const rules={
 'ARC-012':x=>{same(x,'architectureOperations','descriptorOperations');same(x,'architectureOperations','indexOperations');same(x,'architectureOperations','contractOperations');assert.deepEqual([...x.contractOperations].sort(),['classifyError','formatStandardError','normaliseError','prepareMessageReference','qualifyRetryAdvice','resolveDefinition','sanitiseError']);required(x,'architectureRevision','contractRevision');},
 'SEC-017':x=>{required(x,'lockfileDigest','dependencyInventoryRef','licenceInventoryRef','actionPinsRef');check(x,{runtimeDependencies:[],peerDependencies:[],unsupportedComponents:[],blockingFindings:[]});},
 'SEC-018':x=>{required(x,'packageDigest','packageInventoryRef','declarationInventoryRef');empty(x,'testDoubles','testAliases','developmentHooks','secrets','privateExports','unexpectedExports');},
 'SEC-019':x=>{required(x,'frozenInstallRef','regenerationRef','sastRef','dependencyScanRef','secretScanRef','qualityGateRef','remediationPolicyRef');check(x,{regenerationDiff:[],failedPrerequisites:[],cancelledPrerequisites:[],qualityGate:'passed'});},
 'SEC-020':x=>{assert.deepEqual(x.controls.map(c=>c.id).sort(),Array.from({length:9},(_,i)=>'SC-0'+(i+1)));for(const c of x.controls)required(c,'revision','owner','requirement','assessmentRef','residualRisk');check(x,{asvsCertificationClaimed:false});},
 'CMP-009':x=>{required(x,'consumerRevision','migrationApprovalRef');empty(x,'unapprovedChanges','regressions');},
 'CMP-010':x=>{required(x,'consumerRevision','installRef','rootImportRef');assert.ok(x.nodeMajor>=26);check(x,{independentConsumer:true,rootImportSucceeded:true});},
 'CMP-011':x=>{required(x,'consumerRevision','browserVersion','rootImportRef');check(x,{independentConsumer:true,es2022:true,rootImportSucceeded:true});},
 'CMP-012':x=>{required(x,'fixtureDigest','nodeRunRef','browserRunRef');assert.ok(Array.isArray(x.nodeResults)&&x.nodeResults.length>0);same(x,'nodeResults','browserResults');},
 'CMP-013':x=>{required(x,'installRef','packageDigest');check(x,{consumerCompilation:false,initialisation:false});},
 'PERF-003':x=>{for(const e of ['node','browser']){required(x[e],'environment','runRef');assert.ok(x[e].warmedCalls>=10000);}},
 'PERF-004':x=>{for(const e of ['node','browser'])assert.ok(Number.isFinite(x[e].p95Ms)&&x[e].p95Ms>=0&&x[e].p95Ms<=10);},
 'PERF-005':x=>{for(const e of ['node','browser'])assert.ok(Number.isFinite(x[e].p99Ms)&&x[e].p99Ms>=0&&x[e].p99Ms<=25);},
 'PERF-009':x=>{required(x,'complexityAssessmentRef','allocationAssessmentRef');check(x,{workBound:'linear-or-better',allocationBound:'linear-or-better',boundedInputs:true});},
 'INT-001':x=>{same(x,'selectedCode','documentedCode');same(x,'suppliedCatalogue','approvedCatalogue');},
 'INT-002':x=>{match(x,'resolution',['unmatched','omitted']);empty(x,'inventedCodes');},
 'INT-003':x=>{same(x,'suppliedRevision','approvedRevision');empty(x,'changedStableMeanings');},
 'INT-004':absence,
 'INT-005':x=>{same(x,'forbiddenResponse','missingResponse');same(x,'forbiddenStatus','missingStatus');same(x,'forbiddenHeaders','missingHeaders');},
 'INT-006':x=>{empty(x,'foreignTenantAuthority','foreignTenantDiagnostics');},
 'INT-007':x=>{same(x,'actualRetryDecision','policyRetryDecision');required(x,'policyRef');},
 'INT-008':x=>check(x,{automaticRetry:false,inferredRollback:false,inventedOutcome:false}),
 'INT-009':x=>same(x,'transmittedBody','approvedBody'),
 'INT-010':x=>{check(x,{httpStatus:500});empty(x,'internalReasons');},
 'INT-011':x=>{same(x,'renderedMessage','expectedTranslation');same(x,'renderedCorrection','approvedCorrection');required(x,'accessibilityEvidenceRef');},
 'INT-012':x=>{same(x,'renderedMessage','genericTranslation');empty(x,'rawKeys','rawExceptions');},
 'INT-013':x=>check(x,{duplicateDiagnostics:0,duplicateAuditEvidence:0}),
 'LOG-001':x=>{same(x,'submittedDiagnostic','approvedDiagnostic');same(x,'eventDefinition','declaredDefinition');},
 'LOG-002':absence,
 'LOG-003':x=>{for(const k of ['eventIdentity','scope','classification','purpose','retention'])same(x,k,'expected'+k[0].toUpperCase()+k.slice(1));},
 'LOG-004':receipt,
 'LOG-005':x=>{assert.deepEqual(x.cases.map(c=>c.state).sort(),['filtered','pending','throttled','unavailable']);for(const c of x.cases)check(c,{durable:false});},
 'LOG-006':identity,
 'LOG-007':x=>{identity(x);check(x,{durableRecords:1,domainExecutions:1});},
 'LOG-008':x=>same(x,'retrievedRecord','admittedRecord'),
 'LOG-009':x=>check(x,{retrievalAllowed:false}),
 'LOG-010':unchanged,
 'LOG-011':x=>{assert.equal(x.ordinaryHandoff.durable,false);receipt(x.mandatory);identity(x.reconciliation);check(x,{reconciledBeforeReplay:true,conflictingContentAccepted:false,silentDowngrade:false});},
 'AUD-001':x=>check(x,{auditAssertions:0}),
 'AUD-002':x=>{same(x,'assertion','requiredAssertion');required(x,'policyRef');},
 'AUD-003':x=>same(x,'auditOutcome','sourceAttestedOutcome'),
 'AUD-004':x=>{for(const k of ['source','actor','scope','assurance'])same(x,k,'verified'+k[0].toUpperCase()+k.slice(1));required(x,'auditContractRef');},
 'AUD-005':x=>{for(const k of ['definition','captureTier','policy'])same(x,k,'expected'+k[0].toUpperCase()+k.slice(1));},
 'AUD-006':receipt,
 'AUD-007':x=>check(x,{queuedCustodyConfirmed:false,pendingCustodyConfirmed:false}),
 'AUD-008':x=>{required(x,'priorIntentEvidenceId');assert.ok(Number.isFinite(x.intentSequence)&&Number.isFinite(x.effectSequence)&&x.intentSequence<x.effectSequence);},
 'AUD-009':x=>{required(x,'intentEventId','outcomeEventId');assert.notEqual(x.intentEventId,x.outcomeEventId);},
 'AUD-010':x=>check(x,{directInvocationBypassedCustody:false}),
 'AUD-011':x=>{unchanged(x);check(x,{falseRollback:false});},
 'AUD-012':x=>{required(x,'reconciliationPolicyRef','obligationId');check(x,{obligationSurvived:true,reconciled:true});},
 'AUD-013':x=>{identity(x);same(x,'originalContent','replayedContent');},
 'AUD-014':x=>check(x,{loggingSatisfiedAudit:false,observabilitySatisfiedAudit:false}),
 'AUD-015':x=>same(x,'retrievedEvidence','admittedEvidence'),
 'AUD-016':x=>{required(x,'sourceEventId','sourceCommitRef');check(x,{sourceCommitted:true,pendingCustodyConfirmed:false});},
 'AUD-017':x=>{required(x,'policyRef','reconciliationEvidenceRef');same(x,'actualContinueDecision','policyContinueDecision');check(x,{pendingVisible:true,withinPolicyBound:true});},
 'AUD-018':x=>{match(x,'effectWithoutIntent',['blocked','approved-pending']);check(x,{falseRollback:false,falseFinality:false});},
 'OBS-001':x=>{empty(x,'undeclaredInstruments','unapprovedDimensions');},
 'OBS-002':x=>{same(x,'reportedCounts','actualCounts');same(x,'reportedSpans','actualSpans');same(x,'reportedDurations','actualDurations');},
 'OBS-003':x=>{empty(x,'undeclaredCodeDimensions','undeclaredCategoryDimensions','unboundedDimensions');},
 'OBS-004':x=>empty(x,'rawMessageLabels','personalDataLabels','correlationLabels'),
 'OBS-005':x=>assert.deepEqual([...x.itemStates].sort(),['accepted','limited','rejected','sampled','unknown']),
 'OBS-006':x=>check(x,{bufferedDurable:false}),
 'OBS-007':receipt,
 'OBS-008':x=>check(x,{dropMeansNoFailures:false,samplingMeansNoFailures:false}),
 'OBS-009':unchanged,
 'OBS-010':x=>empty(x,'inventedMeasurements'),
 'OBS-011':x=>same(x,'retrievedObservation','admittedObservation'),
 'OBS-012':x=>{identity(x);same(x,'originalRequestId','reconciledRequestId');required(x,'originalRequestId');assert.deepEqual([...x.intakeStates].sort(),['committed','pending','unconfirmed']);assert.deepEqual([...x.coveredLossCases].sort(),['drop','outage','overflow','sampling']);check(x,{domainExecutions:1,falseDurability:false,independentItemAssessment:true,bufferMayLose:true});},
 'SINK-001':x=>{unchanged(x);required(x,'lossPolicyRef');same(x,'actualLossHandling','expectedLossHandling');},
 'SINK-002':x=>check(x,{mandatoryCaptureEnforceable:true,falseCustody:false,falseFinality:false}),
 'SINK-003':x=>{unchanged(x);required(x,'degradationEvidenceRef');},
 'SINK-004':x=>{same(x,'loggingObligation','expectedLoggingObligation');same(x,'auditObligation','expectedAuditObligation');same(x,'loggingState','expectedLoggingState');same(x,'auditState','expectedAuditState');},
 'SINK-005':x=>check(x,{recursiveReports:0,fabricatedSuccesses:0,unapprovedPersistence:0,domainExecutions:1}),
 'GOV-001':x=>{required(x,'architectureRevision','descriptorRevision','indexRevision','contractRevision','ownerApprovalRef','cdc37EvidenceRef');assert.deepEqual(x.cdc.map(c=>c.id).sort(),Array.from({length:38},(_,i)=>'CDC-'+String(i+1).padStart(2,'0')));for(const c of x.cdc){required(c,'evidenceRef','disposition');}empty(x,'materialConflicts');},
 'GOV-002':x=>{const inventory=JSON.parse(readFileSync(new URL('assertion-inventory.json',import.meta.url),'utf8'));assert.deepEqual(x.traceability.map(c=>c.id).sort(),inventory.map(c=>c.id).sort());for(const c of x.traceability)required(c,'source','requirement','boundary','owner','gate','method','expectedResult');empty(x,'orphanRequirements','unexplainedTests','duplicatedProviderLogic');},
 'GOV-003':x=>{required(x,'manifestRef','toolchainRef','packageResolutionRef','commandsRef','scriptsRef','fixturesRef','baselineRef','environmentsRef','securityApplicabilityRef','evidenceStatusRef');check(x,{recordedBeforeExecution:true});},
 'GOV-004':x=>{assert.deepEqual(x.gates.map(g=>g.id).sort(),['G1','G2','G3','G4']);for(const g of x.gates){required(g,'evidenceRef');check(g,{applicableBlockers:[],applicableFailures:[],applicableNotRun:[]});assert.ok(Array.isArray(g.nonApplicable));}check(x,{providerDoublesCertifyG4:false,skippedPrerequisiteSatisfiesGate:false});},
};
for(const [id,rule] of Object.entries(rules))test(id,()=>{
  const m=load();
  const rows=m.observations.filter(o=>o.id===id);
  assert.equal(rows.length,1,'exactly one observation record required');
  const row=rows[0];
  required(row,'evidenceRef','executor','sourceRevision');
  assert.equal(row.candidateSha,sha);
  if(/^(INT|LOG|AUD|OBS|SINK)-/.test(id)){
    check(row,{origin:'actual-integration'});
    required(row,'consumerRevision','providerContractRef','executionRef');
    if(!id.startsWith('INT-'))required(row,'providerRevision');
  }else{
    assert.ok(['actual-execution','accepted-assessment'].includes(row.origin));
  }
  assert.ok(row.observed&&typeof row.observed==='object');
  rule(row.observed);
});
