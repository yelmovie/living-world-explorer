# 8번 좌측 상단 지도 버튼 (2026-12-11)

지침: `_shared/NAV-BUTTONS-20261211.md`.

- `src/main.ts` `render()` 헤더에 지도 아이콘 버튼 한 줄을 넣었다(`iconButton('map','지도',()=>go('nature-map'))`). 처음 화면과 지도 화면에는 그리지 않는다. 순서는 홈 → 이전 → 지도다. 아이콘은 `experience.ts`의 기존 `map` 경로를 쓴다.
- 검증: `npm test` 202개 통과, `npm run build` 통과. Aside로 로컬 미리보기(1280×720, 1024×768, 844×390)에서 지도·활동·결과·최종 보고 화면을 확인했다. 850px 이하 sticky 상태에서 스크롤해도 버튼이 보였다. 지도·이전·홈 버튼이 맞는 화면으로 갔다.
- 코드 커밋 `71da10a`. Pages 배포 `df2e3a5f`(living-world-explorer). `cmp.sh` 결과 `assets/index-mbnZxi9x.js`와 `index.html` 모두 MATCH. 운영 활동 화면에서 버튼 세 개와 지도 이동을 확인했다.
