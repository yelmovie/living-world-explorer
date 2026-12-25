import {describe,it,expect} from 'vitest';
import {inquiryTasks} from '../src/curriculum';
import {emptyRecord} from '../src/inquiry-model';
import {successFor,culturePlaces} from '../src/germ-lab';
import {narrationRecordings} from '../src/narration-recordings';
const task=inquiryTasks.find(t=>t.id==='M3-3')!,voiced=new Set(Object.values(narrationRecordings).map(n=>n.text));
const recordOf=(ids:string[])=>{const r=emptyRecord();for(const id of ids)r.assignments[`dish_${id}`]='streaked';return r;};
describe('M3-3 결론 문장은 내가 문지른 곳만 말한다',()=>{
 it('고른 곳만 문장에 나오고 고르지 않은 곳은 나오지 않는다',()=>{const s=successFor(task,recordOf(['hand','soil','knob']));expect(s.startsWith('손바닥·화분 흙·문손잡이에서')).toBe(true);expect(s).not.toContain('연못 물');expect(s).not.toContain('빵');});
 it('세 곳 이상 고른 모든 조합에 모아 녹음이 있다',()=>{const ids=culturePlaces.map(p=>p.id);let n=0;
  for(let mask=0;mask<32;mask++){const pick=ids.filter((_,i)=>mask&(1<<i));if(pick.length<3)continue;n++;expect(voiced.has(successFor(task,recordOf(pick))),pick.join(',')).toBe(true);}expect(n).toBe(16);});
 it('기록이 없거나 다른 활동이면 원래 문장 그대로',()=>{expect(successFor(task,undefined)).toBe(task.success);const other=inquiryTasks.find(t=>t.id==='M3-2')!;expect(successFor(other,recordOf(['hand','soil','pond']))).toBe(other.success);});
});
