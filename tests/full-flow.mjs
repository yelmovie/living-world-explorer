import assert from 'node:assert/strict';
import {mkdir,writeFile} from 'node:fs/promises';
import {launchBrowser,waitForScene,button,navigate,teacherTools,readSaved,waitSaved,setRange,skipFilm,linkCard,linkTarget,tapMoved,lockVisible,lockTaps} from './browser.mjs';
import {playGerm} from './germ-play.mjs';
import {yogurtRegressions} from './yogurt-regression.mjs';
import {inquiryTasks,stageRoutes,names} from './curriculum.mjs';
const base=process.env.APP_URL||'http://127.0.0.1:5176';
const browser=await launchBrowser();const context=await browser.newContext({viewport:{width:1280,height:800},hasTouch:true,...(process.env.RESUME_FLOW?{storageState:'.tmp/learner20-state.json'}:{})});const page=await context.newPage();page.setDefaultTimeout(15000);
const errors=[],missingVoice=new Set();page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.text().startsWith('[toto-voice] missing'))missingVoice.add(m.text().slice(21));});const checks=[];
const btn=name=>button(page,name);
const paneAt=[[305,138],[966,118],[1140,347],[1010,521],[171,444]];
const paneColor=([x,y])=>page.locator('.map-host canvas').evaluate((c,[x,y])=>Array.from(c.getContext('2d').getImageData(x,y,1,1).data).slice(0,3),[x,y]);
const observerArt=mode=>page.locator(`[data-${mode}-active] .scope-observer`).evaluateAll(async imgs=>{await Promise.all(imgs.map(i=>i.decode()));return imgs.map(i=>i.getAttribute('src'));});
const alternative=async()=>{await btn('변화 위치 고르기').click();return page.getByRole('dialog').last();};
// Phaser suppresses synthetic mouse events just after touch; keep this tablet flow on one input device.
async function tapCanvas(p,x,y){const rect=await p.locator('.expedition-canvas-host canvas').boundingBox();assert.ok(rect);await p.touchscreen.tap(rect.x+x*rect.width,rect.y+y*rect.height);}
async function touch(x,y){await tapCanvas(page,x/960,y/540);}
// 2026-11-16 game boards (M1-2/3 microscopes, M1-4 sort, M3 bacteria lab, M4 swipe·lamp, M4 time-lapse·wipe).
const spores=[[0.482,0.3014],[0.4461,0.3708],[0.4406,0.4403]],moldTags={thread:[0.4813,0.3653],round:[0.5,0.6]},changes={bread:[0.536,0.654],leaf:[0.46,0.4486]};
const eyePoint=p=>page.locator('.eye-field').evaluate((f,p)=>{const r=f.getBoundingClientRect(),b={left:r.left+f.clientLeft,top:r.top+f.clientTop,width:f.clientWidth,height:f.clientHeight},img=f.querySelector('img'),a=img.naturalWidth/img.naturalHeight,w=b.height*a;return [b.left+p[0]*w-(w-b.width)/2,b.top+p[1]*b.height];},p);
async function playBoard(task){
 if(task.id==='M1-2'){const lv=await page.locator('.lens-view').boundingBox();await page.mouse.move(lv.x+lv.width*.2,lv.y+lv.height*.85);await page.mouse.down();await page.mouse.move(lv.x+lv.width*.33,lv.y+lv.height*.42,{steps:10});await page.waitForTimeout(900);await page.mouse.up();await page.locator('.scope-next').click();await page.locator('.eye-field').waitFor();await page.waitForTimeout(700);for(const p of spores){const [x,y]=await eyePoint(p);await page.mouse.click(x,y);await page.waitForTimeout(250);}await page.locator('.feature-choices button').first().click();return true;}
 // 2026-12-25: clicks before the photos decode land on an inert board; wait for it on a busy machine.
 if(task.id==='M1-3'){await page.locator('.scope-game:not([inert])').waitFor();for(let i=0;i<12&&await page.locator('.focus-dial').count();i++){await btn('오른쪽으로 ▶').click();await page.waitForTimeout(60);}for(const [id,p] of Object.entries(moldTags)){await page.locator(`[data-tag="${id}"]`).click();const [x,y]=await eyePoint(p);await page.mouse.click(x,y);await page.waitForTimeout(250);}return true;}
 if(task.id==='M1-4'||task.id==='M4-3'){for(const item of task.items){await linkCard(page,item.id).tap();await linkTarget(page,item.target).tap();await page.waitForTimeout(150);}
  // 2026-12-25: M4-3 then takes one reason card per case; one card is left over (wrong moves: stage-games.mjs).
  if(task.id==='M4-3'){for(const item of task.items){await page.locator(`.why-card[data-why=${item.id}]`).tap();await linkCard(page,item.id).tap();await page.waitForTimeout(150);}
   assert.equal(await page.locator('.why-card.is-used').count(),4,'one reason card is left over');}
  return true;}
 if(task.stage==='M3'){await playGerm(page,task.id);return true;}
 if(task.id==='M4-1'||task.id==='M4-2'){if(task.id==='M4-1'){await btn('▶ 빨리 감기').click();await page.waitForTimeout(3600);}else{await btn('◀ 처음 더 보기').click();await btn('나중 더 보기 ▶').click();}const b=await page.locator('.timeline-layer').first().boundingBox();const [x,y]=changes[task.organism];await page.touchscreen.tap(b.x+b.width*x,b.y+b.height*y);await page.locator('.timeline-note').waitFor();return true;}
 // 2026-12-26: M5 records also need the run with nothing added; it comes first here, then the creature.
 if(task.id==='M5-1'){for(const [added,p] of [['none','stopped'],['lactic','supported']]){const retry=page.getByRole('button',{name:'재료 바꿔 다시 해 보기',exact:true});if(await retry.isVisible())await retry.tap();await linkCard(page,'milk').tap();await linkCard(page,added).tap();await page.locator(`[data-prediction="${p}"]`).tap();await page.locator('.build-action').tap();await page.waitForFunction(()=>document.querySelector('.is-yogurt')?.dataset.phase==='done');}
  await page.locator('.build-compare:not([hidden])').waitFor();return true;}
 if(task.id==='M5-2'||task.id==='M5-3'){const right=task.items.find(it=>it.target==='action');
  for(const [card,p] of [['none','stopped'],[right.id,'supported']]){const retry=page.getByRole('button',{name:'다른 카드로 다시 해 보기',exact:true});if(await retry.isVisible())await retry.tap();
   await linkCard(page,card).tap();await page.locator('.build-vessel').tap();await page.locator(`[data-prediction="${p}"]`).tap();const act=page.locator('.build-action');await act.scrollIntoViewIfNeeded();
   if(task.id==='M5-2'){const b=await act.boundingBox();await page.mouse.move(b.x+b.width/2,b.y+b.height/2);await page.mouse.down();await page.waitForTimeout(2900);await page.mouse.up();}else for(let i=0;i<5;i++){await act.click();await page.waitForTimeout(120);}
   await page.locator('.build-verdict').waitFor();await page.waitForTimeout(300);}
  return true;}
 return false;
}
async function connectAll(task){
 if(await page.locator('.quiz-board').count()){
  while(true){
   const id=await page.locator('.quiz-board').getAttribute('data-quiz-item');
   const item=task.items.find(it=>it.id===id);
   if(!item)throw Error('unknown quiz item');
   const answer=page.locator(`[data-quiz-answer="${item.target}"]`);
   if(await answer.getAttribute('aria-pressed')!=='true')await answer.tap();
   // 2026-11-16: a right answer moves to the next question by itself.
   if(await page.locator('.quiz-finish').isVisible())break;
   await page.waitForFunction(id=>document.querySelector('.quiz-board')?.dataset.quizItem!==id,id,{timeout:5000});
  }
  return;
 }
 const saved=await readSaved(page),record=saved?.learner.inquiry.records[task.id];
 for(const [i,item] of task.items.entries()){
  if(task.kind==='build'&&!item.target)continue;
  if(task.kind==='build'&&record?.assignments[item.target]===item.id)continue;
  if(task.kind==='build')await touch(132+i*233,431);
  else await linkCard(page,item.id).tap();
  await page.locator('.source-preview').waitFor({state:'visible'});
  assert.equal(await page.locator('dialog[open]').count(),0,'source selection must not interrupt the canvas');
  const targetIndex=task.targets.findIndex(t=>t.id===item.target);
  if(task.kind==='build')await touch(185+targetIndex*295,200);
  else await linkTarget(page,item.target).tap();
 }
 if(task.kind==='build'){
  const latest=await waitSaved(page,s=>s.learner.inquiry.records[task.id].assignments.edge1==='linked'&&s.learner.inquiry.records[task.id].assignments.edge2==='linked');
  assert.equal(latest.learner.inquiry.records[task.id].assignments.edge2,'linked','filled slots connect automatically');
 }
}
async function mark(x,y){const dialog=await alternative();await setRange(page,'표시 가로 위치',x);await setRange(page,'표시 세로 위치',y);await dialog.getByRole('button',{name:'이 위치 표시',exact:true}).click();await dialog.getByRole('button',{name:'닫기',exact:true}).click();}
/** 2026-12-26: the locked screen at both review sizes: the 「빛나는」 line and the glow whole on screen, then back to 1280×800. */
async function lockShots(id){for(const [width,height] of [[1280,800],[1024,768]]){await page.setViewportSize({width,height});await page.waitForTimeout(900);assert.deepEqual(await lockVisible(page),[],`${width}x${height} ${id}`);const taps=await lockTaps(page);if(process.env.LOCK_TAPS)console.log('LOCK TAPS',`${width}x${height}`,id,taps.tapped);assert.deepEqual(taps.problems,[],`${width}x${height} ${id} taps`);await page.screenshot({path:`.tmp/sc8-1226/shots/${width}x${height}-${id}.png`});}await page.setViewportSize({width:1280,height:800});}
async function completeTask(task,replay=false){
 await page.getByRole('heading',{name:task.title,exact:true}).waitFor();await waitForScene(page,'.expedition-canvas-host');
 const board=await playBoard(task);
 if(!board&&['collect','connect','sort'].includes(task.kind))await connectAll(task);
 if(task.kind==='microscope'&&!board){
  if(task.id==='M2-2'){
   await btn('눈으로 보기').click();await page.locator('[data-eye-active]').waitFor();
   assert.deepEqual(await observerArt('eye'),['assets/ui/moa-naked-eye.webp','assets/ui/toto-naked-eye.webp']);
   await page.screenshot({path:'.tmp/screens/pond-naked-eye.png'});
  }
  // Simplified microscope (2026-11): 돋보기 → 현미경 button, focus, then one observation photo. No hidden gate or feature marks.
  if(await btn('현미경으로 관찰하기').count())await btn('현미경으로 관찰하기').click();
  if(task.id==='M2-2'){
   await page.locator('[data-scope-active]').waitFor();
   assert.deepEqual(await observerArt('scope'),['assets/ui/moa-microscope.webp','assets/ui/toto-microscope.webp']);
   await page.screenshot({path:'.tmp/screens/pond-microscope.png'});
  }
  await setRange(page,'초점',65);await btn('관찰 사진 남기기').click();await btn('다시 관찰하기').waitFor();if(task.features)await btn(task.features[0].label).click();
 }
 if(task.kind==='sample'){await btn('물풀 가까이').click();for(const label of ['한 방울 채집','한 방울 옮기기'])await btn(label).click();}
 if(task.kind==='track'){if(await page.getByRole('button',{name:'처음 사진 찍기',exact:true}).count())await page.getByRole('button',{name:'처음 사진 찍기',exact:true}).click();await page.getByRole('button',{name:'움직인 모습 보기',exact:true}).click();await page.getByRole('button',{name:'나중 사진 찍기',exact:true}).click();await tapMoved(page);
  // A 440px-wide specimen fits inside the circular eyepiece without losing its cilia.
  await btn('현미경으로 움직임의 비밀 찾기').click();await btn('움직임 다시 보기').waitFor();
  await btn('몸 안쪽').click();assert.ok(await btn('발견 기록하기').isDisabled());
  await btn('몸 둘레').click();assert.ok(await btn('발견 기록하기').isEnabled());
  await btn('표시 되돌리기').click();
  const w=440,h=w*496/793;await tapCanvas(page,(480-.33*w)/960,(282+.001*h)/540);await page.getByText('현미경 · 몸 둘레 표시 1곳').waitFor();}
// Timelines are M4-1/M4-2 boards now (playBoard).
 if(task.kind==='timeline'&&!board){await setRange(page,'관찰 순서',3);await page.getByRole('button',{name:/^이후 고정/}).click();await mark(...(task.organism==='bread'?[.49,.4]:[.51,.54]));
  await page.getByText('관련 조사 자료 읽기',{exact:true}).click();assert.ok(await page.locator('.process-note').isVisible());await page.getByRole('dialog').getByRole('button',{name:'닫기',exact:true}).click();}
 if(task.kind==='build'&&!board){await connectAll(task);await btn(task.id==='M5-1'?'요구르트가 될 거예요':'사례처럼 이어질 것 같아요').click();await btn(task.id==='M5-1'?'발효기 켜기':'설계 가동').click();await page.locator('.run-reflection[data-result="matches"]').waitFor();assert.equal(await btn('예상과 같아요').count(),0,'the game compares the prediction; no extra tap');}
 if(task.kind==='review'){await btn('작은 생물은 모두 해로울 것 같아요').click();for(const item of task.items){await btn(item.label).click();await page.locator('.source-preview').waitFor({state:'visible'});}assert.equal(await btn('자료 확인했어요').count(),0,'opening a source is reading it');
  // 2026-12-26: a wrong claim locks until the glowing new source is read again; reading it clears the wrong answer.
  if(!replay){await btn('작은 생물은 모두 해로워요').click();await btn('충치가 생긴 이').click();await btn('발견 기록하기').click();const again=btn(`✓ ${task.items.find(i=>i.target==='help').label} 다시 읽기`);await again.waitFor();assert.ok(await again.evaluate(n=>n.classList.contains('look-here')));await lockShots('M4-4');await again.tap();await page.locator('.look-here').waitFor({state:'detached'});assert.equal((await waitSaved(page,s=>!s.learner.inquiry.records['M4-4'].submitted)).learner.inquiry.records['M4-4'].assignments.claim,undefined);}
  await btn('도움을 주는 작은 생물도 있어요').click();await btn(task.items.find(i=>i.target==='help').label).click();assert.match(await page.locator('.inquiry-status').innerText(),/생각을 바꿨어요/);}
 if(task.kind==='publish'){await btn('요구르트').click();
  if(!replay){await btn('효모의 작용').click();const again=btn('✓ 요구르트 근거 다시 읽기');await again.waitFor();assert.ok(await again.evaluate(n=>n.classList.contains('look-here')));await lockShots('M5-4');await again.tap();await page.locator('.look-here').waitFor({state:'detached'});}
  await btn('유산균의 작용').click();assert.ok((await page.getByLabel('내 소개 문장',{exact:true}).inputValue()).length>0,'selected case and action create an editable introduction');await page.getByLabel('내 소개 문장',{exact:true}).fill('특정 세균의 작용을 우유로 요구르트를 만드는 데 이용해요.');}
 if(task.kind==='summary'){
  // 2026-12-25: the learner's three pond cards go on the 해캄 · 둘 다 · 짚신벌레 circles; judged once all three are down (wrong moves: stage-games.mjs).
  const put=async(card,zone)=>{await page.locator(`.pond-summary .fungi-card[data-link-item=${card}]`).click();await page.locator(`.pond-summary .fungi-zone[data-link-target=${zone}]`).click();};
  await page.locator('.pond-summary .fungi-card').first().waitFor();assert.equal(await page.locator('.pond-summary .fungi-card').count(),3);
  await put('pond-algae','spirogyra');await put('pond-water','both');assert.equal(await page.locator('.pond-summary .fungi-slot.is-checked').count(),0,'nothing is judged before the third card');
  await put('pond-moving','paramecium');await page.locator('.pond-summary .fungi-venn.is-complete').waitFor();
  await page.screenshot({path:'.tmp/screens/pond-summary.png'});
  assert.equal(await page.locator('.link-board').count(),0);await btn('정리 마치기').click();
 }else{
 // 2026-11-16: a finished activity opens its record by itself; the button is the fallback.
 if(task.kind==='track'){await page.waitForTimeout(2200);assert.equal(await page.locator('.discovery-dialog').count(),0,'comparison waits for the learner to record it');await btn('발견 기록하기').click();}
 else if(['collect','connect','sort','microscope','timeline','sample'].includes(task.kind)||['M5-1','M5-2','M5-3'].includes(task.id)||task.stage==='M3')await page.locator('.discovery-dialog').waitFor({timeout:9000}).catch(()=>btn('발견 기록하기').click());else await btn('발견 기록하기').click();
 await page.locator('.discovery-dialog').waitFor();
 assert.match(await page.locator('.discovery-dialog .pip-label').innerText(),new RegExp(`발견 도장 ${task.order} / 4`));
 // 2026-12-25: the M3-3 record names the dishes this run swabbed (hand, soil, pond).
 if(task.id==='M3-3')assert.match(await page.locator('.discovery-dialog').innerText(),/손바닥·화분 흙·연못 물에서 채집한 접시/);
 await btn(task.order===4?'연구소 복구하기':'다음 발견으로').click();
 }
 if(task.order===4&&!replay){
  const stageIndex=Number(task.stage.slice(1))-1;
  await page.locator('.concept-dialog').waitFor();await waitForScene(page,'.map-host');
  const pane=paneAt[stageIndex],dark=await paneColor(pane);
  await btn('복구 보상 받기').click();
  const reward=page.locator('.resident-reward');
  await reward.waitFor();
  if(task.stage==='M1')await page.waitForTimeout(900);
  assert.deepEqual(await paneColor(pane),dark,'the building stays dark behind the reward');
  // 2026-11-15: one step, no "talk or leave" choice; the neighbour's story follows by itself.
  assert.equal(await reward.getByRole('button').count(),1);
  await reward.getByRole('button',{name:/만나러 가기$/}).click();
  const talk=page.locator('.resident-dialog');await talk.waitFor();
  if(task.stage==='M1'){await talk.getByRole('button',{name:'노트에 뭘 그렸어?'}).click();assert.match(await talk.locator('.resident-line').innerText(),/갓 아래/);}
  await talk.getByRole('button',{name:'지도로 돌아가기',exact:true}).click();
  if(task.stage==='M1')assert.ok(await page.locator('.map-resident[data-stage="M1"]').evaluate(b=>b===document.activeElement));
  await page.locator('.screen-nature-map').waitFor();
  const lit=await page.waitForFunction(([x,y,red])=>document.querySelector('.map-host canvas').getContext('2d').getImageData(x,y,1,1).data[0]>red+65,[...pane,dark[0]],{timeout:4500});
  await lit.dispose();
  if(task.stage==='M1')await page.screenshot({path:'.tmp/screens/map-building-restored.png'});
  assert.equal(await page.locator('.map-resident').count(),Number(task.stage.slice(1)));
 }
 if(task.order===4&&replay){await page.locator('.screen-nature-map').waitFor();assert.equal(await page.locator('.map-resident').count(),5);}
 checks.push(task.id);console.log(task.id+' completed');
}
try{
 await mkdir('.tmp/screens',{recursive:true});await navigate(page,base,'main');if(!process.env.RESUME_FLOW){assert.equal(await btn('첫 관찰 바로 시작').count(),1,'the quick start sits beside the full expedition');await btn('전체 탐험').click();await skipFilm(page);await btn('다음').click();await btn('다음').click();await btn('탐험 지도로').click();await waitForScene(page,'.map-host');assert.equal(await page.locator('.map-resident').count(),0);
 await btn('버섯숲 표본실로 가기').click();await page.locator('.screen-fungi-field').waitFor();
 // Quiz records stay disabled until every question has a correct answer.
 await page.locator('.inquiry-loading').waitFor({state:'detached'});
 assert.ok(await btn('발견 기록하기').isDisabled());assert.equal(await page.locator('.discovery-dialog').count(),0);
 await page.locator('[data-quiz-answer="mold"]').tap();
 // 2026-12-26: a wrong answer locks both answers until the glowing photo is tapped open and closed again.
 assert.match(await page.locator('.quiz-feedback').innerText(),/빛나는 곳/);assert.equal(await page.locator('[data-quiz-answer][aria-disabled=true]').count(),2);
 await page.locator('.quiz-photo.look-here').tap();await page.locator('dialog.modal .look-closer').waitFor();await page.locator('dialog.modal .modal-close').tap();await page.locator('dialog.modal').waitFor({state:'detached'});assert.equal(await page.locator('.look-here').count(),0);
 for(let stage=1;stage<=5;stage++){
  if(stage>1)await navigate(page,base,stageRoutes[stage-1][0]);
  if(stage===5){await mkdir('.tmp/p8-review',{recursive:true});await page.locator('.inquiry-loading').waitFor({state:'detached'});await waitSaved(page,s=>!!s.learner.evidence.M4);const state=await context.storageState({indexedDB:true});await writeFile('.tmp/p8-review/student-before-M5.json',JSON.stringify(state));if(!process.env.SKIP_YOGURT_REGRESSIONS)await yogurtRegressions(browser,base,state);}
  for(const task of inquiryTasks.filter(t=>t.stage==='M'+stage))await completeTask(task);
 }
 await context.storageState({path:'.tmp/learner20-state.json',indexedDB:true});}else checks.push(...inquiryTasks.map(t=>t.id));
 let saved=await waitSaved(page,s=>Object.keys(s.learner.evidence).length===5);assert.equal(Object.values(saved.learner.inquiry.records).filter(r=>r.completedAt).length,20);assert.equal(saved.learner.inquiry.rewards.length,10);
 await navigate(page,base,'final-report');assert.equal(await page.getByRole('button',{name:/기록 확인/}).count(),0,'no confirmation taps in the report');await btn('생활 사건 발표').click();assert.ok(await page.locator('dialog .album-tile').count()>=4);await page.getByRole('dialog').last().getByRole('button',{name:'닫기',exact:true}).click();await btn('발견을 코어에 연결').click();
 for(const name of names){await btn(name+' 포트').click();assert.equal(await page.locator('dialog[open]').count(),0,'core connects with one tap');}
 await btn('코어 가동').click();await btn('결과로 바로 가기').click();await skipFilm(page);await page.locator('.screen-results').waitFor();await page.getByLabel('소개 카드 제목',{exact:true}).fill('내가 발견한 생물의 작용');await page.getByLabel('소개 문장',{exact:true}).fill('우리 생활에는 작은 생물의 도움이 있어요.');
 const dp=page.waitForEvent('download');await btn('내 카드 저장').click();const download=await dp;await download.saveAs('.tmp/result-card.png');saved=await waitSaved(page,s=>s.learner.cardTitle==='내가 발견한 생물의 작용');
 await page.reload();await page.locator('.screen-results').waitFor();assert.equal(await page.getByLabel('소개 카드 제목').inputValue(),'내가 발견한 생물의 작용');
 const learnerBefore=JSON.stringify((await readSaved(page)).learner);const settings=await teacherTools(page);await settings.getByRole('button',{name:'관리자 전체 해금',exact:true}).click();await settings.getByRole('button',{name:'시연용 예시 기록 불러오기',exact:true}).click();await page.locator('dialog[open]').waitFor({state:'detached'});await navigate(page,base,'solution-run');
 await page.getByRole('button',{name:/4번째 발견:/}).click();await page.locator('.inquiry-loading').waitFor({state:'detached'});await page.getByLabel('내 소개 문장',{exact:true}).fill('시연에서만 바꾸는 소개 문장이에요.');await waitSaved(page,s=>s.preview.inquiry.records['M5-4'].note==='시연에서만 바꾸는 소개 문장이에요.');{const now=JSON.stringify((await readSaved(page)).learner);if(now!==learnerBefore){const a=JSON.parse(learnerBefore),b=JSON.parse(now);const walk=(x,y,p)=>{if(JSON.stringify(x)===JSON.stringify(y))return;if(x&&y&&typeof x==='object'&&typeof y==='object'){for(const k of new Set([...Object.keys(x),...Object.keys(y)]))walk(x[k],y[k],p+'.'+k);return;}console.error('LEARNER DIFF',p,JSON.stringify(x)?.slice(0,200),'=>',JSON.stringify(y)?.slice(0,200));};walk(a,b,'learner');}assert.equal(now,learnerBefore);}
 let previewSettings=await teacherTools(page);await previewSettings.getByRole('button',{name:'시연 기록 초기화',exact:true}).click();await page.locator('.settings-confirm').getByRole('button',{name:'기록 지우기',exact:true}).click();await page.locator('.screen-main').waitFor();assert.equal(JSON.stringify((await waitSaved(page,s=>Object.keys(s.preview.inquiry.records).length===0)).learner),learnerBefore);previewSettings=await teacherTools(page);await previewSettings.getByRole('button',{name:'관리자 전체 해금',exact:true}).click();await previewSettings.getByRole('button',{name:'닫기',exact:true}).click();assert.equal(JSON.stringify((await waitSaved(page,s=>!s.settings.admin)).learner),learnerBefore);
 await page.reload();await page.locator('.screen-results').waitFor();assert.equal(await page.getByLabel('소개 문장',{exact:true}).inputValue(),'우리 생활에는 작은 생물의 도움이 있어요.');await page.screenshot({path:'.tmp/full-flow-results.png'});
 // The deliberate wrong M1-1 answer counts as a miss, so M1 can be replayed for its habit badge.
 if(!process.env.RESUME_FLOW){await navigate(page,base,'nature-map');await btn('토토의 지도 힌트').click();await btn('내 발견 도감').click();const records=page.locator('.records-dialog');// 2026-12-26: the M4-4 wrong claim above costs M4's one-try badge too, so M1 and M4 are open; M1 is replayed.
  assert.equal(await records.locator('.habit-row.earned').count(),3);await records.getByRole('button',{name:'다시 도전',exact:true}).first().click();await btn('다시 도전 시작').click();
  for(const task of inquiryTasks.filter(t=>t.stage==='M1'))await completeTask(task,true);
  assert.match(await page.locator('.toast').innerText(),/꼼꼼한 관찰자/);const after=(await readSaved(page)).learner;assert.equal(Object.keys(after.evidence).length,5);assert.equal(after.report.length,5);assert.equal(after.ports.length,5);assert.equal(after.activated,true);assert.equal(after.cardTitle,'내가 발견한 생물의 작용');
  await navigate(page,base,'results');assert.match(await page.locator('.habit-summary').innerText(),/4\/5/);checks.push('habit replay: M1 다시 도전 → badge, evidence kept');}
 await context.storageState({path:'.tmp/ui-review/completed-student-state.json',indexedDB:true});
 assert.equal(errors.length,0,errors.join('; '));if(missingVoice.size)console.log('TOTO VOICE MISSING',missingVoice.size,[...missingVoice].join(' | '));await writeFile('.tmp/full-flow.json',JSON.stringify({status:'PASS',errors,completed:checks,taskCount:checks.length,rewards:10,restored:true,previewIsolation:true,png:download.suggestedFilename()},null,2));console.log('FULL FLOW PASS: 20 tasks; report; core; PNG; reload; preview isolation');
}catch(error){process.exitCode=1;console.error('FLOW ERROR',error.stack);console.error('SAVED PREVIEW NOTE',(await readSaved(page))?.preview?.inquiry?.records?.['M5-4']?.note);console.error('INPUT',await page.getByLabel('내 소개 문장',{exact:true}).inputValue().catch(()=>''));await page.screenshot({timeout:10000,path:'.tmp/full-flow-failure.png'});console.error((await page.locator('body').innerText()).slice(0,5000));await writeFile('.tmp/full-flow.json',JSON.stringify({status:'FAIL',error:error.message,errors,completed:checks},null,2));}finally{await Promise.race([browser.close(),new Promise(resolve=>setTimeout(resolve,5000))]);process.exit(process.exitCode||0);}
