import assert from 'node:assert/strict';
import {launchBrowser,navigate,teacherTools,waitSaved,readSaved} from './browser.mjs';
const browser=await launchBrowser(),errors=[];const base=process.env.APP_URL||'http://127.0.0.1:5176';
try{
 const context=await browser.newContext({viewport:{width:1024,height:768},hasTouch:true,reducedMotion:'reduce',serviceWorkers:'block'});
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 await navigate(page,base,'main');const dialog=await teacherTools(page);await dialog.getByRole('button',{name:'관리자 전체 해금',exact:true}).click();await dialog.getByRole('button',{name:'시연용 예시 기록 불러오기',exact:true}).click();
 const example=await waitSaved(page,s=>Object.keys(s.preview?.evidence??{}).length===5);
 await navigate(page,base,'nature-map');await page.locator('.map-node.restored').first().waitFor();
 const assertLabelsClear=async()=>{
  await page.waitForFunction(()=>document.querySelector('.map-landscape')?.style.transform);
  const under=await page.evaluate(()=>{const hud=[...document.querySelectorAll('header.toolbar .toolbar-group > *,.map-destination > *,.map-directions > *')].map(b=>b.getBoundingClientRect()).filter(h=>h.width);
   return [...document.querySelectorAll('.map-node')].filter(n=>{const r=n.getBoundingClientRect();return hud.some(h=>r.left<h.right&&r.right>h.left&&r.top<h.bottom&&r.bottom>h.top);}).map(n=>n.getAttribute('aria-label'));});
  assert.deepEqual(under,[],'the map opens with no building button under the top toolbar or the bottom buttons');
 };
 const assertRestoredMap=async()=>{assert.equal(await page.locator('.map-node.restored').count(),5,'completed stages still restore all five buildings');
  assert.equal(await page.locator('.mv-target,.mv-wave,.mv-label').count(),0,'completion never mounts a battle badge');
  assert.equal(await page.getByText('생명빛 파동 톡!',{exact:true}).count(),0);
  await assertLabelsClear();
 };
 await assertRestoredMap();
 // Preview is intentionally cleared on reload. Seed a completed learner attempt to verify the saved map.
 const before=example.preview;for(const evidence of Object.values(before.evidence))evidence.origin='learner';
 const seed=learner=>page.evaluate(saved=>new Promise((resolve,reject)=>{const req=indexedDB.open('life-code-lab',1);req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result,tx=db.transaction('state','readwrite');tx.objectStore('state').put(saved,'current');tx.onerror=()=>reject(tx.error);tx.oncomplete=()=>{db.close();resolve();};};}),{...example,learner,settings:{...example.settings,admin:false}});
 await seed({...before,mapPosition:{x:858,y:582}});// parked at building 4 the map opens at its right end, where label 1 would sit under 홈
 await page.evaluate(()=>localStorage.setItem('living-world:map-villains:v1',JSON.stringify({0:'legacy-combat-record'})));
 await page.reload();await page.locator('.map-node.restored').first().waitFor();await assertRestoredMap();
 await seed(before);// at the saved default position label 2 would sit under the card box (shown once admin is off)
 await page.reload();await page.locator('.map-node.restored').first().waitFor();await assertRestoredMap();
 const after=(await readSaved(page)).learner;assert.deepEqual(after.evidence,before.evidence);assert.deepEqual(after.inquiry,before.inquiry);
 // Right after the first building, label 4 would sit under the attack button at the lower right.
 await seed({...before,evidence:{M1:before.evidence.M1},report:[],ports:[],activated:false,mapPosition:{x:350,y:195}});
 await page.reload();await page.locator('.map-encounter-attack:not([hidden])').waitFor();assert.equal(await page.locator('.map-node.restored').count(),1);await assertLabelsClear();
 assert.deepEqual(errors,[]);
 await context.close();console.log('PASS restored buildings and learning records remain; completion badges are absent even after reload');
}finally{await browser.close();}
