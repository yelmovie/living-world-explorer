import type {InquiryTask,InquiryRecord} from './inquiry-model';
import {emptyRecord} from './inquiry-model';
import {isGermTask} from './germ-lab';

/** Prepare equipment, never the learner's observation, claim or biological action. Existing records are left intact. */
export function prepareInquiry(task:InquiryTask):InquiryRecord{
 const r=emptyRecord();
 if(task.kind==='microscope'){r.level=task.id==='M1-2'?1:2;r.focus=45;r.light=65;}
 if(task.kind==='track'){r.pins=[];r.time=0;}
 if(task.kind==='timeline'){r.pins=[0];r.time=3;}
 if(isGermTask(task))r.assignments.germ='1';
 if(task.kind==='build'&&task.order>1){
  for(const slot of ['input','output']){const item=task.items.find(i=>i.target===slot);if(item)r.assignments[slot]=item.id;}
 }
 return r;
}
/** 2026-12-25: M2-4 sorts three cards made from the learner's pond records; the key is the card, the value the circle. */
export const POND_CARDS=[{id:'pond-algae',target:'spirogyra'},{id:'pond-water',target:'both'},{id:'pond-moving',target:'paramecium'}];
/** 2026-12-25: M4-3 reason cards: one per case plus one that fits none. assignments['why-<case>'] holds the attached card. */
export const WHY_DECOY={id:'decoy',who:'짚신벌레가 물벼룩을 잡아먹어요'};
export const whyKey=(id:string)=>'why-'+id;
export const pondPlaced=(r:Pick<InquiryRecord,'assignments'>)=>POND_CARDS.filter(c=>r.assignments[c.id]).length;
export const pondSorted=(r:Pick<InquiryRecord,'assignments'>)=>POND_CARDS.every(c=>r.assignments[c.id]===c.target);
export function validTrackPair(r:Pick<InquiryRecord,'pins'>){return r.pins.length===2&&Number.isFinite(r.pins[0])&&Number.isFinite(r.pins[1])&&Math.abs(r.pins[1]-r.pins[0])>=3;}
export function validTimelinePair(r:Pick<InquiryRecord,'pins'>){return r.pins.length===2&&Number.isInteger(r.pins[0])&&Number.isInteger(r.pins[1])&&r.pins[0]>=0&&r.pins[0]<r.pins[1]&&r.pins[1]<=3;}
export function reflectClaim(r:InquiryRecord){
 if(r.assignments.initial&&r.assignments.claim)r.assignments.decision=r.assignments.initial===r.assignments.claim?'keep':'revise';
 else delete r.assignments.decision;
}
export function introduction(task:InquiryTask,r:InquiryRecord){
 const item=task.items.find(i=>i.id===r.assignments.case);
 return item&&item.target===r.assignments.action?`${item.label}: ${item.detail}`.slice(0,100):'';
}
