import {describe,it,expect} from 'vitest';
import {inquiryTasks} from '../src/curriculum';
import {emptyRecord} from '../src/inquiry-model';
import {taskIssues} from '../src/inquiry-evaluate';
import {guidance} from '../src/inquiry-guidance';
import {POND_CARDS,pondSorted} from '../src/inquiry-preparation';
const task=inquiryTasks.find(t=>t.id==='M2-4')!;
describe('M2-4 연못 정리: 내 기록 카드 세 장을 두 원에 놓기',()=>{
 it('세 장이 모두 맞는 칸에 있어야 기록할 수 있다',()=>{
  const r=emptyRecord();expect(taskIssues(task,r)).toHaveLength(1);expect(guidance(task,r).ready).toBe(false);
  r.assignments['pond-algae']='spirogyra';r.assignments['pond-water']='both';r.assignments['pond-moving']='both';
  expect(pondSorted(r)).toBe(false);expect(taskIssues(task,r)).toHaveLength(1);
  r.assignments['pond-moving']='paramecium';expect(taskIssues(task,r)).toEqual([]);expect(guidance(task,r).ready).toBe(true);
 });
 it('예전에 끝낸 기록은 카드 없이도 끝난 그대로',()=>{const r=emptyRecord();r.completedAt='2026-12-01T00:00:00.000Z';expect(taskIssues(task,r)).toEqual([]);expect(guidance(task,r).ready).toBe(true);});
 it('정답표는 해캄·둘 다·짚신벌레 한 장씩',()=>expect(POND_CARDS.map(c=>c.target).sort()).toEqual(['both','paramecium','spirogyra']));
});
