import type {InquiryHooks,InquiryView} from './inquiry2d';
import type {InquiryItem,InquiryRecord,InquiryTask} from '../inquiry-model';
import {assignCard} from '../inquiry-actions';
import {WHY_DECOY,whyKey} from '../inquiry-preparation';
import {el} from '../ui';
import {playEffect} from '../audio';
import {totoSay} from '../toto-hint';
import {picture} from './quiz-board';
import {missLock,paintLock,lookCloser,LOOK_NOTE} from '../miss-lock';
// 2026-11-21: the board-screen layout (quiz-task: centred work area) lives in quiz-board.css; without this import it only arrived
// after a quiz screen had been opened, so a learner resuming straight into this game saw the work area stuck in the left column.
import '../quiz-board.css';
import '../choice-games.css';

/** 2026-11-16: three game boards that replace the identical two-button quiz in stages M3 and M4.
 * stamp: stamp each document · swipe: push each card left or right · lamp: drag case cards onto two signal lamps.
 * Data stays item → target, so saved work and evaluation are unchanged. A wrong answer is not stored. */
export type ChoiceGame='stamp'|'swipe'|'lamp';
export const choiceGames:Record<string,ChoiceGame>={'M4-3':'lamp','M4-4':'swipe'};
const icons:Record<string,string>={evidence:'🔍',guess:'💭',place:'📍',other:'❓',help:'👍',problem:'⚠️'};
/** GPT-made icons (asset-bank/original/games-20261116) for the answer sides; emoji remain only in small chips. */
const iconArt:Record<string,string>={place:'icon-place',other:'icon-unknown',help:'icon-help',problem:'icon-problem'};
function icon(id:string,cls='choice-icon'){const name=iconArt[id];if(!name)return el('i',cls,icons[id]||'');const img=el('img',cls);img.src=`assets/ui/game/${name}.webp`;img.alt='';img.draggable=false;return img;}
const tones:Record<string,string>={evidence:'green',guess:'purple',place:'green',other:'grey',help:'green',problem:'orange'};

function lampPicture(item:InquiryItem){
 const prey=picture(item);
 if(!item.feeding)return prey;

 const {prey:preyName,eater:eaterName,eaterImage,preyImage}=item.feeding;
 if(preyImage&&prey instanceof HTMLImageElement)prey.src=preyImage;
 const eater=el('img');
 eater.src=eaterImage;
 eater.alt='';
 eater.draggable=false;
 const visual=el('span','lamp-food-visual');
 visual.setAttribute('aria-hidden','true');
 const group=(name:string,image:HTMLElement,role:string)=>{
  const part=el('span','lamp-food-organism');
  part.append(image,el('span','lamp-food-name',name),el('span','lamp-food-role',role));
  return part;
 };
 // 2026-12-25: the roles keep the arrow from reading as 「잡아먹는다」.
 visual.append(group(preyName,prey,'먹이'),el('span','lamp-food-arrow','→'),group(eaterName,eater,'먹는 생물'));
 return visual;
}

