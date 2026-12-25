import type {InquiryTask,InquiryRecord,InquiryProgress} from './inquiry-model';
import type {Stage} from './model';
import {tasksFor} from './curriculum';
import {markValid,observedKind} from './observation';
import {currentRun,designCorrect,controlRun} from './inquiry-runs';
import {validTrackPair,validTimelinePair,pondSorted,whyKey} from './inquiry-preparation';
import {isGermTask,germIssues} from './germ-lab';
export function taskIssues(task:InquiryTask,r:InquiryRecord):string[]{
 // Records started before 2026-10-25 (no v) are judged by the rules they were finished under.
 const current=r.v===2,items=task.items.filter(i=>current||i.since!==2);
 const issues:string[]=[];const sourceRead=items.every(i=>r.opened.includes(i.id));
 if(['collect','connect','sort'].includes(task.kind)){if(!sourceRead)issues.push('먼저 각 자료를 눌러 안에 담긴 관찰 내용을 읽어요.');if(!items.every(i=>(r.assignments[i.id]||'')===i.target))issues.push(task.feedback);}
 if(isGermTask(task))issues.push(...germIssues(task,r));
 // 2026-12-25: M4-3 also asks for the reason card of each case; records finished before this stay finished.
 if(task.kind==='sort'&&!r.completedAt&&items.some(i=>i.who&&r.assignments[whyKey(i.id)]!==i.id))issues.push('사건 카드마다 누가 어떤 영향을 받았는지 까닭 카드를 붙여요.');
 // 2026-12-25: M2-4 sorts the learner's three pond cards; records finished before this stay finished.
 if(task.kind==='summary'&&!r.completedAt&&!pondSorted(r))issues.push('세 카드를 해캄·둘 다·짚신벌레 칸에 알맞게 놓아요.');
 if(task.kind==='microscope'){
  if(Math.abs(r.focus-65)>12||r.light<40||r.light>85||!r.capture)issues.push(r.level<2?'‘현미경으로 관찰하기’를 눌러 더 크게 확대해요.':'초점을 맞춘 뒤 ‘관찰 사진 남기기’를 눌러요.');
  // 2026-12-22: a new observation also records one feature the learner saw; records finished before this stay finished.
  if(task.features&&!r.completedAt&&!task.features.some(f=>f.id===r.assignments.feature))issues.push('내가 본 특징 한 가지를 골라 기록해요.');

 }
 if(task.kind==='sample'&&(r.sequence!==3||!['edge','plant'].includes(r.assignments.site)))issues.push(task.feedback);
 if(task.kind==='track'&&!validTrackPair(r))issues.push(task.feedback);
 // 2026-12-25: a new comparison also taps where the paramecium moved to; records finished before this stay finished.
 if(task.kind==='track'&&validTrackPair(r)&&!r.completedAt&&r.assignments.moved!=='yes')issues.push('두 사진을 겹쳐 보고 짚신벌레가 옮겨 간 곳을 눌러요.');
 if(task.kind==='track'&&current&&!r.marks.some(p=>markValid(task,r,p)))issues.push('현미경으로 크게 보고, 짚신벌레를 움직이게 하는 몸 둘레의 가는 털을 표시해요.');
 if(task.kind==='timeline'){
  if(!validTimelinePair(r))issues.push('이전과 이후를 서로 다른 순서로 고정해요.');
  if(!r.marks.length||!r.marks.every(p=>markValid(task,r,p)))issues.push('이 두 시점 사이에 새로 생긴 곰팡이나 사라진 잎 부분을 표시해요.');
  if(!r.opened.includes('process'))issues.push('관련 생물의 작용을 알려 주는 조사 자료도 열어봐요.');
 }
 if(task.kind==='build'){
  const run=currentRun(r);
  if(!designCorrect(task,r))issues.push(task.feedback);
  if(!run||run.result!=='supported'||r.runResult!==run.result)issues.push('실행 당시 예상과 설계를 확인해요. 새 예상이나 설계로는 다시 실행해요.');
  if(!run||r.reflection!==run.reflection||run.reflection!==(run.prediction===run.result?'matches':'differs'))issues.push('실행 당시 예상과 실제 결과를 비교해요.');
  // 2026-12-26: a new build also runs once with nothing added, so the two results can be compared; finished records stay finished.
  if(!r.completedAt&&!controlRun(task,r))issues.push('「아무것도 안 넣기」로도 실험해서 두 결과를 견줘 봐요.');
 }
 // 2026-12-25: M4-4 uses this template now; records finished as the old help/harm sort stay finished.
 if(task.kind==='review'&&!r.completedAt){
  if(!['allbad','somehelp'].includes(r.assignments.initial))issues.push('자료를 보기 전 내 생각을 먼저 골라요.');
  if(!sourceRead)issues.push('새로 도착한 두 자료를 모두 살펴봐요.');
  if(r.assignments.claim!=='somehelp'||r.assignments.evidence!==items.find(i=>i.target==='help')?.id)issues.push('두 자료를 모두 설명하는 주장인지, 고른 근거가 그 주장을 뒷받침하는지 다시 살펴봐요.');
  if(r.assignments.decision!==(r.assignments.initial===r.assignments.claim?'keep':'revise'))issues.push('처음 생각과 지금 주장을 비교해 유지했는지 수정했는지 골라요.');
 }
 if(task.kind==='publish'){const selected=task.items.find(i=>i.id===r.assignments.case);if(!selected||r.assignments.action!==selected.target)issues.push('사례와 알맞은 생물의 작용을 연결해요.');if(r.assignments.evidence!==selected?.id)issues.push('이 사례에서 확인한 근거를 골라요. 소개 문장은 짧게 쓰거나 문장틀을 사용할 수 있어요.');}
 return issues;
}
export function completedTasks(progress:InquiryProgress,stage:Stage){return tasksFor(stage).filter(t=>{const r=progress.records[t.id];return !!r?.completedAt&&taskIssues(t,r).length===0;});}
export function inquiryComplete(progress:InquiryProgress,stage:Stage){return completedTasks(progress,stage).length===4;}
export function invalidateRun(r:InquiryRecord){r.runResult='';r.reflection='';r.prediction='';}
