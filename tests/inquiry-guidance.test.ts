import {describe,it,expect} from 'vitest';
import {startRun} from '../src/inquiry-runs';
import {guidance} from '../src/inquiry-guidance';
import {emptyRecord} from '../src/inquiry-model';
import {inquiryTasks} from '../src/curriculum';

const task=(id:string)=>inquiryTasks.find(t=>t.id===id)!;
describe('현재 근거에 맞춘 길잡이',()=>{
 it('발효 재료를 고르면 정답 위치를 대신 말하지 않고 역할을 생각하도록 안내한다',()=>{
  const t=task('M5-1'),r=emptyRecord();
  for(const card of t.items){
   const action=guidance(t,r,card.id).action;
   expect(action).toContain(card.label);
   expect(action).toContain('역할을 생각');
   expect(action).not.toMatch(/왼쪽|가운데|오른쪽/);
  }
 });
 it('읽지 않은 자료의 정답 배치를 완료로 안내하지 않는다',()=>{const t=task('M1-1'),r=emptyRecord();r.assignments=Object.fromEntries(t.items.map(i=>[i.id,i.target]));expect(guidance(t,r).ready).toBe(false);expect(guidance(t,r).done).toBe(0);expect(guidance(t,r).action).toContain('자료를 읽고 답을 골라');r.opened=t.items.map(i=>i.id);expect(guidance(t,r).ready).toBe(true);});
 it('맨눈 → 돋보기 → 현미경 순서로 안내하고, 현미경 전에는 촬영을 안내하지 않는다',()=>{const t=task('M1-2'),r=emptyRecord();r.focus=65;expect(guidance(t,r).action).toContain('돋보기');r.level=1;expect(guidance(t,r).action).toContain('주름');expect(guidance(t,r).action).not.toContain('사진 촬영');expect(guidance(t,r).ready).toBe(false);});
 it('초점이 맞아도 관찰 사진을 남기기 전에는 기록 준비로 안내하지 않는다',()=>{const t=task('M1-2'),r=emptyRecord();r.focus=65;r.level=2;expect(guidance(t,r).action).toContain('관찰 사진');expect(guidance(t,r).ready).toBe(false);r.capture=true;expect(guidance(t,r).ready).toBe(false);r.assignments.feature='gills';expect(guidance(t,r).ready).toBe(true);});
 it('버섯·해캄 관찰은 사진을 남긴 뒤 본 특징 한 가지를 골라야 기록할 수 있다',()=>{for(const id of ['M1-2','M2-2']){const t=task(id),r=emptyRecord();r.level=2;r.focus=65;r.capture=true;
  const g=guidance(t,r);expect(g.ready).toBe(false);expect(g.action).toContain('특징');expect([g.done,g.total]).toEqual([2,3]);
  r.assignments.feature='없는 특징';expect(guidance(t,r).ready).toBe(false);
  for(const f of t.features!){r.assignments.feature=f.id;expect(guidance(t,r).ready).toBe(true);expect(guidance(t,r).done).toBe(3);}}});
 it('특징 기록이 생기기 전에 마친 관찰 기록은 그대로 완료로 남는다',()=>{for(const id of ['M1-2','M2-2']){const r=emptyRecord();r.level=2;r.focus=65;r.capture=true;r.completedAt='2026-12-01T00:00:00Z';expect(guidance(task(id),r).ready).toBe(true);expect(guidance(task(id),r).done).toBe(3);}});
 it('곰팡이 관찰은 특징 고르기 없이 예전처럼 사진으로 기록한다',()=>{const r=emptyRecord();r.level=2;r.focus=65;r.capture=true;expect(task('M1-3').features).toBeUndefined();expect(guidance(task('M1-3'),r).ready).toBe(true);});
 it('생활 영향 사례 여섯 개는 모두 생물 무리와 근거가 있고, 균류·원생생물·세균마다 도움이 되는 사례가 있다',()=>{const cases=[...task('M4-3').items,...task('M4-4').items];expect(cases).toHaveLength(6);
  for(const c of cases){expect(c.group,c.id).toBeTruthy();expect(c.reason!.length,c.id).toBeGreaterThan(10);}
  for(const group of ['균류','원생생물','세균'])expect(cases.some(c=>c.group!.includes(group)&&c.target==='help'),group).toBe(true);
  expect(cases.some(c=>c.target==='problem')).toBe(true);});
 it('나중 사진만 있으면 처음 사진을 찍도록 안내한다',()=>{const r=emptyRecord();r.pins[1]=5;expect(guidance(task('M2-3'),r).action).toContain('처음 사진');expect(guidance(task('M2-3'),r).ready).toBe(false);});
 it('잘못된 전후 순서와 표본 밖 표시는 진행 수가 많아도 준비 완료가 아니다',()=>{const r=emptyRecord();r.pins=[3,0];r.marks=[{x:.01,y:.01}];r.opened=['process'];const g=guidance(task('M4-1'),r);expect(g.ready).toBe(false);expect(g.done).toBeLessThan(g.total);});
 it('설계가 성공해도 예상과의 비교를 해야 완료할 수 있다',()=>{const t=task('M5-1'),r=emptyRecord();for(const i of t.items)if(i.target)r.assignments[i.target]=i.id;r.assignments.edge1=r.assignments.edge2='linked';r.prediction='stopped';const run=startRun(r);run.status='completed';run.result=r.runResult='supported';expect(guidance(t,r).action).toContain('비교');expect(guidance(t,r).ready).toBe(false);run.reflection=r.reflection='differs';expect(guidance(t,r).action).toContain('아무것도 안 넣기');expect(guidance(t,r).ready).toBe(false);r.runs.unshift({id:'control',startedAt:'2026-12-26',prediction:'stopped',assignments:{...r.assignments,action:'none'},status:'completed',result:'stopped',reflection:'matches'});expect(guidance(t,r).ready).toBe(true);});
 it('소개 글만 길어도 사례와 작용이 맞지 않으면 완료로 안내하지 않는다',()=>{const r=emptyRecord();expect(guidance(task('M5-4'),r).done).toBe(0);r.note='작은 생물의 작용을 이용해요.';r.assignments={case:'yogurt',action:'yeast'};const g=guidance(task('M5-4'),r);expect(g.ready).toBe(false);expect(g.done).toBeLessThan(g.total);});
});