export function mountChoiceGame(host:HTMLElement,task:InquiryTask,record:InquiryRecord,hooks:InquiryHooks):InquiryView{
 const mode=choiceGames[task.id]||'swipe';
 const items=task.items.filter(it=>record.v===2||it.since!==2);
 let disposed=false;const events=new AbortController();
 const root=el('section',`choice-game choice-${mode}`);root.dataset.task=task.id;root.inert=true;host.append(root);
 const placed=(it:InquiryItem)=>record.assignments[it.id]===it.target;
 // 2026-12-25: M4-3 cases also take the learner's reason card (who was affected and how); finished records keep theirs.
 const whyOf=(it:InquiryItem)=>record.completedAt?it.id:record.assignments[whyKey(it.id)];
 const attached=(it:InquiryItem)=>!it.who||whyOf(it)===it.id;
 const blocked=()=>disposed||document.hidden||!!document.querySelector('dialog[open]');
 const art=(it:InquiryItem)=>picture(it);
 const tone=(id:string)=>tones[id]||'green';
 /** 2026-12-22: why a sorted case helps or harms, with the group of living things it is about. */
 const reasonNodes=(it:InquiryItem)=>[el('b','case-group',it.group||''),document.createTextNode(' 근거: '+it.reason)];
 // 2026-12-26: a wrong lamp or reason card locks the lamps and reason cards until the learner taps that case card and reads it again.
 const lock=missLock(['look'],record);let missed=lock.locked?String(lock.held):'';
 const lookCase=(it:InquiryItem)=>{if(!lock.locked||missed!==it.id)return false;const shown=picture(it);lookCloser(it.label,it.feeding?.eaterImage||(shown instanceof HTMLImageElement?shown.src:''),it.feeding?.caption||it.detail);lock.look();missed='';playEffect('click');refresh();return true;};
 /** true when right. */
 function attempt(id:string,target:string){
  const it=items.find(i=>i.id===id);if(!it||blocked()||placed(it))return false;
  if(lock.locked){refresh();return false;}
  hooks.open(id);
  if(it.target!==target){record.misses++;missed=id;lock.miss(id);hooks.changed();playEffect('retry');const hint=it.hint||task.feedback;hooks.feedback(hint,'retry');totoSay(root,{text:hint,mood:'hint'});return false;}
  assignCard(task,record,id,target);hooks.assigned(id,target);hooks.changed();
  const done=items.every(placed)&&items.every(attached);playEffect(done?'success':'snap');
  const cheer=done?'다 풀었어! 발견 노트에 적어 두자.':'딩동댕! '+it.detail;
  hooks.feedback(cheer,'success');
  if(mode!=='lamp')totoSay(root,{text:cheer,mood:'cheer'});
  return true;
 }
 /** Drag a clone of node with the pointer; onDrop gets the release point. A short press is left to the click handler. */
 function drag(e:PointerEvent,node:HTMLElement,onMove:(x:number,y:number)=>void,onDrop:(x:number,y:number)=>void){
  if(blocked()||e.button!==0)return;
  const r=node.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top,sx=e.clientX,sy=e.clientY;let ghost:HTMLElement|undefined;
  const stop=new AbortController();
  window.addEventListener('pointermove',m=>{if(m.pointerId!==e.pointerId)return;
   if(!ghost){if(Math.hypot(m.clientX-sx,m.clientY-sy)<8)return;
   ghost=node.cloneNode(true) as HTMLElement;
   ghost.classList.add('choice-ghost');
   ghost.removeAttribute('data-link-item');
   ghost.removeAttribute('data-link-target');
   ghost.style.width=r.width+'px';
   ghost.style.height=r.height+'px';
   document.body.append(ghost);
   node.classList.add('is-lifted');}
   ghost.style.transform=`translate(${m.clientX-dx}px,${m.clientY-dy}px) rotate(-4deg)`;onMove(m.clientX,m.clientY);
  },{signal:stop.signal});
  const end=(u:PointerEvent)=>{if(u.pointerId!==e.pointerId)return;stop.abort();node.classList.remove('is-lifted');if(!ghost)return;ghost.remove();node.dataset.dragged='1';setTimeout(()=>delete node.dataset.dragged,350);if(u.type==='pointerup')onDrop(u.clientX,u.clientY);else onMove(-1,-1);};
  window.addEventListener('pointerup',end,{signal:stop.signal});window.addEventListener('pointercancel',end,{signal:stop.signal});
  events.signal.addEventListener('abort',()=>{stop.abort();ghost?.remove();});
 }
 const inside=(node:Element,x:number,y:number)=>{const b=node.getBoundingClientRect();return x>=b.left&&x<=b.right&&y>=b.top&&y<=b.bottom;};
 const shake=(node:HTMLElement)=>{node.classList.remove('is-shake');void node.offsetWidth;node.classList.add('is-shake');};
 const progress=el('div','choice-progress');const dots=items.map(()=>el('span'));progress.append(...dots);
 const paintDots=(current=-1,done=placed)=>dots.forEach((d,i)=>{d.className=done(items[i])?'done':i===current?'now':'';});
 let refresh:()=>void=()=>{};

 if(mode==='stamp'||mode==='swipe'){
  // One card at a time.
  const nextIndex=()=>{const i=items.findIndex(it=>!placed(it));return i<0?items.length:i;};
  let index=nextIndex();
  const stage=el('div','choice-stage');const finish=el('div','choice-finish');finish.hidden=true;
  finish.append(el('strong','','🎉 모두 정리했어요!'),el('span','','발견 기록이 열려요'));
  const card=el('article','choice-card');const photo=el('div','choice-photo'),title=el('strong','choice-title'),detail=el('p','choice-detail'),mark=el('span','choice-mark');mark.hidden=true;
  card.append(photo,title,detail,mark);
  const tray=el('div','choice-tray');
  const show=()=>{
   index=nextIndex();paintDots(index);
   if(index>=items.length){card.hidden=true;finish.hidden=false;root.classList.add('is-complete');return;}
   const it=items[index];card.hidden=false;finish.hidden=true;card.dataset.linkItem=it.id;photo.replaceChildren(art(it));title.textContent=it.label;detail.textContent=it.detail;mark.hidden=true;
   card.style.transform='';card.className='choice-card is-enter';hooks.open(it.id);
  };
  const paintTray=()=>tray.replaceChildren(...items.filter(placed).map(it=>{const m=el('span',`choice-chip tone-${tone(it.target)}`);m.append(el('i','',icons[it.target]||'✓'),el('span','',it.label));if(it.reason){m.classList.add('has-reason');const why=el('span','chip-reason');why.append(...reasonNodes(it));m.append(why);}return m;}));
  const decide=(target:string,fly:number)=>{
   const it=items[index];if(!it)return;
   if(attempt(it.id,target)){
    paintTray();paintDots(index);
    if(mode==='stamp'){const t=task.targets.find(x=>x.id===target)!;mark.textContent=(icons[target]||'')+' '+t.label;mark.className=`choice-mark tone-${tone(target)}`;mark.hidden=false;setTimeout(()=>{if(!disposed){card.classList.add('is-leave');setTimeout(()=>{if(!disposed)show();},380);}},900);}
    else{card.style.transform=`translateX(${fly*130}vw) rotate(${fly*24}deg)`;card.classList.add('is-fly');setTimeout(()=>{if(!disposed)show();},380);}
   }else{card.style.transform='';shake(card);}
  };
  if(mode==='stamp'){
   const rack=el('div','stamp-rack');
   for(const t of task.targets){
    const s=el('button',`stamp-tool tone-${tone(t.id)}`);s.type='button';s.dataset.linkTarget=t.id;s.setAttribute('aria-label',t.label+' 도장 찍기');
    const handle=el('img','stamp-handle');handle.src='assets/ui/game/stamp-handle.webp';handle.alt='';handle.draggable=false;s.append(handle,el('span','stamp-face',`${icons[t.id]||''} ${t.label}`));
    s.onpointerdown=e=>drag(e,s,(x,y)=>card.classList.toggle('is-target',x>=0&&inside(card,x,y)),(x,y)=>{card.classList.remove('is-target');if(inside(card,x,y))decide(t.id,0);});
    s.onclick=()=>{if(s.dataset.dragged||blocked())return;decide(t.id,0);};
    rack.append(s);
   }
   stage.append(card,finish);root.append(progress,el('p','choice-tip','도장을 끌어 서류에 쾅! 눌러도 찍혀요'),stage,rack,tray);
  }else{
   // targets[0] goes right, targets[1] left.
   const [rightT,leftT]=task.targets;
   const side=(t:typeof rightT,dir:'left'|'right')=>{const b=el('button',`swipe-side ${dir} tone-${tone(t.id)}`);
   b.type='button';
   b.dataset.linkTarget=t.id;
   b.append(icon(t.id),el('strong','',t.label),el('span','swipe-arrow',dir==='left'?'◀ 왼쪽으로 밀기':'오른쪽으로 밀기 ▶'));
   b.onclick=()=>{if(!blocked())decide(t.id,dir==='left'?-1:1);};
   return b;};
   const left=side(leftT,'left'),right=side(rightT,'right');
   card.onpointerdown=e=>{
    if(blocked()||e.button!==0||card.hidden)return;card.setPointerCapture(e.pointerId);const sx=e.clientX;card.classList.add('is-dragging');
    const stop=new AbortController();
    card.addEventListener('pointermove',m=>{const dx=m.clientX-sx;card.style.transform=`translateX(${dx}px) rotate(${dx/18}deg)`;left.classList.toggle('is-hot',dx<-70);right.classList.toggle('is-hot',dx>70);},{signal:stop.signal});
    const end=(u:PointerEvent)=>{stop.abort();card.classList.remove('is-dragging');left.classList.remove('is-hot');right.classList.remove('is-hot');const dx=u.clientX-sx;
     if(u.type==='pointerup'&&Math.abs(dx)>110)decide(dx>0?rightT.id:leftT.id,dx>0?1:-1);else card.style.transform='';};
    card.addEventListener('pointerup',end,{signal:stop.signal});card.addEventListener('pointercancel',end,{signal:stop.signal});
   };
   stage.append(left,card,finish,right);root.append(progress,el('p','choice-tip','작은 생물이 한 일이 도움을 주면 오른쪽, 피해를 주면 왼쪽으로 쓱 밀어요'),stage,tray);
  }
  refresh=()=>{paintTray();if(nextIndex()!==index)show();else paintDots(index);};
  paintTray();show();
 }else{
  // lamp: every case card at once, two lamps to drop them on.
  const hand=el('div','lamp-hand');const lamps=el('div','lamp-row');
  const zones=task.targets.map(t=>{const z=el('button',`lamp tone-${tone(t.id)}`);
  z.type='button';
  z.dataset.linkTarget=t.id;
  const bulb=el('span','lamp-bulb');
  const lampImg=el('img','lamp-glass');
  lampImg.src=`assets/ui/game/lamp-${tone(t.id)}.webp`;
  lampImg.alt='';
  lampImg.draggable=false;
  bulb.append(lampImg,icon(t.id,'lamp-icon'));
  const chips=el('div','lamp-chips');
  z.append(bulb,el('strong','lamp-label',t.label),chips);
  z.onclick=()=>{if(lock.locked){selected='';refresh();return;}if(selected)drop(selected,t.id);else totoSay(root,{text:'먼저 위에서 사건 카드를 하나 골라 봐!'});};
  lamps.append(z);
  return {t,z,chips};});
  let selected='';
  const drop=(id:string,target:string)=>{selected='';const zone=zones.find(z=>z.t.id===target)!;const ok=attempt(id,target);if(ok){zone.z.classList.remove('is-on');void zone.z.offsetWidth;zone.z.classList.add('is-on');}else{shake(zone.z);shake(cards.find(c=>c.it.id===id)!.b);}refresh();};
  const cards=items.map(it=>{
   const b=el('button',it.feeding?'lamp-card lamp-food-card':'lamp-card');b.type='button';b.dataset.linkItem=it.id;
   if(it.feeding)b.setAttribute('aria-label',`${it.label}. ${it.detail}`);
   const mark=el('span','lamp-card-done','✓');mark.setAttribute('aria-hidden','true');
   const detail=el('span','lamp-card-detail',it.feeding?.caption||it.detail);
   b.append(lampPicture(it),el('strong','',it.label),detail,mark);
   b.onpointerdown=e=>{if(placed(it))return;drag(e,b,(x,y)=>zones.forEach(z=>z.z.classList.toggle('is-over',x>=0&&inside(z.z,x,y))),(x,y)=>{zones.forEach(z=>z.z.classList.remove('is-over'));const z=zones.find(z=>inside(z.z,x,y));if(z)drop(it.id,z.t.id);});};
   b.onclick=()=>{if(b.dataset.dragged||blocked()||lookCase(it))return;if(lock.locked){selected='';whySel='';refresh();return;}if(placed(it)){if(whyPhase()&&!attached(it)){if(whySel)attachWhy(it.id,whySel);else shake(whyRow);}return;}selected=selected===it.id?'':it.id;if(selected){hooks.open(it.id);playEffect('click');}refresh();};
   hand.append(b);return {it,b,detail};
  });
  // Reason cards come once every case is on its lamp: one per case and one that fits none.
  const whyItems=items.filter(it=>it.who),reasons=[...whyItems.slice(2),WHY_DECOY,...whyItems.slice(0,2)];let whySel='';
  const whyRow=el('div','why-row');whyRow.setAttribute('aria-label','까닭 카드');
  const whyPhase=()=>whyItems.length>0&&items.every(placed);
  const attachWhy=(caseId:string,whyId:string)=>{
   const it=items.find(i=>i.id===caseId);whySel='';
   if(!it||blocked()||lock.locked||attached(it)||!reasons.some(w=>w.id===whyId)||used(whyId)){refresh();return false;}
   if(whyId!==caseId){record.misses++;missed=caseId;lock.miss(caseId);hooks.changed();playEffect('retry');shake(cards.find(c=>c.it.id===caseId)!.b);const hint=it.hint||task.feedback;hooks.feedback(hint,'retry');totoSay(root,{text:hint,mood:'hint'});refresh();return false;}
   record.assignments[whyKey(caseId)]=whyId;hooks.changed();const done=items.every(attached);playEffect(done?'success':'snap');
   hooks.feedback(done?'다 풀었어! 발견 노트에 적어 두자.':'까닭 카드를 붙였어요. 남은 사건도 살펴봐요.','success');refresh();return true;};
  const used=(id:string)=>items.some(it=>it.who&&attached(it)&&whyOf(it)===id);
  const tip=el('p','choice-tip',task.instruction);
  const whyCards=reasons.map(w=>{const b=el('button','why-card',w.who);b.type='button';b.dataset.why=w.id;
   b.onpointerdown=e=>{if(used(w.id)||!whyPhase())return;drag(e,b,(x,y)=>cards.forEach(c=>c.b.classList.toggle('is-over',inside(c.b,x,y)&&!attached(c.it))),(x,y)=>{cards.forEach(c=>c.b.classList.remove('is-over'));const c=cards.find(c=>inside(c.b,x,y));if(c)attachWhy(c.it.id,w.id);});};
   b.onclick=()=>{if(b.dataset.dragged||blocked()||used(w.id))return;if(lock.locked){whySel='';refresh();return;}whySel=whySel===w.id?'':w.id;if(whySel)playEffect('click');refresh();};
   whyRow.append(b);return {w,b};});
  root.append(progress,tip,hand,lamps,whyRow);
  refresh=()=>{
   for(const {it,b,detail} of cards){b.classList.toggle('is-placed',placed(it));b.classList.toggle('is-selected',selected===it.id);b.setAttribute('aria-pressed',String(selected===it.id));
    // A sorted card keeps its place and shows why it helps or harms.
    b.classList.toggle('needs-why',whyPhase()&&!attached(it));
    if(placed(it)&&attached(it)&&(it.who||it.reason)&&!detail.dataset.why){detail.dataset.why='1';detail.replaceChildren(...(it.who?[el('b','case-group',it.group||''),document.createTextNode(' 까닭: '+it.who)]:reasonNodes(it)));if(it.feeding)b.setAttribute('aria-label',`${it.label}. ${it.group} 까닭: ${it.who||it.reason}`);}}
   const why=whyPhase();lamps.hidden=why;whyRow.hidden=!why;root.classList.toggle('is-why',why);tip.textContent=lock.locked?LOOK_NOTE+' 빛나는 사건 카드를 눌러 다시 읽어요.':why?'까닭 카드를 골라 알맞은 사건 카드에 붙여요. 한 장은 남아요.':task.instruction;
   paintLock(lock.locked,[...zones.map(z=>z.z),...whyCards.map(w=>w.b)],cards.map(c=>c.b),cards.filter(c=>c.it.id===missed).map(c=>c.b));
   for(const {w,b} of whyCards){b.classList.toggle('is-used',used(w.id));b.classList.toggle('is-selected',whySel===w.id);b.setAttribute('aria-pressed',String(whySel===w.id));}
   for(const {t,z,chips} of zones){const its=items.filter(it=>placed(it)&&it.target===t.id);z.classList.toggle('is-lit',its.length>0);if(chips.childElementCount!==its.length)chips.replaceChildren(...its.map(it=>el('span','lamp-chip',it.feeding?.result||it.label)));}
   root.classList.toggle('is-armed',!!selected||!!whySel);root.classList.toggle('is-complete',items.every(placed)&&items.every(attached));paintDots(-1,why?it=>placed(it)&&attached(it):placed);
  };
  refresh();
 }
 Promise.all([...root.querySelectorAll('img')].map(i=>i.decode())).then(()=>{if(disposed)return;root.inert=false;hooks.ready(true);},()=>{if(!disposed)hooks.ready(false);});
 const idle=()=>{};const assign=(id:string,target:string)=>attempt(id,target);
 return {refresh:()=>refresh(),showFrame:idle,endDemo:idle,setPlaybackRate:idle,setPreview:idle,setReveal:idle,setPlaying:idle,arm:idle,assignCard:assign,assign,place:assign,animateRun:(_ok,finish)=>finish(),dispose:()=>{disposed=true;events.abort();root.remove();}};
}
