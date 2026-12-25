import type {InquiryTask,InquiryRecord} from './inquiry-model';
import {taskIssues} from './inquiry-evaluate';
import {controlRun} from './inquiry-runs';
import {markValid} from './observation';
import {validTimelinePair,POND_CARDS,pondPlaced,pondSorted,whyKey} from './inquiry-preparation';
import {isGermTask,germGuidance} from './germ-lab';

/** Guidance follows the saved learning evidence rather than click counts. */
export function guidance(task:InquiryTask,r:InquiryRecord,selectedCard=''){
 if(task.kind==='summary'){const ok=!!r.completedAt||pondSorted(r);return {action:ok?'‘정리 마치기’를 눌러 기록을 남겨요.':'내 관찰 기록 카드를 해캄·둘 다·짚신벌레 칸에 놓아요.',done:ok?POND_CARDS.length:pondPlaced(r),total:POND_CARDS.length,ready:ok};}
 if(isGermTask(task)){const g=germGuidance(task,r);return {...g,ready:g.done===g.total};}
 const issues=taskIssues(task,r);let action=issues[0]||'발견 기록하기를 눌러 다음 탐구로 가요.';
 let done=0,total=1;
 if(['collect','connect','sort'].includes(task.kind)){
  const items=task.items.filter(it=>r.v===2||it.since!==2);
  total=items.length;done=items.filter(it=>r.opened.includes(it.id)&&(r.assignments[it.id]||'')===it.target).length;
  // 2026-12-25: M4-3 reason cards count as steps too.
  const whys=items.filter(it=>it.who);total+=whys.length;done+=whys.filter(it=>!!r.completedAt||r.assignments[whyKey(it.id)]===it.id).length;
  const card=items.find(it=>it.id===selectedCard);
  const pending=items.find(it=>!r.opened.includes(it.id)||it.target!==r.assignments[it.id]);
  if(task.id==='M1-4'){
   if(card)action=`‘${card.label}’ 카드를 알맞은 칸으로 끌어 놓아요.`;
   else if(pending)action=`‘${pending.label}’ 카드를 버섯·둘 다·곰팡이 중 알맞은 칸으로 끌어 놓아요.`;
  }else if(pending)action=task.id==='M4-3'?'카드를 읽고 알맞은 쪽으로 보내요.':'자료를 읽고 답을 골라요. 맞히면 ‘다음 문제’를 눌러요.';
 }else if(task.kind==='microscope'){
  const picked=!task.features||!!r.completedAt||task.features.some(f=>f.id===r.assignments.feature);
  total=task.features?3:2;done=Number(r.level>=2)+Number(r.capture)+Number(!!task.features&&r.capture&&picked);
  const feature=task.organism==='mushroom'?'주름을':task.organism==='mold'?'곰팡이의 생김새를':'해캄의 생김새를';
  if(r.capture)action=!picked?'관찰 사진을 남겼어요. 내가 본 특징 한 가지를 골라요.':issues.length?'‘다시 관찰하기’를 눌러 초점을 확인하고 새 관찰 사진을 남겨요.':'관찰 사진을 남겼어요. 발견 기록하기를 눌러요.';
  else if(r.level<2)action=`사진 위에서 돋보기를 움직여 ${feature} 살펴본 뒤 ‘현미경으로 관찰하기’를 눌러요.`;
  else if(Math.abs(r.focus-65)>12)action='‘초점’을 움직여 사진을 선명하게 만들어요.';
  else action='선명한 모습을 살펴본 뒤 ‘관찰 사진 남기기’를 눌러요.';
 }else if(task.kind==='sample'){
  total=3;done=Number(!!r.assignments.site)+Number(r.sequence>=2)+Number(r.sequence===3);action=!r.assignments.site?'‘물가 가까이’와 ‘물풀 가까이’ 중 조사할 장소를 눌러요.':r.sequence<2?'‘한 방울 채집’을 눌러 물을 떠요.':r.sequence===2?'‘한 방울 옮기기’를 눌러 관찰할 표본을 준비해요.':action;
 }else if(task.kind==='track'){
  const cilia=r.v===2,paired=r.pins.length===2&&Number.isFinite(r.pins[0])&&Number.isFinite(r.pins[1])&&Math.abs(r.pins[1]-r.pins[0])>=3;
  const tapMoved=!r.completedAt,moved=r.assignments.moved==='yes';
  const steps=[Number.isFinite(r.pins[0]),cilia||tapMoved?paired:!issues.length,...tapMoved?[paired&&moved]:[],...cilia?[!issues.length]:[]];
  total=steps.length;done=steps.filter(Boolean).length;
  action=!Number.isFinite(r.pins[0])?'‘처음 사진 찍기’를 눌러 첫 모습을 남겨요.':!paired?(Math.abs(r.time-r.pins[0])>=3?'‘나중 사진 찍기’를 눌러 두 사진을 비교해요.':'움직임을 보거나 ‘움직인 모습 보기’를 누른 뒤 나중 사진을 찍어요.'):tapMoved&&!moved?'겹친 사진에서 짚신벌레가 옮겨 간 곳을 눌러요.':issues.length&&cilia?(r.level<2?'두 순간의 위치를 비교하고 현미경으로 더 가까이 봐요.':'확대된 몸 둘레를 살펴보고 가는 털이 보이는 곳을 눌러 표시해요.'):action;
 }else if(task.kind==='timeline'){
  const marked=r.marks.length>0&&r.marks.every(p=>markValid(task,r,p));
  total=3;done=Number(validTimelinePair(r))+Number(marked)+Number(r.opened.includes('process'));
  if(!validTimelinePair(r))action=!Number.isFinite(r.pins[0])?'‘관찰 순서’를 움직여 첫 모습을 고르고 ‘이전 고정’을 눌러요.':r.time>r.pins[0]?'‘이후 고정’을 눌러 두 모습을 나란히 비교해요.':'‘관찰 순서’를 이전보다 뒤로 옮긴 뒤 ‘이후 고정’을 눌러요.';
  else if(!marked)action=r.marks.length?'‘표시 되돌리기’를 눌러 표시를 지우고 다시 비교해요.':'두 사진을 비교해 달라진 곳을 찾아요. ‘이후’ 사진에서 그곳을 눌러 표시해요.';
  else if(!r.opened.includes('process'))action='표시한 변화를 설명해 볼까요? ‘관련 조사 자료 읽기’를 눌러 관찰과 연결해요.';
 }else if(task.kind==='build'){
  total=5;done=task.targets.filter(t=>!!r.assignments[t.id]).length+Number(r.assignments.edge1==='linked'&&r.assignments.edge2==='linked')+Number(!issues.length);
  const card=task.items.find(it=>it.id===selectedCard);
  action=card?`‘${card.label}’ 카드를 놓을 위쪽 칸을 눌러요.`:r.runResult==='stopped'?'흐름이 멈췄어요. 사례 기록을 읽고 바꿀 카드를 다시 골라요.':done<3?(task.order>1?'아래에서 생물의 작용 카드를 고른 뒤 위쪽 가운데 칸을 눌러요.':
    '아래 카드 한 장을 누른 뒤 위쪽에서 어울리는 칸을 눌러요.'):!r.assignments.edge1||!r.assignments.edge2?'설계도의 빈 자리를 채우면 흐름이 이어져요.':!r.prediction?'나의 예상에서 실행 결과를 먼저 골라요.':!r.runResult?'설계 가동을 눌러 흐름을 시험해요.':!r.reflection?
    '예상과 실제 결과가 같은지 비교해요.':action;
  if(task.id==='M5-1'){
   if(card)action=`‘${card.label}’의 역할을 생각해요. 컵에 넣으면 어떻게 될까요?`;
   else if(r.runResult==='stopped')action='결과를 보고 컵에 부을 것이나 함께 넣을 것을 바꿔 다시 실험해요.';
   else if(done<3)action=!r.assignments.input?'컵에 부을 것을 골라요.':'컵에 함께 넣을 것을 골라요.';
   else if(!r.prediction)action='따뜻하게 두면 어떻게 될지 예상해요.';
   else if(!r.runResult)action='‘발효기 켜기’를 눌러 변화를 살펴봐요.';
   else if(!r.reflection)action='내 예상과 실제 결과를 비교해요.';
  }
  // 2026-12-26: after the comparison, the nothing-added run is the last step before recording.
  if(!card&&r.reflection&&!r.completedAt&&!controlRun(task,r))action=task.id==='M5-1'?'이번엔 우유에 「아무것도 안 넣기」로 실험해서 두 결과를 견줘 봐요.':'이번엔 「아무것도 안 넣기」로 실험해서 두 결과를 견줘 봐요.';
 }else if(task.kind==='review'){
  total=4;done=Number(!!r.assignments.initial)+Number(task.items.every(it=>r.opened.includes(it.id)))+Number(!!r.assignments.claim&&!!r.assignments.evidence)+Number(!issues.length);
  const unread=task.items.find(it=>!r.opened.includes(it.id));
  if(!r.assignments.initial)action='자료를 읽기 전, 내 생각을 골라요.';
  else if(unread)action=`‘${unread.label}’ 카드를 눌러 읽어요.`;
  else if(!r.assignments.claim)action='자료를 읽은 뒤, 내 주장을 골라요.';
  else if(!r.assignments.evidence)action='내 주장을 뒷받침하는 근거를 골라요.';
  // 2026-12-25: say which part to fix; a wrong claim is not an evidence problem.
  else if(issues.length&&r.assignments.claim!=='somehelp')action='이 주장으로 빵 반죽 자료도 설명할 수 있나요? ‘주장 다시 고르기’를 눌러 봐요.';
  else if(issues.length)action='충치 자료가 내 주장을 뒷받침하나요? 다른 근거를 골라 봐요.';
 }else if(task.kind==='publish'){
  total=3;
  done=Number(!!r.assignments.case)+Number(!!r.assignments.action)+Number(!!r.assignments.case&&r.assignments.evidence===r.assignments.case);
  action=!r.assignments.case?'장면에서 친구에게 소개할 사례 카드를 눌러요.':!r.assignments.action?'고른 사례를 만든 생물의 작용을 골라요.':issues.length?'사례와 작용이 어울리는지 살펴봐요. 바꾸려면 ‘작용 다시 고르기’를 눌러요.':action;
 }
 if(!issues.length&&!selectedCard)action=r.completedAt?'남겨 둔 발견을 확인했어요. ‘기록 확인하고 계속’을 눌러 이어가요.':task.order===4?'발견을 모았어요! ‘발견 기록하기’를 누른 뒤 조사 기록을 확인해요.':'발견을 모았어요! ‘발견 기록하기’를 눌러 연구 노트에 남겨요.';
 return {action,done:issues.length?Math.min(done,total-1):total,total,ready:!issues.length};
}
