import {el} from '../ui';
import {artFor} from '../artAssets';
import {playEffect} from '../audio';
import {inquiryTasks} from '../curriculum';
import {POND_CARDS,pondPlaced} from '../inquiry-preparation';
import {frameOf} from '../track-compare';
import {missLock,paintLock,lookCloser,LOOK_NOTE} from '../miss-lock';
import type {InquiryTask,InquiryRecord} from '../inquiry-model';
import type {InquiryHooks,InquiryView} from './inquiry2d';
import '../fungi-sort.css';
import './pond-summary.css';

/** 2026-12-25: M2-4 sorts three cards made from the learner's own pond records on the M1-4 two-circle board
 * (해캄 · 둘 다 · 짚신벌레). Nothing is judged until all three are placed; then only the wrong ones go back to the hand,
 * and Toto's hint comes from the activity feedback. Dragging and tap-then-circle both work. Layout reuses fungi-sort.css. */
const ZONES=[{id:'spirogyra',label:'해캄',layout:'mushroom'},{id:'both',label:'둘 다',layout:'both'},{id:'paramecium',label:'짚신벌레',layout:'mold'}];
export function mountPondSummary(host:HTMLElement,task:InquiryTask,record:InquiryRecord,records:Record<string,InquiryRecord>,hooks:InquiryHooks):InquiryView{
 const algae=records['M2-2'],moving=records['M2-3'],site=records['M2-1']?.assignments.site;
 const feature=inquiryTasks.find(t=>t.id==='M2-2')?.features?.find(f=>f.id===algae?.assignments.feature)?.label;
 const later=moving&&moving.pins.length===2&&Number.isFinite(moving.pins[1])?`assets/study/live/paramecium-${String(frameOf(moving.pins[1])).padStart(2,'0')}.webp`:artFor('paramecium')!.src;
 // The learner's own records: the feature they chose for 해캄, where they took the drop, the later paramecium photo.
 // 2026-12-25: the hand order never matches the circle order (해캄 · 둘 다 · 짚신벌레), so placing left to right is not a free pass.
 const cards=[
  {id:'pond-water',src:artFor('pond')!.src,label:site==='plant'?'물풀 가까이 연못 물에 살아요':site==='edge'?'물가 가까이 연못 물에 살아요':'연못 물 한 방울에 살아요',hint:'두 생물을 어디에서 채집했는지 떠올려 봐요.'},
  {id:'pond-moving',src:later,label:moving?.marks?.length?'몸 둘레 가는 털로 움직여요':'자리를 옮겨 다녀요',hint:'이 사진 속 생물을 처음 사진과 견주어 봐요.'},
  {id:'pond-algae',src:artFor('spirogyra')!.src,label:feature||'초록색 마디가 이어져요',hint:'이 사진을 어느 생물을 볼 때 찍었는지 떠올려 봐요.'},
 ];
 let selected='',disposed=false,justDragged='';
 // 2026-12-26: cards that come back lock the circles until the learner taps one of them and looks at its photo large.
 const lock=missLock(['look'],record);let missed:string[]=lock.locked?lock.held as string[]:[];
 let drag:{id:string;pointer:number;x:number;y:number;dx:number;dy:number;ghost?:HTMLElement}|undefined;
 const checked=new Set<string>(record.completedAt||POND_CARDS.every(c=>record.assignments[c.id]===c.target)?POND_CARDS.map(c=>c.id):[]);
 const root=el('div','fungi-sort pond-summary is-pond'),hand=el('div','fungi-hand'),venn=el('div','fungi-venn'),count=el('span','fungi-count');
 const tip=el('p','fungi-tip'),tipIcon=el('span','fungi-tip-icon','☝'),tipText=el('span','');tip.append(tipIcon,tipText);
 hand.setAttribute('aria-label','내 관찰 기록 카드');venn.setAttribute('aria-label','해캄과 짚신벌레 비교판');
 root.append(tip,hand,venn);host.append(root);
 const placedAt=(id:string)=>record.completedAt?POND_CARDS.find(c=>c.id===id)!.target:record.assignments[id]||'';
 const blocked=()=>disposed||document.hidden||!!document.querySelector('dialog[open]');
 const image=(src:string,cls='')=>{const img=el('img',cls);img.src=src;img.alt='';img.draggable=false;return img;};

 const cardNodes=cards.map(card=>{
  const slot=el('div','fungi-slot');
  const b=el('button','fungi-card');b.type='button';b.dataset.linkItem=card.id;b.setAttribute('aria-label',card.label+' 카드');
  b.append(image(card.src),el('strong','',card.label));slot.append(b,el('span','fungi-slot-done','✓ 맞아요'));
  b.onpointerdown=e=>{
   if(blocked()||placedAt(card.id)||e.button!==0)return;
   const r=b.getBoundingClientRect();drag={id:card.id,pointer:e.pointerId,x:e.clientX,y:e.clientY,dx:e.clientX-r.left,dy:e.clientY-r.top};
   b.setPointerCapture(e.pointerId);
  };
  b.onclick=()=>{if(blocked()||placedAt(card.id)||drag||justDragged===card.id)return;
   if(lock.locked&&missed.includes(card.id)){lookCloser(card.label,card.src,card.hint);lock.look();missed=[];playEffect('click');refresh();return;}
   selected=selected===card.id?'':card.id;if(selected)playEffect('click');refresh();};
  hand.append(slot);return {card,b,slot};
 });
 venn.append(el('span','venn-ring mushroom'),el('span','venn-ring mold'),count);
 const zoneNodes=ZONES.map(t=>{
  // data-zone keeps the M1-4 left · middle · right layout; data-link-target is the real circle.
  const z=el('button','fungi-zone');z.type='button';z.dataset.linkTarget=t.id;z.dataset.zone=t.layout;z.setAttribute('aria-label',t.label+' 칸');
  const badge=el('span','fungi-zone-badge');
  if(t.id==='both')badge.append(image(artFor('spirogyra')!.src,'mini'),el('span','plus','+'),image(artFor('paramecium')!.src,'mini'));else badge.append(image(artFor(t.id)!.src,'icon'));
  const chips=el('div','fungi-zone-chips');z.append(badge,el('strong','fungi-zone-label',t.label),chips);
  z.onclick=()=>{if(selected||lock.locked)place(selected,t.id);else flash(z,'is-empty');};
  venn.append(z);return {t,z,chips};
 });
 function flash(node:HTMLElement,cls:string){node.classList.remove(cls);void node.offsetWidth;node.classList.add(cls);setTimeout(()=>node.classList.remove(cls),700);}
 function zoneAt(x:number,y:number){return zoneNodes.find(({z})=>{const r=z.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;});}

 /** Places a card; once all three are down, keeps the right ones and sends the wrong ones back. */
 function place(id:string,target:string){
  if(blocked())return false;
  if(lock.locked){selected='';refresh();return false;}
  if(placedAt(id)||!cards.some(c=>c.id===id)||!ZONES.some(z=>z.id===target))return false;
  record.assignments[id]=target;record.submitted=false;selected='';playEffect('snap');
  if(pondPlaced(record)<POND_CARDS.length){hooks.changed();refresh();return true;}
  const wrong=POND_CARDS.filter(c=>record.assignments[c.id]!==c.target);
  for(const c of POND_CARDS)if(!wrong.includes(c))checked.add(c.id);
  if(!wrong.length){playEffect('success');hooks.changed();refresh();hooks.feedback('잘 정리했어요! 두 생물은 같은 연못 물에 살지만 생김새와 움직임이 달라요.','success');return true;}
  for(const c of wrong){delete record.assignments[c.id];const n=cardNodes.find(x=>x.card.id===c.id);if(n)flash(n.b,'is-shake');}
  record.misses++;missed=wrong.map(c=>c.id);lock.miss(missed);playEffect('retry');hooks.changed();refresh();
  hooks.feedback(cards.find(c=>c.id===wrong[0].id)!.hint,'retry');
  return true;
 }

 function refresh(){if(disposed)return;
  const n=POND_CARDS.filter(c=>placedAt(c.id)).length;
  for(const {card,b,slot} of cardNodes){const on=!!placedAt(card.id);slot.classList.toggle('is-placed',on);slot.classList.toggle('is-checked',on&&checked.has(card.id));
   b.setAttribute('aria-disabled',String(on));b.classList.toggle('is-selected',selected===card.id);b.setAttribute('aria-pressed',String(selected===card.id));}
  for(const {t,chips} of zoneNodes){
   const here=cards.filter(c=>placedAt(c.id)===t.id);
   if(chips.childElementCount!==here.length||[...chips.children].some((c,i)=>(c as HTMLElement).dataset.chip!==here[i]?.id))
    chips.replaceChildren(...here.map(c=>{const chip=el('span','fungi-chip');chip.dataset.chip=c.id;chip.append(image(c.src),el('span','',c.label));return chip;}));
  }
  count.textContent=`${n} / ${POND_CARDS.length}`;
  const done=checked.size===POND_CARDS.length;
  paintLock(lock.locked,zoneNodes.map(n=>n.z),cardNodes.map(n=>n.b),cardNodes.filter(n=>missed.includes(n.card.id)).map(n=>n.b));
  root.classList.toggle('is-armed',!!selected);venn.classList.toggle('is-complete',done);tip.classList.toggle('is-done',done);
  tipIcon.textContent=done?'👉':'☝';tipText.textContent=done?'「정리 마치기」를 눌러 기록을 남겨요':lock.locked?LOOK_NOTE+' 돌아온 카드를 하나 눌러 크게 봐요.':n?'세 장을 다 놓으면 맞는지 알려 줘요':'내 기록 카드를 끌어서 알맞은 칸에 놓아요';
 }

 const events=new AbortController();
 window.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.pointer)return;
  if(!drag.ghost){
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<8)return;
   const card=cardNodes.find(n=>n.card.id===drag!.id)!.b,r=card.getBoundingClientRect();
   const ghost=card.cloneNode(true) as HTMLElement;ghost.className='fungi-card fungi-ghost';ghost.removeAttribute('data-link-item');ghost.style.width=r.width+'px';ghost.style.height=r.height+'px';
   document.body.append(ghost);drag.ghost=ghost;card.classList.add('is-lifted');selected=drag.id;refresh();
  }
  drag.ghost.style.transform=`translate(${e.clientX-drag.dx}px,${e.clientY-drag.dy}px) rotate(-3deg) scale(1.04)`;
  const over=zoneAt(e.clientX,e.clientY);for(const {z} of zoneNodes)z.classList.toggle('is-over',z===over?.z);
 },{signal:events.signal});
 const drop=(e:PointerEvent,cancel=false)=>{
  if(!drag||e.pointerId!==drag.pointer)return;const d=drag;drag=undefined;
  for(const {z} of zoneNodes)z.classList.remove('is-over');
  const card=cardNodes.find(n=>n.card.id===d.id)!.b;
  if(!d.ghost)return;
  const zone=cancel?undefined:zoneAt(e.clientX,e.clientY);
  const ok=zone?place(d.id,zone.t.id):false;
  const ghost=d.ghost;
  if(ok){ghost.remove();card.classList.remove('is-lifted');}
  else{const r=card.getBoundingClientRect();ghost.classList.add('is-returning');ghost.style.transform=`translate(${r.left}px,${r.top}px)`;
   setTimeout(()=>{ghost.remove();card.classList.remove('is-lifted');},260);if(!zone){selected='';refresh();}}
  justDragged=d.id;setTimeout(()=>{if(justDragged===d.id)justDragged='';},400);
 };
 window.addEventListener('pointerup',e=>drop(e),{signal:events.signal});
 window.addEventListener('pointercancel',e=>drop(e,true),{signal:events.signal});
 refresh();
 Promise.all([...root.querySelectorAll('img')].map(i=>i.decode())).then(()=>{if(!disposed)hooks.ready(true);},()=>{if(!disposed)hooks.ready(false);});
 const idle=()=>{},arm=(id:string)=>{selected=id;refresh();};
 return {refresh,showFrame:idle,endDemo:idle,setPlaybackRate:idle,setPreview:idle,setReveal:idle,setPlaying:idle,arm,assignCard:place,assign:place,place,animateRun:(_ok,finish)=>finish(),dispose:()=>{disposed=true;
  events.abort();document.querySelectorAll('.fungi-ghost').forEach(g=>g.remove());root.remove();}};
}
