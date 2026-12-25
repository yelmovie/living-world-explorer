import {describe,it,expect} from 'vitest';
import {inquiryTasks} from '../src/curriculum';
import {emptyRecord} from '../src/inquiry-model';
import {taskIssues} from '../src/inquiry-evaluate';
import {guidance} from '../src/inquiry-guidance';
import {WHY_DECOY,whyKey} from '../src/inquiry-preparation';
const task=(id:string)=>inquiryTasks.find(t=>t.id===id)!;
describe('M4 도움/피해 까닭은 학생이 붙인다',()=>{
 it('M4-3: 신호등만 맞히면 아직이고, 사건마다 자기 까닭 카드를 붙여야 끝난다',()=>{
  const t=task('M4-3'),r=emptyRecord();r.opened=t.items.map(i=>i.id);for(const it of t.items)r.assignments[it.id]=it.target;
  expect(taskIssues(t,r)).toHaveLength(1);expect(guidance(t,r).total).toBe(8);
  for(const it of t.items)r.assignments[whyKey(it.id)]=it.id;r.assignments[whyKey('water-case')]=WHY_DECOY.id;expect(taskIssues(t,r)).toHaveLength(1);
  r.assignments[whyKey('water-case')]='water-case';expect(taskIssues(t,r)).toEqual([]);
 });
 it('M4-3: 까닭 카드는 사건 수보다 한 장 많고 문장이 모두 다르다',()=>{const w=[...task('M4-3').items.map(i=>i.who),WHY_DECOY.who];expect(w.every(Boolean)).toBe(true);expect(new Set(w).size).toBe(task('M4-3').items.length+1);});
 it('M4-4: 처음 생각 → 두 자료 → 주장과 근거. 도움 사례 자료만 근거가 된다',()=>{
  const t=task('M4-4'),r=emptyRecord();expect(t.kind).toBe('review');
  r.assignments={initial:'allbad',claim:'somehelp',evidence:t.items.find(i=>i.target==='problem')!.id,decision:'revise'};r.opened=t.items.map(i=>i.id);expect(taskIssues(t,r).length).toBeGreaterThan(0);
  r.assignments.evidence=t.items.find(i=>i.target==='help')!.id;expect(taskIssues(t,r)).toEqual([]);
 });
 it('예전에 도움·피해 고르기로 끝낸 M4-3·M4-4 기록은 그대로 완료',()=>{for(const id of ['M4-3','M4-4']){const t=task(id),r=emptyRecord();r.opened=t.items.map(i=>i.id);for(const it of t.items)r.assignments[it.id]=it.target;r.completedAt='2026-12-01T00:00:00.000Z';expect(taskIssues(t,r)).toEqual([]);}});
});
