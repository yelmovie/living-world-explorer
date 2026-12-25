import {describe,it,expect} from 'vitest';
import {movedHit,movedSpot,cropOf,frameOf} from '../src/track-compare';
describe('짚신벌레 옮겨 간 곳 누르기',()=>{
 it('나중 몸에서 처음 자리 밖으로 나온 쪽만 맞고, 처음 자리와 빈 곳은 아니다',()=>{
  const pins=[0,5];// frames 0 → 10: the body moves right and up
  expect(movedSpot(pins,712,130)).toBe(true);
  expect(movedSpot(pins,383,260)).toBe(false);// the first centre is inside both bodies
  expect(movedSpot(pins,120,360)).toBe(false);// the first body only
  expect(movedSpot(pins,900,500)).toBe(false);// background
 });
 it('손끝 16px 안의 탭은 봐 준다',()=>{const pins=[0,5];expect(movedHit(pins,750,100,0)).toBe(false);expect(movedHit(pins,750,100,24)).toBe(true);});
 it('겹친 사진 범위는 두 몸을 담고 사진 밖으로 나가지 않는다',()=>{for(const pins of [[0,5],[5,10],[7,2]]){const c=cropOf(pins);expect(c.x).toBeGreaterThanOrEqual(0);expect(c.y).toBeGreaterThanOrEqual(0);expect(c.x+c.w).toBeLessThanOrEqual(960.01);expect(c.y+c.h).toBeLessThanOrEqual(540.01);}});
 it('사진 번호는 사진 카드와 같은 반올림',()=>{expect(frameOf(0)).toBe(0);expect(frameOf(5.2)).toBe(10);expect(frameOf(12)).toBe(20);});
});
