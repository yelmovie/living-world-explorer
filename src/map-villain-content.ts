import {locations,nearestRoadPoint} from './mapData';
import {stageIds} from './model';

const dialogue=[
  ["버섯 표본에 초점을 맞췄어? 내 렌즈 캡 작전 실패야!", "다음엔 버섯 옆에 내 얼굴을 크게 붙여야지!", "앗, 렌즈 캡이 헐거워!", "버섯 그림이 또렷해지잖아!", "쳇, 표본은 돌려줄게. 내 초점이나 잡아야지!"],
  ["물 한 방울 속 생물까지 찾아냈어? 내 덮개를 어떻게 지나갔지?", "짚신벌레한테 내 비밀을 말하지 마!", "앗, 관찰창 덮개가 들렸어!", "작은 생물이 다시 보이잖아!", "흥, 연못 관찰창은 열어 둘게!"],
  ["세균? 눈에 안 보이니까 그런 건 없는 거야!", "현미경 배율 다이얼은 내가 꽉 잠가 놨지!", "앗, 배율이 1000배까지 올라가잖아!", "공, 막대, 나선… 진짜 꼬물꼬물 있잖아!", "쳇, 안 보인다고 없는 게 아니었네. 다이얼은 돌려줄게!"],
  ["요구르트와 곰팡이 사건을 구분했어? 이름표를 섞어 놨는데!", "다음엔 요구르트 통에 내 이름을 써 두지!", "앗, 유산균 이름표가 제자리로!", "내가 뒤집은 사건 카드가 펼쳐졌어!", "흥, 기록은 가져. 요구르트는 남겨 줘!"],
  ["요구르트에 빵에 퇴비까지 만들었어? 유산균을 숨겨 놨는데!", "나도 빵 한 조각만 줘! 눈으로만 먹기 싫어!", "앗, 숨긴 유산균 가루가 솔솔!", "빵 반죽까지 빵빵하게 부풀잖아!", "쳇, 작업실은 돌려줄게. 다음엔 나도 같이 만들래!"],
];
// 2026-11-17: villains wait on open roads, away from building doors and resident NPCs.
// 2026-11-22: each one now waits on the road nearest its OWN lab, so the card it gives reads as that stage's card.
const approaches=[{x:505,y:228},{x:864,y:271},{x:970,y:370},{x:805,y:459},{x:442,y:505}];
export const mapVillainStages=stageIds.map((id,i)=>({
 id,name:'초점 도깨비 렌즈',...nearestRoadPoint(approaches[i]??locations[i]),
 lines:dialogue[i].slice(0,2),prop:['cap','pane','dial','label','lens'][i],hit:dialogue[i].slice(2,4),finish:dialogue[i][4],
}));
