// Validated character lines (ElevenLabs and earlier local takes); provenance records are bundled with the MP3s.
// 2026-12-05: the 17 resident lines (M1/M2/M4/M5, -17.1 … -18.6 LUFS) use -20261205 copies at -13.7 … -14.3 like every other line,
// and toto-culture-15 uses a copy without its 0.8 s lead-in silence. The originals stay next to them.
// Toto hint and villain lines are found by their exact on-screen text (playVoiceLine).
export const narrationRecordings:Record<string,{src:string;text:string;speaker:string;duration:number}>={
  "story-1": {
    "src": "assets/audio/voice/story-1.mp3",
    "text": "숲과 연못에 궁금한 사건이 생겼어요. 모아와 토토가 증거를 찾는 데 도움이 필요해요.",
    "speaker": "moa",
    "duration": 6.48
  },
  "story-2": {
    "src": "assets/audio/voice/story-2.mp3",
    "text": "확대해 관찰하고, 시간을 움직여 비교하고, 근거를 연결해요.",
    "speaker": "moa",
    "duration": 4.99
  },
  "story-3": {
    "src": "assets/audio/voice/story-3.mp3",
    "text": "관찰한 단서를 연결하고, 아직 알 수 없는 것도 구별해요. 조사 결과를 전하면 다음 연구소가 열려요.",
    "speaker": "moa",
    "duration": 7.39
  },
  "M1-welcome": {
    "src": "assets/audio/voice/M1-welcome-20261205.mp3",
    "text": "표본실에 불이 켜졌어! 네가 갓 아래에서 찾은 주름, 이제 내 표본 노트에도 그려 넣을 수 있어.",
    "speaker": "solbi",
    "duration": 7.471
  },
  "M1-memory": {
    "src": "assets/audio/voice/M1-memory-20261205.mp3",
    "text": "위에서 보면 갓에 가려져. 그래서 이번엔 버섯을 옆으로 눕혀서, 갓 아래 나란히 난 주름을 그렸지!",
    "speaker": "solbi",
    "duration": 8.438
  },
  "M1-work": {
    "src": "assets/audio/voice/M1-work-20261205.mp3",
    "text": "작은 전시를 준비해. 한쪽엔 버섯 그림을, 다른 쪽엔 곰팡이에서 본 가느다란 실 그림을 걸 거야.",
    "speaker": "solbi",
    "duration": 8.281
  },
  "M2-welcome": {
    "src": "assets/audio/voice/M2-welcome-20261205.mp3",
    "text": "찰랑! 관찰소 문이 다시 열렸어. 네가 남긴 두 장면을 나란히 걸어 두려고 해.",
    "speaker": "yeoul",
    "duration": 6.269
  },
  "M2-memory-edge": {
    "src": "assets/audio/voice/M2-memory-edge-20261205.mp3",
    "text": "물가 가까이에서 떴지! 네 기록을 보고 같은 곳에서 물을 떠서 관찰해 보려고 해.",
    "speaker": "yeoul",
    "duration": 6.034
  },
  "M2-memory-plant": {
    "src": "assets/audio/voice/M2-memory-plant-20261205.mp3",
    "text": "물풀 가까이에서 떴지! 네 기록을 보고 같은 곳에서 물을 떠서 관찰해 보려고 해.",
    "speaker": "yeoul",
    "duration": 6.034
  },
  "M2-memory": {
    "src": "assets/audio/voice/M2-memory-20261205.mp3",
    "text": "네 한 방울 기록을 펼쳐 봤어. 두 장면 속에서 짚신벌레가 있던 자리가 달라졌더라!",
    "speaker": "yeoul",
    "duration": 6.687
  },
  "M2-work": {
    "src": "assets/audio/voice/M2-work-20261205.mp3",
    "text": "물가의 작은 전시대를 닦고 있어. 친구들이 같은 짚신벌레의 두 순간을 비교해 볼 수 있게!",
    "speaker": "yeoul",
    "duration": 6.844
  },
  "M3-welcome": {
    "src": "assets/audio/voice/M3-welcome.mp3",
    "text": "현미경 다이얼이 다시 돌아가! 눈에 안 보인다고 없는 게 아니라는 걸 네가 보여 줬어.",
    "speaker": "duri",
    "duration": 5.54
  },
  "M3-memory": {
    "src": "assets/audio/voice/M3-memory-20261123.mp3",
    "text": "이 모형에서는 세균을 1000배 시야로 살펴봤어. 실제 관찰은 표본과 현미경 상태에 따라 달라. 세균은 짚신벌레보다 훨씬 작고 여러 모양과 사는 곳이 있어.",
    "speaker": "duri",
    "duration": 12.120816
  },
  "M3-work": {
    "src": "assets/audio/voice/M3-work.mp3",
    "text": "친구들이 손이나 흙을 가져오면 같이 배양 접시를 들여다봐. “여기에도 산다고?” 하고 다들 깜짝 놀라지!",
    "speaker": "duri",
    "duration": 7.47
  },
  "M4-welcome": {
    "src": "assets/audio/voice/M4-welcome-20261205.mp3",
    "text": "마을 정원에 다시 불이 들어왔어! 네가 살펴본 그 낙엽 자리로 나도 돌아왔지.",
    "speaker": "bamtol",
    "duration": 6.844
  },
  "M4-memory": {
    "src": "assets/audio/voice/M4-memory-20261205.mp3",
    "text": "낙엽 모습이 달라졌지? 우리가 조사한 자료에는 균류와 세균이 낙엽을 분해하는 데 관여한다고 적혀 있어.",
    "speaker": "bamtol",
    "duration": 8.829
  },
  "M4-work": {
    "src": "assets/audio/voice/M4-work-20261205.mp3",
    "text": "같은 자리에서 낙엽 그림을 한 장씩 그려. 다음에 온 친구들도 어제와 오늘을 비교할 수 있게 말이야.",
    "speaker": "bamtol",
    "duration": 7.889
  },
  "M5-welcome": {
    "src": "assets/audio/voice/M5-welcome-20261205.mp3",
    "text": "빵 굽는 냄새 나지? 네가 생물의 작용을 이어 준 덕분에 작업실 첫 반죽이 부풀었어!",
    "speaker": "bori",
    "duration": 6.113
  },
  "M5-memory-bread": {
    "src": "assets/audio/voice/M5-memory-bread-20261205.mp3",
    "text": "빵 반죽 카드였지! 효모가 만든 기체가 반죽을 부풀린다는 걸 손님들에게도 들려줄게.",
    "speaker": "bori",
    "duration": 6.531
  },
  "M5-memory-yogurt": {
    "src": "assets/audio/voice/M5-memory-yogurt-20261205.mp3",
    "text": "요구르트 카드였지! 유산균의 도움으로 우유를 요구르트로 만든다는 네 설명을 이웃들에게도 들려줄게.",
    "speaker": "bori",
    "duration": 7.236
  },
  "M5-memory-leaf": {
    "src": "assets/audio/voice/M5-memory-leaf-20261205.mp3",
    "text": "낙엽 분해 카드였지! 낙엽을 분해하는 생물의 도움으로 퇴비를 만들 수 있다는 이야기를 정원에도 전할게.",
    "speaker": "bori",
    "duration": 7.236
  },
  "M5-memory": {
    "src": "assets/audio/voice/M5-memory-20261205.mp3",
    "text": "재료가 어떻게 달라졌는지, 그때 어떤 생물이 도왔는지 소개하는 카드였지. 우리 작업실에 딱이야!",
    "speaker": "bori",
    "duration": 7.236
  },
  "M5-work": {
    "src": "assets/audio/voice/M5-work-20261205.mp3",
    "text": "첫 빵은 이웃들과 나눌 거야. 빵 옆에는 효모가 만든 기체가 반죽을 부풀렸다는 작은 안내판도 놓을래.",
    "speaker": "bori",
    "duration": 8.124
  },
  "results-1": {
    "src": "assets/audio/voice/results-1.mp3",
    "text": "너의 발견으로 연구소가 다시 깨어났어요.",
    "speaker": "moa",
    "duration": 3.16
  },
  "toto-001": {
    "src": "assets/audio/voice/toto/toto-001.mp3",
    "text": "다 풀었어! 발견 노트에 적어 두자.",
    "speaker": "toto",
    "duration": 2.59
  },
  "toto-002": {
    "src": "assets/audio/voice/toto/toto-002.mp3",
    "text": "먼저 위에서 사건 카드를 하나 골라 봐!",
    "speaker": "toto",
    "duration": 2.72
  },
  "toto-003": {
    "src": "assets/audio/voice/toto/toto-003.mp3",
    "text": "먼저 위에서 특징 카드를 하나 골라 봐!",
    "speaker": "toto",
    "duration": 2.9
  },
  "toto-004": {
    "src": "assets/audio/voice/toto/toto-004.mp3",
    "text": "완벽해! 버섯과 곰팡이는 생김새는 달라도 가는 실과 포자가 있는 균류야.",
    "speaker": "toto",
    "duration": 6.22
  },
  "toto-005": {
    "src": "assets/audio/voice/toto/toto-005.mp3",
    "text": "100배야! 짚신벌레는 보이는데… 세균은 어디 있지? 더 돌려 볼까?",
    "speaker": "toto",
    "duration": 6.01
  },
  "toto-006": {
    "src": "assets/audio/voice/toto/toto-006.mp3",
    "text": "짚신벌레가 보여! 세균은 이것보다 훨씬 작대.",
    "speaker": "toto",
    "duration": 3.66
  },
  "toto-007": {
    "src": "assets/audio/voice/toto/toto-007.mp3",
    "text": "짚신벌레 가장자리 옆에 아주 작은 것들이 보여! 하나를 콕 눌러 봐.",
    "speaker": "toto",
    "duration": 4.68
  },
  "toto-008": {
    "src": "assets/audio/voice/toto/toto-008.mp3",
    "text": "그건 거대한 짚신벌레의 가장자리야! 그 옆에 떠 있는 작은 알갱이를 눌러 봐.",
    "speaker": "toto",
    "duration": 5.67
  },
  "toto-009": {
    "src": "assets/audio/voice/toto/toto-009.mp3",
    "text": "예상이 딱 맞았어! 세균은 1000배쯤 확대해야 보여.",
    "speaker": "toto",
    "duration": 3.92
  },
  "toto-010": {
    "src": "assets/audio/voice/toto/toto-010.mp3",
    "text": "동그란 알갱이가 줄줄이 이어져 있어도 하나하나는 공 모양이야!",
    "speaker": "toto",
    "duration": 4.44
  },
  "toto-011": {
    "src": "assets/audio/voice/toto/toto-011.mp3",
    "text": "꼬리가 달려 있어도 몸은 길쭉한 막대 모양이야.",
    "speaker": "toto",
    "duration": 3.37
  },
  "toto-012": {
    "src": "assets/audio/voice/toto/toto-012.mp3",
    "text": "꼬불꼬불 꼬여 있지? 나선 모양 병을 찾아봐!",
    "speaker": "toto",
    "duration": 3.47
  },
  "toto-013": {
    "src": "assets/audio/voice/toto/toto-013.mp3",
    "text": "꼬리 달린 세균 발견! 이 꼬리(편모)를 흔들며 움직여. 몸은 막대 모양이야.",
    "speaker": "toto",
    "duration": 6.03
  },
  "toto-014": {
    "src": "assets/audio/voice/toto/toto-014.mp3",
    "text": "세 표본병이 다 찼어! 세균은 공·막대·나선처럼 여러 모양이야.",
    "speaker": "toto",
    "duration": 5.72
  },
  "toto-015": {
    "src": "assets/audio/voice/toto/toto-015.mp3",
    "text": "면봉으로 그림 위를 쓱쓱 여러 번 문질러 봐!",
    "speaker": "toto",
    "duration": 3.29
  },
  "toto-016": {
    "src": "assets/audio/voice/toto/toto-016.mp3",
    "text": "접시 위에 지그재그로 길게 그려야 해. 다시 그려 볼까?",
    "speaker": "toto",
    "duration": 4.0
  },
  "toto-017": {
    "src": "assets/audio/voice/toto/toto-017.mp3",
    "text": "접시가 준비됐어! 배양기 시간 손잡이를 밀어서 며칠 지나게 해 봐.",
    "speaker": "toto",
    "duration": 4.88
  },
  "toto-018": {
    "src": "assets/audio/voice/toto/toto-018.mp3",
    "text": "접시를 봐! 채집한 접시마다 세균 무리가 자랐어. 빈 접시는 어때?",
    "speaker": "toto",
    "duration": 5.12
  },
  "toto-019": {
    "src": "assets/audio/voice/toto/toto-019.mp3",
    "text": "흙 말고 다른 접시에도 세균 무리가 자랐는지 다시 봐!",
    "speaker": "toto",
    "duration": 3.87
  },
  "toto-020": {
    "src": "assets/audio/voice/toto/toto-020.mp3",
    "text": "깨끗해 보이던 손과 문손잡이 접시에도 무리가 자랐어!",
    "speaker": "toto",
    "duration": 4.02
  },
  "toto-021": {
    "src": "assets/audio/voice/toto/toto-021.mp3",
    "text": "맞아! 세균은 눈에 안 보여도 우리 주변 거의 모든 곳에 살아.",
    "speaker": "toto",
    "duration": 4.75
  },
  "toto-022": {
    "src": "assets/audio/voice/toto/toto-022.mp3",
    "text": "완벽한 전시야! 세균은 1000배로 확대해야 보일 만큼 가장 작아.",
    "speaker": "toto",
    "duration": 5.04
  },
  "toto-023": {
    "src": "assets/audio/voice/toto/toto-023.mp3",
    "text": "어느 생물이 가장 큰 배율에서야 보였는지 떠올려 봐! 많이 확대해야 보일수록 작은 거야.",
    "speaker": "toto",
    "duration": 6.48
  },
  "toto-024": {
    "src": "assets/audio/voice/toto/toto-024.mp3",
    "text": "1000배로 확대해야 보였던 걸 떠올려 봐!",
    "speaker": "toto",
    "duration": 2.48
  },
  "toto-025": {
    "src": "assets/audio/voice/toto/toto-025.mp3",
    "text": "표본병 세 개를 떠올려 봐!",
    "speaker": "toto",
    "duration": 1.72
  },
  "toto-026": {
    "src": "assets/audio/voice/toto/toto-026.mp3",
    "text": "배양 접시 여러 개에서 무리가 자랐던 걸 떠올려 봐!",
    "speaker": "toto",
    "duration": 3.45
  },
  "toto-027": {
    "src": "assets/audio/voice/toto/toto-027.mp3",
    "text": "찾았다! 갓 아래 줄무늬를 주름이라고 해. 「현미경으로 보기」를 눌러 더 크게 보자!",
    "speaker": "toto",
    "duration": 6.24
  },
  "toto-028": {
    "src": "assets/audio/voice/toto/toto-028.mp3",
    "text": "사진을 다시 살펴봐!",
    "speaker": "toto",
    "duration": 1.57
  },
  "toto-029": {
    "src": "assets/audio/voice/toto/toto-029.mp3",
    "text": "또렷해졌어! 이제 이름표를 알맞은 곳에 붙여 봐.",
    "speaker": "toto",
    "duration": 3.92
  },
  "toto-030": {
    "src": "assets/audio/voice/toto/toto-030.mp3",
    "text": "이름표와 사진 속 모양을 비교해 봐!",
    "speaker": "toto",
    "duration": 2.51
  },
  "toto-031": {
    "src": "assets/audio/voice/toto/toto-031.mp3",
    "text": "시간이 지나니 빵 위에 무언가 생겼지? 처음 사진과 비교해 봐!",
    "speaker": "toto",
    "duration": 4.86
  },
  "toto-032": {
    "src": "assets/audio/voice/toto/toto-032.mp3",
    "text": "나중 낙엽은 처음과 뭐가 달라졌을까? 사라진 곳을 찾아봐!",
    "speaker": "toto",
    "duration": 4.62
  },
  "toto-033": {
    "src": "assets/audio/voice/toto/toto-033.mp3",
    "text": "먼저 시간 손잡이를 끝까지 밀어 변화를 봐!",
    "speaker": "toto",
    "duration": 3.29
  },
  "toto-034": {
    "src": "assets/audio/voice/toto/toto-034.mp3",
    "text": "먼저 가운데 손잡이를 밀어 처음과 나중을 비교해 봐!",
    "speaker": "toto",
    "duration": 3.84
  },
  "toto-035": {
    "src": "assets/audio/voice/toto/toto-035.mp3",
    "text": "맞아! 처음엔 없던 곰팡이가 생겼어.",
    "speaker": "toto",
    "duration": 3.08
  },
  "toto-036": {
    "src": "assets/audio/voice/toto/toto-036.mp3",
    "text": "맞아! 그 부분이 사라졌어.",
    "speaker": "toto",
    "duration": 2.27
  },
  "toto-037": {
    "src": "assets/audio/voice/toto/toto-037.mp3",
    "text": "처음 사진과 비교해 달라진 곳을 다시 찾아봐!",
    "speaker": "toto",
    "duration": 3.42
  },
  "toto-038": {
    "src": "assets/audio/voice/toto/toto-038.mp3",
    "text": "딩동댕! 다음 자료도 볼까?",
    "speaker": "toto",
    "duration": 2.35
  },
  "toto-039": {
    "src": "assets/audio/voice/toto/toto-039.mp3",
    "text": "딩동댕! 다 풀었어!",
    "speaker": "toto",
    "duration": 1.85
  },
  "toto-040": {
    "src": "assets/audio/voice/toto/toto-040.mp3",
    "text": "10배로는 안 보였지? 세균은 1000배쯤 확대해야 보일 만큼 작아!",
    "speaker": "toto",
    "duration": 5.2
  },
  "toto-041": {
    "src": "assets/audio/voice/toto/toto-041.mp3",
    "text": "100배로는 안 보였지? 세균은 1000배쯤 확대해야 보일 만큼 작아!",
    "speaker": "toto",
    "duration": 5.02
  },
  "toto-042": {
    "src": "assets/audio/voice/toto/toto-042.mp3",
    "text": "사진 속 장소를 먼저 살펴봐! 숲속일까, 음식 위일까?",
    "speaker": "toto",
    "duration": 4.73
  },
  "toto-043": {
    "src": "assets/audio/voice/toto/toto-043.mp3",
    "text": "사진에서 표본의 모양을 찾아서, 버섯과 곰팡이 중 어느 모양과 닮았는지 비교해 봐.",
    "speaker": "toto",
    "duration": 6.35
  },
  "toto-044": {
    "src": "assets/audio/voice/toto/toto-044.mp3",
    "text": "나무 위에 무엇이 자라는지 모양을 자세히 봐!",
    "speaker": "toto",
    "duration": 3.21
  },
  "toto-045": {
    "src": "assets/audio/voice/toto/toto-045.mp3",
    "text": "빵 위에 생긴 얼룩의 모양을 자세히 봐!",
    "speaker": "toto",
    "duration": 2.74
  },
  "toto-046": {
    "src": "assets/audio/voice/toto/toto-046.mp3",
    "text": "돋보기를 천천히 움직이며 버섯 여기저기를 살펴봐! 갓 아래는 어떻게 생겼을까?",
    "speaker": "toto",
    "duration": 6.48
  },
  "toto-047": {
    "src": "assets/audio/voice/toto/toto-047.mp3",
    "text": "현미경 사진에서 줄무늬 가장자리를 따라 아주 작은 알갱이가 있는지 찾아봐.",
    "speaker": "toto",
    "duration": 5.67
  },
  "toto-048": {
    "src": "assets/audio/voice/toto/toto-048.mp3",
    "text": "초점 다이얼을 천천히 돌리면서 사진이 언제 또렷해지는지 봐!",
    "speaker": "toto",
    "duration": 4.94
  },
  "toto-049": {
    "src": "assets/audio/voice/toto/toto-049.mp3",
    "text": "이름표의 이름과 사진 속 모양을 비교해 봐. 가는 실과 동그란 모양을 하나씩 찾아봐.",
    "speaker": "toto",
    "duration": 6.66
  },
  "toto-050": {
    "src": "assets/audio/voice/toto/toto-050.mp3",
    "text": "카드 그림을 보고, 2번째(버섯)·3번째(곰팡이) 발견에서 본 것을 떠올려 봐!",
    "speaker": "toto",
    "duration": 5.77
  },
  "toto-051": {
    "src": "assets/audio/voice/toto/toto-051.mp3",
    "text": "그 특징을 버섯에서 봤는지, 곰팡이에서 봤는지 하나씩 따져 봐. 가운데 겹친 칸은 둘 다에서 본 특징을 놓는 곳이야.",
    "speaker": "toto",
    "duration": 8.91
  },
  "toto-052": {
    "src": "assets/audio/voice/toto/toto-052.mp3",
    "text": "맞아! 갓 아래 줄무늬예요. 이번에 본 곰팡이에는 없었어요.",
    "speaker": "toto",
    "duration": 5.09
  },
  "toto-053": {
    "src": "assets/audio/voice/toto/toto-053.mp3",
    "text": "맞아! 곰팡이 실 끝에 달린 동그란 주머니예요. 안에 포자가 들어 있어요.",
    "speaker": "toto",
    "duration": 5.75
  },
  "toto-054": {
    "src": "assets/audio/voice/toto/toto-054.mp3",
    "text": "맞아! 버섯도 곰팡이도 몸이 가는 실(균사)로 되어 있어요.",
    "speaker": "toto",
    "duration": 5.12
  },
  "toto-055": {
    "src": "assets/audio/voice/toto/toto-055.mp3",
    "text": "맞아! 버섯은 주름에서, 곰팡이는 동그란 주머니에서 포자를 만들어 퍼져요.",
    "speaker": "toto",
    "duration": 6.01
  },
  "toto-056": {
    "src": "assets/audio/voice/toto/toto-056.mp3",
    "text": "2번째 발견에서 돋보기로 본 줄무늬, 어디에 있었지?",
    "speaker": "toto",
    "duration": 4.13
  },
  "toto-057": {
    "src": "assets/audio/voice/toto/toto-057.mp3",
    "text": "3번째 발견에서 현미경으로 본 동그란 주머니를 떠올려 봐!",
    "speaker": "toto",
    "duration": 4.0
  },
  "toto-058": {
    "src": "assets/audio/voice/toto/toto-058.mp3",
    "text": "카드 그림의 버섯 쪽과 곰팡이 쪽에서 가는 실을 각각 찾아봐!",
    "speaker": "toto",
    "duration": 4.62
  },
  "toto-059": {
    "src": "assets/audio/voice/toto/toto-059.mp3",
    "text": "포자를 어디에서 봤는지 2번째·3번째 발견을 하나씩 떠올려 봐!",
    "speaker": "toto",
    "duration": 4.86
  },
  "toto-060": {
    "src": "assets/audio/voice/toto/toto-060.mp3",
    "text": "짚신벌레가 보이는 100배에서 세균이 보였는지 떠올려 봐!",
    "speaker": "toto",
    "duration": 4.13
  },
  "toto-061": {
    "src": "assets/audio/voice/toto/toto-061.mp3",
    "text": "다이얼을 끝까지 돌려 가장 큰 배율에서 작은 점 같은 생물을 찾아봐.",
    "speaker": "toto",
    "duration": 4.99
  },
  "toto-062": {
    "src": "assets/audio/voice/toto/toto-062.mp3",
    "text": "동그란 알갱이가 줄줄이 이어져 있어도 공 모양이야!",
    "speaker": "toto",
    "duration": 3.58
  },
  "toto-063": {
    "src": "assets/audio/voice/toto/toto-063.mp3",
    "text": "꼬리가 달려 있어도 몸이 길쭉하면 막대 모양이야.",
    "speaker": "toto",
    "duration": 3.55
  },
  "toto-064": {
    "src": "assets/audio/voice/toto/toto-064.mp3",
    "text": "면봉을 그림 위에서 쓱쓱 문지른 다음, 배양 접시 위에 지그재그로 그려 봐!",
    "speaker": "toto",
    "duration": 5.28
  },
  "toto-065": {
    "src": "assets/audio/voice/toto/toto-065.mp3",
    "text": "아무것도 묻히지 않은 접시와 채집한 접시를 나란히 비교해 봐.",
    "speaker": "toto",
    "duration": 4.21
  },
  "toto-066": {
    "src": "assets/audio/voice/toto/toto-066.mp3",
    "text": "어느 생물이 가장 큰 배율에서야 보였는지 떠올려 봐!",
    "speaker": "toto",
    "duration": 3.6
  },
  "toto-067": {
    "src": "assets/audio/voice/toto/toto-067.mp3",
    "text": "배양 접시를 떠올려 봐. 한 곳에서만 자랐었니?",
    "speaker": "toto",
    "duration": 3.34
  },
  "toto-068": {
    "src": "assets/audio/voice/toto/toto-068.mp3",
    "text": "시간 손잡이를 끝까지 밀어서 처음 사진과 비교해 봐!",
    "speaker": "toto",
    "duration": 3.66
  },
  "toto-069": {
    "src": "assets/audio/voice/toto/toto-069.mp3",
    "text": "왼쪽 위 처음 사진과 지금 사진을 번갈아 보며, 처음엔 없던 것이 생긴 곳을 찾아봐.",
    "speaker": "toto",
    "duration": 6.24
  },
  "toto-070": {
    "src": "assets/audio/voice/toto/toto-070.mp3",
    "text": "손잡이를 좌우로 밀면서 잎 가장자리와 가운데를 비교해 봐!",
    "speaker": "toto",
    "duration": 4.44
  },
  "toto-071": {
    "src": "assets/audio/voice/toto/toto-071.mp3",
    "text": "처음 사진에 있던 잎이 나중 사진에서도 그대로 있는지 한 곳씩 비교해 봐.",
    "speaker": "toto",
    "duration": 5.02
  },
  "toto-072": {
    "src": "assets/audio/voice/toto/toto-072.mp3",
    "text": "생물 이름보다 “이 상황”에서 무슨 일이 생겼는지 카드를 다시 읽어 봐!",
    "speaker": "toto",
    "duration": 5.38
  },
  "toto-073": {
    "src": "assets/audio/voice/toto/toto-073.mp3",
    "text": "그 일이 사람이나 다른 생물에게 좋은 일인지 곤란한 일인지 비교해 봐.",
    "speaker": "toto",
    "duration": 5.3
  },
  "toto-074": {
    "src": "assets/audio/voice/toto/toto-074.mp3",
    "text": "딩동댕! 먹으려던 빵에 곰팡이가 자라 변질되었어요. 이 빵은 먹지 않아요.",
    "speaker": "toto",
    "duration": 6.48
  },
  "toto-075": {
    "src": "assets/audio/voice/toto/toto-075.mp3",
    "text": "딩동댕! 유산균이 우유를 새콤한 요구르트로 바꾸는 데 도움을 줘요.",
    "speaker": "toto",
    "duration": 5.38
  },
  "toto-076": {
    "src": "assets/audio/voice/toto/toto-076.mp3",
    "text": "딩동댕! 균류와 세균이 죽은 생물의 물질을 분해하는 데 관여해요.",
    "speaker": "toto",
    "duration": 5.46
  },
  "toto-077": {
    "src": "assets/audio/voice/toto/toto-077.mp3",
    "text": "딩동댕! 짚신벌레 같은 작은 생물은 다른 물속 생물의 먹이가 되기도 해요.",
    "speaker": "toto",
    "duration": 5.9
  },
  "toto-078": {
    "src": "assets/audio/voice/toto/toto-078.mp3",
    "text": "빵을 먹으려던 사람에게 무슨 일이 생겼는지 다시 읽어 봐!",
    "speaker": "toto",
    "duration": 3.92
  },
  "toto-079": {
    "src": "assets/audio/voice/toto/toto-079.mp3",
    "text": "이 생물 덕분에 무엇을 할 수 있게 됐는지 읽어 봐!",
    "speaker": "toto",
    "duration": 3.47
  },
  "toto-080": {
    "src": "assets/audio/voice/toto/toto-080.mp3",
    "text": "죽은 낙엽이 분해되지 않고 계속 쌓이면 숲은 어떻게 될지 생각해 봐!",
    "speaker": "toto",
    "duration": 5.17
  },
  "toto-081": {
    "src": "assets/audio/voice/toto/toto-081.mp3",
    "text": "이 작은 생물이 다른 물속 생물에게 어떤 역할을 하는지 읽어 봐!",
    "speaker": "toto",
    "duration": 4.75
  },
  "toto-082": {
    "src": "assets/audio/voice/toto/toto-082.mp3",
    "text": "카드에서 생물이 무엇을 했는지 다시 읽어 봐!",
    "speaker": "toto",
    "duration": 3.37
  },
  "toto-083": {
    "src": "assets/audio/voice/toto/toto-083.mp3",
    "text": "그 결과가 우리 생활이나 몸에 좋은 일인지 곤란한 일인지 비교해 봐.",
    "speaker": "toto",
    "duration": 5.22
  },
  "toto-084": {
    "src": "assets/audio/voice/toto/toto-084.mp3",
    "text": "딩동댕! 효모라는 균류의 작용을 이용해 빵 반죽을 부풀려요.",
    "speaker": "toto",
    "duration": 5.22
  },
  "toto-085": {
    "src": "assets/audio/voice/toto/toto-085.mp3",
    "text": "딩동댕! 입속의 일부 세균이 당을 이용할 때 생긴 산이 치아 겉면을 약하게 해 충치가 생길 수 있어요.",
    "speaker": "toto",
    "duration": 7.81
  },
  "toto-086": {
    "src": "assets/audio/voice/toto/toto-086.mp3",
    "text": "효모가 반죽에 어떤 변화를 만들었는지 읽어 봐!",
    "speaker": "toto",
    "duration": 3.45
  },
  "toto-087": {
    "src": "assets/audio/voice/toto/toto-087.mp3",
    "text": "세균이 만든 산이 이에 어떤 일을 했는지 읽어 봐!",
    "speaker": "toto",
    "duration": 3.45
  },
  "toto-088": {
    "src": "assets/audio/voice/toto/toto-088.mp3",
    "text": "예상이 맞았어! 이 가루에는 살아 있는 유산균이 들어 있어요. 유산균은 우유 속 당을 이용해 젖산을 만드는 세균이에요.",
    "speaker": "toto",
    "duration": 8.99
  },
  "toto-089": {
    "src": "assets/audio/voice/toto/toto-089.mp3",
    "text": "예상과 달랐지만 괜찮아. 결과를 보고 생각을 고치면 돼. 이 가루에는 살아 있는 유산균이 들어 있어요. 유산균은 우유 속 당을 이용해 젖산을 만드는 세균이에요.",
    "speaker": "toto",
    "duration": 12.49
  },
  "toto-090": {
    "src": "assets/audio/voice/toto/toto-090.mp3",
    "text": "무엇을 담았나요? 우유, 살아 있는 유산균, 만들 음식이 제자리에 있는지 살펴봐요.",
    "speaker": "toto",
    "duration": 6.69
  },
  "toto-091": {
    "src": "assets/audio/voice/toto/toto-091.mp3",
    "text": "병 카드를 눌러 각 생물이 하는 일을 먼저 읽어 봐!",
    "speaker": "toto",
    "duration": 3.4
  },
  "toto-092": {
    "src": "assets/audio/voice/toto/toto-092-v2.mp3",
    "text": "효모 카드를 다시 읽어 봐. 효모가 반죽 속 당을 이용하면 무엇이 생길까?",
    "speaker": "toto",
    "duration": 6.24
  },
  "toto-093": {
    "src": "assets/audio/voice/toto/toto-093.mp3",
    "text": "예상이 맞았어! 효모라는 균류가 반죽 속 당을 이용할 때 생긴 기체가 반죽을 부풀려요.",
    "speaker": "toto",
    "duration": 6.69
  },
  "toto-094": {
    "src": "assets/audio/voice/toto/toto-094.mp3",
    "text": "예상과 달랐지만 괜찮아. 결과를 보고 생각을 고치면 돼. 효모라는 균류가 반죽 속 당을 이용할 때 생긴 기체가 반죽을 부풀려요.",
    "speaker": "toto",
    "duration": 10.16
  },
  "toto-095": {
    "src": "assets/audio/voice/toto/toto-095.mp3",
    "text": "이 병의 생물이 요구르트 사례에서 무엇을 했는지 떠올려 봐. 빵 반죽에서도 같을까?",
    "speaker": "toto",
    "duration": 6.27
  },
  "toto-096": {
    "src": "assets/audio/voice/toto/toto-096.mp3",
    "text": "카드를 눌러 어떤 카드가 생물의 작용인지 먼저 읽어 봐!",
    "speaker": "toto",
    "duration": 4.15
  },
  "toto-097": {
    "src": "assets/audio/voice/toto/toto-097-v2.mp3",
    "text": "4단원 낙엽 조사를 떠올려 봐. 균류와 세균은 낙엽에 무슨 일을 했을까?",
    "speaker": "toto",
    "duration": 6.16
  },
  "toto-098": {
    "src": "assets/audio/voice/toto/toto-098.mp3",
    "text": "예상이 맞았어! 균류와 세균은 죽은 생물의 물질을 분해하는 데 관여해요.",
    "speaker": "toto",
    "duration": 5.41
  },
  "toto-099": {
    "src": "assets/audio/voice/toto/toto-099.mp3",
    "text": "예상과 달랐지만 괜찮아. 결과를 보고 생각을 고치면 돼. 균류와 세균은 죽은 생물의 물질을 분해하는 데 관여해요.",
    "speaker": "toto",
    "duration": 8.93
  },
  "toto-100": {
    "src": "assets/audio/voice/toto/toto-100.mp3",
    "text": "이 카드는 생물이 하는 일일까, 아니면 결과 모습일까? 카드 설명을 다시 읽어 봐.",
    "speaker": "toto",
    "duration": 6.32
  },
  "villain-M1-1": {
    "src": "assets/audio/voice/lens/villain-M1-1.mp3",
    "text": "버섯 표본에 초점을 맞췄어? 내 렌즈 캡 작전 실패야!",
    "speaker": "lens",
    "duration": 4.34
  },
  "villain-M1-2": {
    "src": "assets/audio/voice/lens/villain-M1-2.mp3",
    "text": "다음엔 버섯 옆에 내 얼굴을 크게 붙여야지!",
    "speaker": "lens",
    "duration": 3.03
  },
  "villain-M1-3": {
    "src": "assets/audio/voice/lens/villain-M1-3.mp3",
    "text": "앗, 렌즈 캡이 헐거워!",
    "speaker": "lens",
    "duration": 1.8
  },
  "villain-M1-4": {
    "src": "assets/audio/voice/lens/villain-M1-4.mp3",
    "text": "버섯 그림이 또렷해지잖아!",
    "speaker": "lens",
    "duration": 1.91
  },
  "villain-M1-5": {
    "src": "assets/audio/voice/lens/villain-M1-5.mp3",
    "text": "쳇, 표본은 돌려줄게. 내 초점이나 잡아야지!",
    "speaker": "lens",
    "duration": 3.92
  },
  "villain-M2-1": {
    "src": "assets/audio/voice/lens/villain-M2-1.mp3",
    "text": "물 한 방울 속 생물까지 찾아냈어? 내 덮개를 어떻게 지나갔지?",
    "speaker": "lens",
    "duration": 4.49
  },
  "villain-M2-2": {
    "src": "assets/audio/voice/lens/villain-M2-2.mp3",
    "text": "짚신벌레한테 내 비밀을 말하지 마!",
    "speaker": "lens",
    "duration": 2.27
  },
  "villain-M2-3": {
    "src": "assets/audio/voice/lens/villain-M2-3.mp3",
    "text": "앗, 관찰창 덮개가 들렸어!",
    "speaker": "lens",
    "duration": 2.06
  },
  "villain-M2-4": {
    "src": "assets/audio/voice/lens/villain-M2-4.mp3",
    "text": "작은 생물이 다시 보이잖아!",
    "speaker": "lens",
    "duration": 1.78
  },
  "villain-M2-5": {
    "src": "assets/audio/voice/lens/villain-M2-5.mp3",
    "text": "흥, 연못 관찰창은 열어 둘게!",
    "speaker": "lens",
    "duration": 2.8
  },
  "villain-M3-1": {
    "src": "assets/audio/voice/lens/villain-M3-1.mp3",
    "text": "세균? 눈에 안 보이니까 그런 건 없는 거야!",
    "speaker": "lens",
    "duration": 3.58
  },
  "villain-M3-2": {
    "src": "assets/audio/voice/lens/villain-M3-2.mp3",
    "text": "현미경 배율 다이얼은 내가 꽉 잠가 놨지!",
    "speaker": "lens",
    "duration": 2.8
  },
  "villain-M3-3": {
    "src": "assets/audio/voice/lens/villain-M3-3.mp3",
    "text": "앗, 배율이 1000배까지 올라가잖아!",
    "speaker": "lens",
    "duration": 2.51
  },
  "villain-M3-4": {
    "src": "assets/audio/voice/lens/villain-M3-4.mp3",
    "text": "공, 막대, 나선… 진짜 꼬물꼬물 있잖아!",
    "speaker": "lens",
    "duration": 4.7
  },
  "villain-M3-5": {
    "src": "assets/audio/voice/lens/villain-M3-5.mp3",
    "text": "쳇, 안 보인다고 없는 게 아니었네. 다이얼은 돌려줄게!",
    "speaker": "lens",
    "duration": 4.18
  },
  "villain-M4-1": {
    "src": "assets/audio/voice/lens/villain-M4-1.mp3",
    "text": "요구르트와 곰팡이 사건을 구분했어? 이름표를 섞어 놨는데!",
    "speaker": "lens",
    "duration": 4.36
  },
  "villain-M4-2": {
    "src": "assets/audio/voice/lens/villain-M4-2.mp3",
    "text": "다음엔 요구르트 통에 내 이름을 써 두지!",
    "speaker": "lens",
    "duration": 2.48
  },
  "villain-M4-3": {
    "src": "assets/audio/voice/lens/villain-M4-3.mp3",
    "text": "앗, 유산균 이름표가 제자리로!",
    "speaker": "lens",
    "duration": 2.27
  },
  "villain-M4-4": {
    "src": "assets/audio/voice/lens/villain-M4-4.mp3",
    "text": "내가 뒤집은 사건 카드가 펼쳐졌어!",
    "speaker": "lens",
    "duration": 2.4
  },
  "villain-M4-5": {
    "src": "assets/audio/voice/lens/villain-M4-5.mp3",
    "text": "흥, 기록은 가져. 요구르트는 남겨 줘!",
    "speaker": "lens",
    "duration": 3.03
  },
  "villain-M5-1": {
    "src": "assets/audio/voice/lens/villain-M5-1-v2.mp3",
    "text": "요구르트에 빵에 퇴비까지 만들었어? 유산균을 숨겨 놨는데!",
    "speaker": "lens",
    "duration": 5.43
  },
  "villain-M5-2": {
    "src": "assets/audio/voice/lens/villain-M5-2-v2.mp3",
    "text": "나도 빵 한 조각만 줘! 눈으로만 먹기 싫어!",
    "speaker": "lens",
    "duration": 4.31
  },
  "villain-M5-3": {
    "src": "assets/audio/voice/lens/villain-M5-3-v2.mp3",
    "text": "앗, 숨긴 유산균 가루가 솔솔!",
    "speaker": "lens",
    "duration": 3.45
  },
  "villain-M5-4": {
    "src": "assets/audio/voice/lens/villain-M5-4-v2.mp3",
    "text": "빵 반죽까지 빵빵하게 부풀잖아!",
    "speaker": "lens",
    "duration": 3.45
  },
  "villain-M5-5": {
    "src": "assets/audio/voice/lens/villain-M5-5-v2.mp3",
    "text": "쳇, 작업실은 돌려줄게. 다음엔 나도 같이 만들래!",
    "speaker": "lens",
    "duration": 5.51
  },
  "toto-101": {
    "src": "assets/audio/voice/toto/toto-101.mp3",
    "text": "포자 세 개를 잡았어! 주름에 붙은 이 작은 알갱이가 포자야. 찰칵, 사진도 남겼어.",
    "speaker": "toto",
    "duration": 6.64
  },
  "toto-102": {
    "src": "assets/audio/voice/toto/toto-102.mp3",
    "text": "이름표를 다 붙였어! 가는 실은 균사, 동그란 주머니 안에는 포자가 들어 있어. 찰칵!",
    "speaker": "toto",
    "duration": 7.05
  },
  "toto-map-1": {
    "src": "assets/audio/voice/toto/toto-map-1.mp3",
    "text": "다음은 버섯숲 표본실이에요. 아래 화살표나 키보드 방향키로 걸어요.",
    "speaker": "toto",
    "duration": 5.43
  },
  "toto-map-2": {
    "src": "assets/audio/voice/toto/toto-map-2.mp3",
    "text": "다음은 연못 관찰소예요. 아래 화살표나 키보드 방향키로 걸어요.",
    "speaker": "toto",
    "duration": 5.25
  },
  "toto-map-3": {
    "src": "assets/audio/voice/toto/toto-map-3.mp3",
    "text": "다음은 자료 연구실이에요. 아래 화살표나 키보드 방향키로 걸어요.",
    "speaker": "toto",
    "duration": 5.25
  },
  "toto-map-4": {
    "src": "assets/audio/voice/toto/toto-map-4.mp3",
    "text": "다음은 생활마을이에요. 아래 화살표나 키보드 방향키로 걸어요.",
    "speaker": "toto",
    "duration": 4.99
  },
  "toto-map-5": {
    "src": "assets/audio/voice/toto/toto-map-5.mp3",
    "text": "다음은 BIO 작업실이에요. 아래 화살표나 키보드 방향키로 걸어요.",
    "speaker": "toto",
    "duration": 5.3
  },
  "toto-map-6": {
    "src": "assets/audio/voice/toto/toto-map-6.mp3",
    "text": "다음은 중앙 연구소예요. 아래 화살표나 키보드 방향키로 걸어요.",
    "speaker": "toto",
    "duration": 5.15
  },
  "toto-map-7": {
    "src": "assets/audio/voice/toto/toto-map-7.mp3",
    "text": "연구소를 복구하면 이웃이 돌아와요. 악당을 만나면 가까이에서 공격 버튼이나 J·스페이스바를 눌러요.",
    "speaker": "toto",
    "duration": 8.46
  },
  "discovery-M1-1": {
    "src": "assets/audio/voice/moa/discovery-M1-1.mp3",
    "text": "버섯은 숲속 죽은 나무에서, 곰팡이는 축축한 빵에서 찾았어요. 이제 하나씩 크게 들여다봐요!",
    "speaker": "moa",
    "duration": 7.65
  },
  "discovery-M1-2": {
    "src": "assets/audio/voice/moa/discovery-M1-2-20261123.mp3",
    "text": "이 버섯 모형에서는 갓 아래 주름을 볼 수 있어요. 이 버섯은 주름에서 아주 작은 알갱이, 포자를 만들어요. 포자가 알맞은 곳에 닿으면 새 버섯이 자랄 수 있어요.",
    "speaker": "moa",
    "duration": 12.199184
  },
  "discovery-M1-3": {
    "src": "assets/audio/voice/moa/discovery-M1-3.mp3",
    "text": "곰팡이 몸은 가는 실(균사)로 되어 있어요. 실 끝 동그란 주머니(포자주머니) 안에 포자가 들어 있어요.",
    "speaker": "moa",
    "duration": 7.92
  },
  "discovery-M1-4": {
    "src": "assets/audio/voice/moa/discovery-M1-4.mp3",
    "text": "버섯과 곰팡이는 생김새가 달라도 둘 다 가는 실(균사)로 된 몸과 포자가 있어요. 이런 생물을 균류라고 해요.",
    "speaker": "moa",
    "duration": 8.86
  },
  "discovery-M2-1": {
    "src": "assets/audio/voice/moa/discovery-M2-1.mp3",
    "text": "연못의 장소와 한 방울 표본 준비 과정을 남겼어요.",
    "speaker": "moa",
    "duration": 3.81
  },
  "discovery-M2-2": {
    "src": "assets/audio/voice/moa/discovery-M2-2.mp3",
    "text": "물에서 관찰한 해캄의 길게 이어진 모습을 기록했어요. 해캄은 초록색이고 여러 마디가 실처럼 이어져 있어요.",
    "speaker": "moa",
    "duration": 8.1
  },
  "discovery-M2-3": {
    "src": "assets/audio/voice/moa/discovery-M2-3.mp3",
    "text": "같은 짚신벌레의 서로 다른 두 위치를 기록했어요. 짚신벌레는 몸 둘레의 가는 털(섬모)을 움직여 이동해요.",
    "speaker": "moa",
    "duration": 8.41
  },
  "discovery-M2-4": {
    "src": "assets/audio/voice/moa/discovery-M2-4.mp3",
    "text": "해캄 관찰 사진과 짚신벌레의 움직임을 정리했어요. 두 생물은 물에서 만나지만 생김새와 움직임이 달라요.",
    "speaker": "moa",
    "duration": 8.1
  },
  "discovery-M3-1": {
    "src": "assets/audio/voice/moa/discovery-M3-1-20261123.mp3",
    "text": "세균은 짚신벌레보다 훨씬 작아요. 이 모형에서는 1000배 시야로 살펴봤어요. 실제 관찰은 표본과 현미경 상태에 따라 달라요.",
    "speaker": "moa",
    "duration": 10.213878
  },
  "discovery-M3-2": {
    "src": "assets/audio/voice/moa/discovery-M3-2.mp3",
    "text": "세균은 공 모양, 막대 모양, 나선 모양처럼 여러 가지 모양이 있어요. 꼬리(편모)가 있는 세균도 있어요. 색은 구별하기 쉽게 칠한 거예요.",
    "speaker": "moa",
    "duration": 10.58
  },
  "discovery-M3-3": {
    "src": "assets/audio/voice/moa/discovery-M3-3.mp3",
    "text": "손·흙·물·문손잡이·음식처럼 여러 곳에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 10.37
  },
  "discovery-M3-4": {
    "src": "assets/audio/voice/moa/discovery-M3-4.mp3",
    "text": "세균은 균류나 짚신벌레보다 훨씬 작고, 공·막대·나선처럼 여러 모양이 있으며, 흙·물·우리 몸처럼 여러 곳에 살아요.",
    "speaker": "moa",
    "duration": 10.45
  },
  "discovery-M4-1": {
    "src": "assets/audio/voice/moa/discovery-M4-1.mp3",
    "text": "빵의 변화 전후와 달라진 곳을 기록했어요.",
    "speaker": "moa",
    "duration": 3.24
  },
  "discovery-M4-2": {
    "src": "assets/audio/voice/moa/discovery-M4-2.mp3",
    "text": "낙엽의 변화와 분해에 관한 조사 자료를 연결했어요.",
    "speaker": "moa",
    "duration": 3.66
  },
  "discovery-M4-3": {
    "src": "assets/audio/voice/moa/discovery-M4-3.mp3",
    "text": "네 생활 사건을 목적과 상황에 맞게 비교했어요.",
    "speaker": "moa",
    "duration": 3.55
  },
  "discovery-M4-4": {
    "src": "assets/audio/voice/moa/discovery-M4-4.mp3",
    "text": "여섯 사건을 비교하고 상황에 따라 설명하는 생활 보고서를 완성했어요. 세균 때문에 생기는 충치처럼 우리 몸에 해로운 영향도 있어요.",
    "speaker": "moa",
    "duration": 9.3
  },
  "discovery-M5-1": {
    "src": "assets/audio/voice/moa/discovery-M5-1.mp3",
    "text": "우유가 걸쭉하고 새콤한 요구르트로 변했어요. 유산균이 우유 속 당을 이용해 젖산을 만들면서 생긴 변화예요. 요구르트를 만들 때 유산균이 우유 속 당을 바꾸는 이런 작용은 발효의 한 예예요.",
    "speaker": "moa",
    "duration": 14.52
  },
  "discovery-M5-2": {
    "src": "assets/audio/voice/moa/discovery-M5-2.mp3",
    "text": "균류의 작용을 이용하는 두 번째 설계도도 완성했어요.",
    "speaker": "moa",
    "duration": 3.63
  },
  "discovery-M5-3": {
    "src": "assets/audio/voice/moa/discovery-M5-3.mp3",
    "text": "낙엽의 분해 작용을 설계에 적용했어요. 사람들은 이런 작용을 이용해 텃밭에 줄 퇴비를 만들어요.",
    "speaker": "moa",
    "duration": 7.21
  },
  "discovery-M5-4": {
    "src": "assets/audio/voice/moa/discovery-M5-4.mp3",
    "text": "내 설계와 실제 근거가 담긴 생명과학 소개 카드가 완성됐어요.",
    "speaker": "moa",
    "duration": 4.83
  },
  "term-1": {
    "src": "assets/audio/voice/moa/term-1.mp3",
    "text": "버섯과 곰팡이가 속한 생물 무리예요. 여기서 관찰한 두 표본의 몸은 가는 실인 균사로 이루어져 있어요.",
    "speaker": "moa",
    "duration": 7.65
  },
  "term-2": {
    "src": "assets/audio/voice/moa/term-2.mp3",
    "text": "버섯과 곰팡이의 몸을 이루는 가는 실 모양 부분이에요.",
    "speaker": "moa",
    "duration": 3.92
  },
  "term-3": {
    "src": "assets/audio/voice/moa/term-3.mp3",
    "text": "이번 버섯의 갓 아래에 나란히 있는 얇은 부분이에요. 이 버섯은 주름 표면에서 포자를 만들어요.",
    "speaker": "moa",
    "duration": 7.31
  },
  "term-4": {
    "src": "assets/audio/voice/moa/term-4.mp3",
    "text": "이번 곰팡이에서 실 끝에 보인 둥근 부분이에요. 그 안에 포자가 들어 있어요.",
    "speaker": "moa",
    "duration": 5.75
  },
  "term-5": {
    "src": "assets/audio/voice/moa/term-5.mp3",
    "text": "균류가 퍼지고 자라는 데 쓰이는 작은 부분이에요. 알맞은 조건에서 새로운 균사로 자랄 수 있어요.",
    "speaker": "moa",
    "duration": 6.97
  },
  "term-6": {
    "src": "assets/audio/voice/moa/term-6.mp3",
    "text": "해캄과 짚신벌레처럼 여러 가지 생물이 속한 무리예요. 두 표본은 물에서 살지만 모양과 움직임이 달라요.",
    "speaker": "moa",
    "duration": 8.05
  },
  "term-7": {
    "src": "assets/audio/voice/moa/term-7.mp3",
    "text": "짚신벌레의 몸 둘레에 난 가는 털 같은 부분이에요. 섬모를 움직여 물속에서 이동해요.",
    "speaker": "moa",
    "duration": 6.4
  },
  "term-8": {
    "src": "assets/audio/voice/moa/term-8.mp3",
    "text": "매우 작은 생물이에요. 모양과 사는 곳이 다양하며, 우리 생활에 도움이 되는 경우도 있어요.",
    "speaker": "moa",
    "duration": 6.43
  },
  "term-9": {
    "src": "assets/audio/voice/moa/term-9.mp3",
    "text": "낙엽 속 물질이 더 단순한 물질로 바뀌는 과정이에요. 균류와 세균 등이 이 과정에 관여해요.",
    "speaker": "moa",
    "duration": 7.18
  },
  "term-10": {
    "src": "assets/audio/voice/moa/term-10.mp3",
    "text": "음식의 냄새나 색, 맛 등이 달라져 먹기 어려워지는 일이에요. 상한 음식은 맛보지 않아요.",
    "speaker": "moa",
    "duration": 7.0
  },
  "term-11": {
    "src": "assets/audio/voice/moa/term-11.mp3",
    "text": "입속의 일부 세균이 당을 이용하며 만든 산 때문에 치아가 손상되는 일이에요.",
    "speaker": "moa",
    "duration": 5.46
  },
  "term-12": {
    "src": "assets/audio/voice/moa/term-12.mp3",
    "text": "당을 이용해 젖산을 만드는 세균이에요. 요구르트를 만들 때는 알맞은 종류의 식품용 유산균을 써요.",
    "speaker": "moa",
    "duration": 7.47
  },
  "term-13": {
    "src": "assets/audio/voice/moa/term-13.mp3",
    "text": "작은 균류예요. 빵을 만들 때 효모가 만든 기체가 반죽을 부풀게 해요.",
    "speaker": "moa",
    "duration": 5.85
  },
  "term-14": {
    "src": "assets/audio/voice/moa/term-14.mp3",
    "text": "이 활동에서는 미생물이 재료를 바꾸는 작용을 음식 만들기에 이용해요. 유산균으로 요구르트를 만들고, 효모로 빵 반죽을 부풀려요.",
    "speaker": "moa",
    "duration": 9.82
  },
  "toto-review-01": {
    "src": "assets/audio/voice/toto/toto-review-01.mp3",
    "text": "찾았다! 이 버섯 모형의 갓 아래 줄무늬를 주름이라고 해. 「현미경으로 보기」를 눌러 더 크게 보자!",
    "speaker": "toto",
    "duration": 7.47102
  },
  "toto-review-02": {
    "src": "assets/audio/voice/toto/toto-review-02.mp3",
    "text": "이 버섯 모형의 주름에 붙은 작은 알갱이가 포자야. 관찰 사진을 남겼어.",
    "speaker": "toto",
    "duration": 6.086531
  },
  "toto-review-03": {
    "src": "assets/audio/voice/toto/toto-review-03.mp3",
    "text": "맞아! 이번에 본 버섯은 주름에서, 곰팡이는 동그란 주머니에서 포자를 만들어 퍼져요.",
    "speaker": "toto",
    "duration": 7.079184
  },
  "toto-review-04": {
    "src": "assets/audio/voice/toto/toto-review-04.mp3",
    "text": "예상과 같았어! 이 모형에서는 1000배 시야로 세균을 살펴봐. 실제 관찰은 표본과 현미경 상태에 따라 달라.",
    "speaker": "toto",
    "duration": 8.829388
  },
  "toto-review-05": {
    "src": "assets/audio/voice/toto/toto-review-05.mp3",
    "text": "예상과 달랐구나. 이 모형에서는 1000배 시야로 세균을 살펴봐. 실제 관찰은 표본과 현미경 상태에 따라 달라.",
    "speaker": "toto",
    "duration": 9.195102
  },
  "toto-review-06": {
    "src": "assets/audio/voice/toto/toto-review-06.mp3",
    "text": "완벽한 전시야! 이번 모형에서 본 세균은 짚신벌레보다 훨씬 작아.",
    "speaker": "toto",
    "duration": 5.694694
  },
  "toto-review-07": {
    "src": "assets/audio/voice/toto/toto-review-07.mp3",
    "text": "이번 모형에서 짚신벌레와 세균의 크기를 비교한 걸 떠올려 봐!",
    "speaker": "toto",
    "duration": 4.649796
  },
  "toto-culture-01": {
    "src": "assets/audio/voice/toto/toto-culture-01.mp3",
    "text": "이번에 고른 손바닥·화분 흙·연못 물 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 8.437551
  },
  "toto-culture-02": {
    "src": "assets/audio/voice/toto/toto-culture-02.mp3",
    "text": "이번에 고른 손바닥·화분 흙·연못 물 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 9.560816
  },
  "toto-culture-03": {
    "src": "assets/audio/voice/toto/toto-culture-03.mp3",
    "text": "이번에 고른 손바닥·화분 흙·문손잡이 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 8.85551
  },
  "toto-culture-04": {
    "src": "assets/audio/voice/toto/toto-culture-04.mp3",
    "text": "이번에 고른 손바닥·화분 흙·문손잡이 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 9.926531
  },
  "toto-culture-05": {
    "src": "assets/audio/voice/toto/toto-culture-05.mp3",
    "text": "이번에 고른 손바닥·화분 흙·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 8.907755
  },
  "toto-culture-06": {
    "src": "assets/audio/voice/toto/toto-culture-06.mp3",
    "text": "이번에 고른 손바닥·화분 흙·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 11.206531
  },
  "toto-culture-07": {
    "src": "assets/audio/voice/toto/toto-culture-07.mp3",
    "text": "이번에 고른 손바닥·연못 물·문손잡이 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 8.803265
  },
  "toto-culture-08": {
    "src": "assets/audio/voice/toto/toto-culture-08.mp3",
    "text": "이번에 고른 손바닥·연못 물·문손잡이 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.004898
  },
  "toto-culture-09": {
    "src": "assets/audio/voice/toto/toto-culture-09.mp3",
    "text": "이번에 고른 손바닥·연못 물·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 8.829388
  },
  "toto-culture-10": {
    "src": "assets/audio/voice/toto/toto-culture-10.mp3",
    "text": "이번에 고른 손바닥·연못 물·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 9.769796
  },
  "toto-culture-11": {
    "src": "assets/audio/voice/toto/toto-culture-11.mp3",
    "text": "이번에 고른 손바닥·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 9.639184
  },
  "toto-culture-12": {
    "src": "assets/audio/voice/toto/toto-culture-12.mp3",
    "text": "이번에 고른 손바닥·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 9.874286
  },
  "toto-culture-13": {
    "src": "assets/audio/voice/toto/toto-culture-13.mp3",
    "text": "이번에 고른 화분 흙·연못 물·문손잡이 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 8.933878
  },
  "toto-culture-14": {
    "src": "assets/audio/voice/toto/toto-culture-14.mp3",
    "text": "이번에 고른 화분 흙·연못 물·문손잡이 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.971429
  },
  "toto-culture-15": {
    "src": "assets/audio/voice/toto/toto-culture-15-20261205.mp3",
    "text": "이번에 고른 화분 흙·연못 물·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 8.98
  },
  "toto-culture-16": {
    "src": "assets/audio/voice/toto/toto-culture-16.mp3",
    "text": "이번에 고른 화분 흙·연못 물·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.475102
  },
  "toto-culture-17": {
    "src": "assets/audio/voice/toto/toto-culture-17.mp3",
    "text": "이번에 고른 화분 흙·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 8.881633
  },
  "toto-culture-18": {
    "src": "assets/audio/voice/toto/toto-culture-18.mp3",
    "text": "이번에 고른 화분 흙·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 9.978776
  },
  "toto-culture-19": {
    "src": "assets/audio/voice/toto/toto-culture-19.mp3",
    "text": "이번에 고른 연못 물·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 9.142857
  },
  "toto-culture-20": {
    "src": "assets/audio/voice/toto/toto-culture-20.mp3",
    "text": "이번에 고른 연못 물·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.44898
  },
  "toto-culture-21": {
    "src": "assets/audio/voice/toto/toto-culture-21.mp3",
    "text": "이번에 고른 손바닥·화분 흙·연못 물·문손잡이 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.109388
  },
  "toto-culture-22": {
    "src": "assets/audio/voice/toto/toto-culture-22.mp3",
    "text": "이번에 고른 손바닥·화분 흙·연못 물·문손잡이 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.684082
  },
  "toto-culture-23": {
    "src": "assets/audio/voice/toto/toto-culture-23.mp3",
    "text": "이번에 고른 손바닥·화분 흙·연못 물·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.213878
  },
  "toto-culture-24": {
    "src": "assets/audio/voice/toto/toto-culture-24.mp3",
    "text": "이번에 고른 손바닥·화분 흙·연못 물·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.553469
  },
  "toto-culture-25": {
    "src": "assets/audio/voice/toto/toto-culture-25.mp3",
    "text": "이번에 고른 손바닥·화분 흙·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.004898
  },
  "toto-culture-26": {
    "src": "assets/audio/voice/toto/toto-culture-26.mp3",
    "text": "이번에 고른 손바닥·화분 흙·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 11.41551
  },
  "toto-culture-27": {
    "src": "assets/audio/voice/toto/toto-culture-27.mp3",
    "text": "이번에 고른 손바닥·연못 물·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.814694
  },
  "toto-culture-28": {
    "src": "assets/audio/voice/toto/toto-culture-28.mp3",
    "text": "이번에 고른 손바닥·연못 물·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 11.049796
  },
  "toto-culture-29": {
    "src": "assets/audio/voice/toto/toto-culture-29.mp3",
    "text": "이번에 고른 화분 흙·연못 물·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 10.840816
  },
  "toto-culture-30": {
    "src": "assets/audio/voice/toto/toto-culture-30.mp3",
    "text": "이번에 고른 화분 흙·연못 물·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 11.075918
  },
  "toto-culture-31": {
    "src": "assets/audio/voice/toto/toto-culture-31.mp3",
    "text": "이번에 고른 손바닥·화분 흙·연못 물·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 흙 이외의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 11.755102
  },
  "toto-culture-32": {
    "src": "assets/audio/voice/toto/toto-culture-32.mp3",
    "text": "이번에 고른 손바닥·화분 흙·연못 물·문손잡이·먹다 남은 빵 접시를 빈 접시와 비교해 봐. 눈에 깨끗해 보였던 곳의 접시에도 무리가 있니?",
    "speaker": "toto",
    "duration": 12.042449
  },
  "discovery-M3-3-hand-soil-pond": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-soil-pond.mp3",
    "text": "손바닥·화분 흙·연못 물에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 10.08
  },
  "discovery-M3-3-hand-soil-knob": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-soil-knob.mp3",
    "text": "손바닥·화분 흙·문손잡이에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 9.51
  },
  "discovery-M3-3-hand-soil-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-soil-bread.mp3",
    "text": "손바닥·화분 흙·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 9.85
  },
  "discovery-M3-3-hand-pond-knob": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-pond-knob.mp3",
    "text": "손바닥·연못 물·문손잡이에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 9.69
  },
  "discovery-M3-3-hand-pond-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-pond-bread.mp3",
    "text": "손바닥·연못 물·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 10.97
  },
  "discovery-M3-3-hand-knob-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-knob-bread.mp3",
    "text": "손바닥·문손잡이·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 9.35
  },
  "discovery-M3-3-soil-pond-knob": {
    "src": "assets/audio/voice/moa/discovery-M3-3-soil-pond-knob.mp3",
    "text": "화분 흙·연못 물·문손잡이에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 9.51
  },
  "discovery-M3-3-soil-pond-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-soil-pond-bread.mp3",
    "text": "화분 흙·연못 물·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 9.69
  },
  "discovery-M3-3-soil-knob-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-soil-knob-bread.mp3",
    "text": "화분 흙·문손잡이·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 9.35
  },
  "discovery-M3-3-pond-knob-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-pond-knob-bread.mp3",
    "text": "연못 물·문손잡이·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 9.93
  },
  "discovery-M3-3-hand-soil-pond-knob": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-soil-pond-knob.mp3",
    "text": "손바닥·화분 흙·연못 물·문손잡이에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 10.79
  },
  "discovery-M3-3-hand-soil-pond-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-soil-pond-bread.mp3",
    "text": "손바닥·화분 흙·연못 물·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 12.41
  },
  "discovery-M3-3-hand-soil-knob-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-soil-knob-bread.mp3",
    "text": "손바닥·화분 흙·문손잡이·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 10.79
  },
  "discovery-M3-3-hand-pond-knob-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-pond-knob-bread.mp3",
    "text": "손바닥·연못 물·문손잡이·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 11.44
  },
  "discovery-M3-3-soil-pond-knob-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-soil-pond-knob-bread.mp3",
    "text": "화분 흙·연못 물·문손잡이·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 10.55
  },
  "discovery-M3-3-hand-soil-pond-knob-bread": {
    "src": "assets/audio/voice/moa/discovery-M3-3-hand-soil-pond-knob-bread.mp3",
    "text": "손바닥·화분 흙·연못 물·문손잡이·먹다 남은 빵에서 채집한 접시에 세균 무리가 자랐어요. 세균은 우리 주변 거의 모든 곳에 살아요.",
    "speaker": "moa",
    "duration": 12.72
  },
  "toto-hint-M2-1-1-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-1-1-20261225.mp3",
    "text": "먼저 연못 그림에서 물을 뜰 곳을 하나 골라 봐!",
    "speaker": "toto",
    "duration": 4.0
  },
  "toto-hint-M2-1-2-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-1-2-20261225.mp3",
    "text": "장소를 고른 다음 스포이드로 물을 담고, 유리판으로 옮기는 순서를 떠올려 봐.",
    "speaker": "toto",
    "duration": 6.01
  },
  "toto-hint-M2-2-1-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-2-1-20261225.mp3",
    "text": "현미경으로 바꾼 다음 초점 손잡이를 천천히 돌려 봐!",
    "speaker": "toto",
    "duration": 4.15
  },
  "toto-hint-M2-2-2-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-2-2-20261225.mp3",
    "text": "해캄의 마디가 또렷해질 때까지 초점을 맞추고 관찰 사진을 남겨 봐.",
    "speaker": "toto",
    "duration": 5.28
  },
  "toto-hint-M2-3-1-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-3-1-20261225.mp3",
    "text": "처음 사진을 찍고, 짚신벌레가 움직인 다음에 나중 사진을 찍어 봐!",
    "speaker": "toto",
    "duration": 5.28
  },
  "toto-hint-M2-3-2-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-3-2-20261225.mp3",
    "text": "점선과 지금 몸을 견주어 보고, 현미경에서는 몸 바깥쪽을 천천히 살펴봐.",
    "speaker": "toto",
    "duration": 6.32
  },
  "toto-hint-M2-4-1-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-4-1-20261225.mp3",
    "text": "카드를 하나 골라 해캄 이야기인지, 짚신벌레 이야기인지 먼저 생각해 봐!",
    "speaker": "toto",
    "duration": 5.51
  },
  "toto-hint-M2-4-2-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-4-2-20261225.mp3",
    "text": "앞에서 찍은 해캄 사진과 짚신벌레 사진을 떠올리며 카드를 다시 견주어 봐.",
    "speaker": "toto",
    "duration": 5.93
  },
  "toto-hint-M5-1-1-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M5-1-1-20261225.mp3",
    "text": "발효기에 넣을 재료와 병을 하나씩 골라 봐!",
    "speaker": "toto",
    "duration": 3.53
  },
  "toto-hint-M5-1-2-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M5-1-2-20261225.mp3",
    "text": "넣는 것을 바꿔 가며 결과가 어떻게 달라지는지 견주어 봐.",
    "speaker": "toto",
    "duration": 4.65
  },
  "toto-hint-M5-4-1-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M5-4-1-20261225.mp3",
    "text": "소개할 사례 카드를 하나 골라 근거를 먼저 읽어 봐!",
    "speaker": "toto",
    "duration": 3.76
  },
  "toto-hint-M5-4-2-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M5-4-2-20261225.mp3",
    "text": "그 사례를 만들 때 어떤 생물이 일했는지 앞에서 한 설계를 떠올려 봐.",
    "speaker": "toto",
    "duration": 5.28
  },
  "toto-empty-M5-2-20261225": {
    "src": "assets/audio/voice/toto/toto-empty-M5-2-20261225.mp3",
    "text": "아무것도 넣지 않으니 반죽이 그대로야. 이번엔 다른 카드로 해 볼까?",
    "speaker": "toto",
    "duration": 5.36
  },
  "toto-same-M5-1-milk-20261225": {
    "src": "assets/audio/voice/toto/toto-same-M5-1-milk-20261225.mp3",
    "text": "예상이 맞았어! 아무것도 넣지 않으니 우유가 그대로야. 이번엔 넣을 것을 바꿔 볼까?",
    "speaker": "toto",
    "duration": 6.87
  },
  "toto-same-M5-1-water-20261225": {
    "src": "assets/audio/voice/toto/toto-same-M5-1-water-20261225.mp3",
    "text": "예상이 맞았어! 아무것도 넣지 않은 물은 그대로야. 이번엔 재료를 하나씩 바꿔 볼까?",
    "speaker": "toto",
    "duration": 7.03
  },
  "toto-same-M5-1-lactic-20261225": {
    "src": "assets/audio/voice/toto/toto-same-M5-1-lactic-20261225.mp3",
    "text": "예상이 맞았어! 물에는 유산균이 이용할 당이 거의 없어서 그대로야. 이번엔 컵에 부을 것을 바꿔 볼까?",
    "speaker": "toto",
    "duration": 8.23
  },
  "toto-hint-M2-3-tap-1-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-3-tap-1-20261225.mp3",
    "text": "점선은 처음 자리야. 지금 짚신벌레가 있는 곳을 눌러 봐.",
    "speaker": "toto",
    "duration": 4.65
  },
  "toto-hint-M2-3-tap-2-20261225": {
    "src": "assets/audio/voice/toto/toto-hint-M2-3-tap-2-20261225.mp3",
    "text": "점선 밖으로 몸이 나온 쪽을 눌러 봐. 거기가 짚신벌레가 옮겨 간 곳이야.",
    "speaker": "toto",
    "duration": 5.59
  }
};
