import {chromium} from '@playwright/test';
import {existsSync,mkdirSync} from 'node:fs';
import {resolve} from 'node:path';

export function launchBrowser(){
 const temporary=resolve('.tmp/browser-temp');mkdirSync(temporary,{recursive:true});process.env.TEMP=temporary;process.env.TMP=temporary;
 const local='.cache/browser-manual/chrome-win/chrome.exe';
 const executablePath=process.env.BROWSER_PATH||(existsSync(local)?local:undefined);
 return chromium.launch({headless:true,executablePath,args:['--disable-gpu','--disable-gpu-compositing']});
}

// A canvas is attached before Phaser finishes loading and painting its scene.
export async function waitForScene(page,selector){
 // Fixed before/after comparisons intentionally hide the live timeline.
 if(await page.locator(selector).evaluate(host=>getComputedStyle(host).display==='none'))return;
 await page.waitForFunction(selector=>{
  const host=document.querySelector(selector);
  if(host?.querySelector('.flat-lab,.quiz-board,.simple-observation,.fungi-sort,.pond-summary,.choice-game,.timeline-game,.scope-game,.build-game,.germ-game'))return true;
  const canvas=host?.querySelector('canvas');
  const context=canvas?.getContext('2d');
  if(!context||!canvas.width||!canvas.height)return false;
  const data=context.getImageData(0,0,canvas.width,canvas.height).data;
  const colors=new Set();
  for(let i=0;i<data.length;i+=148){
   colors.add(`${data[i]},${data[i+1]},${data[i+2]}`);
   if(colors.size>8)return true;
  }
  return false;
 },selector,{timeout:30000});
}

export const button=(page,name)=>page.getByRole('button',{name,exact:true});
// A browser without H.264 closes the film by itself, so a missing skip button is fine.
export const skipFilm=page=>page.locator('.film-skip').click({timeout:3000}).catch(()=>{});
export async function navigate(page,base,route){
 if(page.url()==='about:blank')await page.goto(base+'/#/'+route);
 else await page.evaluate(route=>{location.hash='#/'+route;},route);
 await page.locator('.screen-'+route).waitFor();
}
export async function settings(page){await button(page,'설정').click();return page.locator('dialog.settings-dialog');}
export async function teacherTools(page){const dialog=await settings(page);await dialog.locator('summary').filter({hasText:/^교사용 가이드$/}).click();await dialog.locator('summary').filter({hasText:/^교사용 도구$/}).click();return dialog;}
export async function readSaved(page){return page.evaluate(()=>new Promise((resolve,reject)=>{const op=indexedDB.open('life-code-lab',1);op.onsuccess=()=>{const db=op.result;const req=db.transaction('state').objectStore('state').get('current');req.onsuccess=()=>{resolve(req.result);db.close();};req.onerror=()=>reject(req.error);};op.onerror=()=>reject(op.error);}));}
export async function waitSaved(page,predicate){await page.waitForTimeout(220);for(let i=0;i<30;i++){const saved=await readSaved(page);if(saved&&(!predicate||predicate(saved)))return saved;await page.waitForTimeout(100);}throw Error('expected persisted state was not reached');}
export async function setRange(page,label,value){await page.getByRole('slider',{name:label,exact:true}).evaluate((n,v)=>{n.value=String(v);n.dispatchEvent(new Event('input',{bubbles:true}));},value);}
export async function choose(page,label,text){await button(page,label).click();await page.getByRole('dialog').last().getByRole('button',{name:text,exact:true}).click();}
export const linkCard=(page,id)=>page.locator(`[data-link-item="${id}"]`);
// 2026-12-25: M2-3 asks where the paramecium moved to on the two photos laid over each other; data-goal is one right spot.
export const tapMoved=async page=>{const c=page.locator('.track-compare canvas');await c.waitFor();const [gx,gy]=(await c.getAttribute('data-goal')).split(',').map(Number);const b=await c.boundingBox();await page.mouse.click(b.x+gx*b.width,b.y+gy*b.height);await page.locator('.track-compare').waitFor({state:'detached'});};
export const linkTarget=(page,id)=>page.locator(`[data-link-target="${id}"]`);
export async function tapCanvas(page,x,y){const c=page.locator('.expedition-canvas-host canvas');const r=await c.boundingBox();if(!r)throw Error('inquiry canvas missing');await page.mouse.click(r.x+r.width*x,r.y+r.height*y);}
/** 2026-12-26: while a choice is locked, the 「빛나는 …」 line and at least one glowing place must be whole on screen (not cut by the viewport or a clipping box). */
export const lockVisible=page=>page.evaluate(()=>{
 const cut=(n,text=true)=>{const r=n.getBoundingClientRect();if(r.top<0||r.left<0||r.bottom>innerHeight+1||r.right>innerWidth+1)return true;
  for(let a=n.parentElement;a&&a!==document.body;a=a.parentElement){const s=getComputedStyle(a);if(s.overflow==='visible'&&s.overflowX==='visible'&&s.overflowY==='visible')continue;const b=a.getBoundingClientRect();if(r.top<b.top-1||r.bottom>b.bottom+1||r.left<b.left-1||r.right>b.right+1)return true;}
  return text&&n.scrollWidth>n.clientWidth+1&&getComputedStyle(n).display!=='inline';};
 const seen=n=>{const r=n.getBoundingClientRect(),hit=document.elementFromPoint(r.x+r.width/2,r.y+r.height/2);return !!hit&&(n.contains(hit)||hit.contains(n));};
 const lines=[...document.querySelectorAll('body *')].filter(n=>n.childElementCount===0&&/빛나는/.test(n.textContent||'')&&n.getClientRects().length);
 const glow=[...document.querySelectorAll('.look-here')].filter(n=>n.getClientRects().length);
 return [...lines.length?[]:['no 빛나는 line'],...lines.filter(n=>cut(n)||!seen(n)).map(n=>'cut or covered: '+n.textContent.trim().slice(0,40)),...glow.length&&glow.some(n=>!cut(n,false)&&seen(n))?[]:['no whole glowing place']];
});
/** 2026-12-26: while locked, a tap where an answer is drawn must not land on the glowing look-again place (a click() call would not show it).
 * Samples five points on every dimmed answer, then taps each answer's centre and checks the lock is unchanged. */
export async function lockTaps(page){
 const spots=await page.evaluate(()=>[...document.querySelectorAll('[data-lock-dim]')].filter(n=>n.getClientRects().length).map(n=>{const r=n.getBoundingClientRect();
  const pts=[[.5,.5],[.15,.15],[.85,.15],[.15,.85],[.85,.85]].map(([fx,fy])=>[r.x+r.width*fx,r.y+r.height*fy]).filter(([x,y])=>x>=0&&y>=0&&x<innerWidth&&y<innerHeight);
  return {name:(n.getAttribute('aria-label')||n.textContent).trim().replace(/\s+/g,' ').slice(0,24),pts,glow:pts.filter(([x,y])=>document.elementFromPoint(x,y)?.closest('.look-here')).length};}));
 const problems=spots.filter(s=>s.glow).map(s=>`${s.name}: ${s.glow} point(s) on the glow`);
 const glows=()=>page.locator('.look-here').count(),before=await glows();
 for(const s of spots){if(!s.pts.length)continue;await page.mouse.click(...s.pts[0]);await page.waitForTimeout(120);
  if(await page.locator('dialog[open]').count()){problems.push(`${s.name}: the tap opened a window`);await page.keyboard.press('Escape');}
  if(await glows()!==before)problems.push(`${s.name}: the tap changed the lock`);}
 return {tapped:spots.length,problems};
}
/** 2026-12-26: real touches (CDP): one finger holds `hold`, a second finger taps `tap` and lifts, then the first lifts. A second finger makes no click. */
export async function twoFingerTap(page,hold,tap){
 const cdp=await page.context().newCDPSession(page),mid=async l=>{const b=await l.boundingBox();return {x:b.x+b.width/2,y:b.y+b.height/2};};
 const a={...await mid(hold),id:1},b={...await mid(tap),id:2},send=(type,touchPoints)=>cdp.send('Input.dispatchTouchEvent',{type,touchPoints});
 await send('touchStart',[a]);await page.waitForTimeout(400);await send('touchStart',[a,b]);await page.waitForTimeout(90);await send('touchEnd',[a]);await page.waitForTimeout(300);await send('touchEnd',[]);await cdp.detach();
}
