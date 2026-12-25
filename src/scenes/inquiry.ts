import {el,button,heading,paragraph,slider,choices,modal,notice,reducedMotion,type Context} from '../ui';
import {stages} from '../content';
import {tasksFor} from '../curriculum';
import {type InquiryTask,type InquiryRecord} from '../inquiry-model';
import {taskIssues,invalidateRun} from '../inquiry-evaluate';
import {playEffect,voiceDialog} from '../audio';
import {guidance} from '../inquiry-guidance';
import {finishObservation,observationFrames} from '../inquiry-playback';
import type {Stage,Evidence} from '../model';
import {artFor,artTime,artKey} from '../artAssets';
import {canvas,draw} from '../draw';
import {addMark,markHint,markValid,observedKind} from '../observation';
import {isGermTask,germSummary,successFor} from '../germ-lab';
import {modelButton} from '../models';
import {currentRun,startRun,designCorrect} from '../inquiry-runs';
import {publishRecord} from '../inquiry-records';
import {sourceNotes} from '../inquiry-sources';
import {scienceTerms,emphasizeScience} from '../science-terms';
import {activityIllustration} from '../experience';
import {prepareInquiry,validTrackPair,validTimelinePair,reflectClaim,introduction} from '../inquiry-preparation';
import {chooseCase} from '../inquiry-actions';
import {mountScopeDecor} from '../renderers/scope-view';
import {mountTotoHint,totoSay} from '../toto-hint';
import '../inquiry-controls.css';
import '../inquiry-simplified.css';
import {termChips} from './inquiry-evidence';
import {trackCompare} from '../track-compare';
import {missLock,paintLock,LOOK_NOTE} from '../miss-lock';
const withEul=(word:string)=>{const code=word.charCodeAt(word.length-1)-0xac00;return word+(code<0||code>11171?'을(를)':code%28?'을':'를');};

const AUTO_RATE=2;
const backgrounds:Record<Stage,string>={M1:'fungi',M2:'water',M3:'archive',M4:'village',M5:'workshop'};
export function mentor(task:InquiryTask,record:InquiryRecord){const box=el('div','buddy-card');
const pic=el('img');
pic.src='assets/characters/companion-portrait.webp';
pic.alt='토끼 길잡이 토토';
const talk=el('div','buddy-speech');
talk.hidden=true;
let level=0;
const text=paragraph('');
const more=button('다른 힌트',()=>{level=Math.min(2,level+1);
draw();
playEffect('hint');},'text-button');
const draw=()=>{text.textContent=[guidance(task,record).action, task.kind==='microscope'?'관찰 사진과 확대된 모습을 나란히 살펴봐요.':'화면의 자료를 다시 열고 표시나 기록을 살펴봐요.',task.kind==='connect'||task.kind==='sort'||
  task.kind==='collect'?'자료를 다시 읽고, 고른 답이 자료의 내용과 어울리는지 살펴봐요.':'방금 조작한 결과와 앞 기록에서 달라진 점을 찾아봐요. 그 차이를 고른 설명과 비교해요.'][level];
more.disabled=level===2;};
talk.append(text,more,button('자료·관찰 조건',()=>modal('자료와 관찰 조건',[sourceNotes(task)]),'text-button'));
const b=button('',()=>{talk.hidden=!talk.hidden;
level=0;
draw();
b.setAttribute('aria-expanded',String(!talk.hidden));
playEffect('hint');},'buddy-toggle');
b.setAttribute('aria-label','토토의 힌트');
b.setAttribute('aria-expanded','false');
b.append(pic,el('span','','토토에게 힌트'));
box.append(b,talk);
return box;}
/** 2026-12-25: Toto's hints while the learner taps, on the overlaid photos, where the paramecium moved to (M2-3). */
const TRACK_TAP_HINTS=['점선은 처음 자리야. 지금 짚신벌레가 있는 곳을 눌러 봐.','점선 밖으로 몸이 나온 쪽을 눌러 봐. 거기가 짚신벌레가 옮겨 간 곳이야.'];
export function inquiryScene(ctx:Context,stage:Stage){
 const progress=ctx.attempt.inquiry;const list=tasksFor(stage);let index=progress.current[stage]??0;index=Math.max(0,Math.min(3,index));const task=list[index];const r=progress.records[task.id]??=prepareInquiry(task);let disposed=false;ctx.cleanup(()=>disposed=true);
 // 2026-12-25: a save from before the 「옮겨 간 곳」 tap can sit in the microscope; open the overlay that step now asks for.
 if(task.kind==='track'&&!r.completedAt&&r.level===2&&validTrackPair(r)&&r.assignments.moved!=='yes')r.level=0;
 const linking=['collect','connect','sort'].includes(task.kind),quiz=linking&&task.id!=='M1-4',lapse=task.kind==='timeline'&&['M4-1','M4-2'].includes(task.id),scope=['M1-2','M1-3'].includes(task.id),brew=['M5-1','M5-2','M5-3'].includes(task.id),germ=isGermTask(task),board=quiz||lapse||scope||brew||germ;
 ctx.host.classList.add('expedition-shell',`stage-${stage}`);
 ctx.host.classList.toggle('link-task',linking&&!quiz);
 ctx.host.classList.toggle('quiz-task',board);
 ctx.host.dataset.stage=stage;
 ctx.host.dataset.kind=task.kind;
 ctx.host.style.setProperty('--facility-image',`url('/assets/places/${backgrounds[stage]}.webp')`);
 const head=el('div','expedition-header');
 const emblem=activityIllustration(task,'mission-emblem');
 const titles=el('div','mission-titles');
 titles.append(el('span','eyebrow',`MISSION ${stage.slice(1).padStart(2,'0')} · ${stages.find(s=>s.id===stage)!.title} · ${index+1}번째 발견`),heading(task.title));
 head.append(emblem,titles);
 ctx.host.append(head);
 const grid=el('div','expedition-workspace');
 const work=el('section','expedition-work');
 const host=el('div','expedition-canvas-host');
 host.setAttribute('aria-label',task.title+' 탐구 장면');
 const badge=el('span','model-badge',task.kind==='build'?'관계 설명 모형':'관찰·조사 모형');
 work.append(host);
 if(!linking)work.append(badge);
 const side=el('aside','expedition-panel');
 grid.append(work);
 if(task.kind!=='summary'&&task.id!=='M1-4'&&!lapse&&!scope&&!brew&&!germ)grid.append(side);
 ctx.host.append(grid);
 let running=false,ready=false;
 // 2026-11-16: finishing an activity opens its discovery record by itself; the footer button stays for revisits.
 let trackPlay=false,liveTime:number|undefined,trackCapture:HTMLButtonElement|undefined;
 const autoRecord=['collect','connect','sort','microscope','timeline','sample'].includes(task.kind)||brew||germ;let wasReady=guidance(task,r).ready,autoTimer:ReturnType<typeof setTimeout>|undefined;ctx.cleanup(()=>clearTimeout(autoTimer));
 const loading=el('div','inquiry-loading','관찰 이미지를 준비하고 있어요…');loading.setAttribute('role','status');work.append(loading);
 const status=el('div','inquiry-status');const counter=el('strong','inquiry-counter');
 const action=paragraph('','next-instruction');action.setAttribute('aria-live','polite');
 const meter=el('div','inquiry-meter');meter.setAttribute('aria-hidden','true');
 const feedback=el('p','inquiry-feedback');feedback.setAttribute('role','status');
 status.append(counter,meter,feedback,action);
 const panelBody=el('div','expedition-panel-body');
 const tools=el('div','expedition-tools');tools.setAttribute('aria-label','탐구 도구');tools.inert=true;
 const sourcePreview=el('section','source-preview');sourcePreview.hidden=true;sourcePreview.setAttribute('aria-label','선택한 자료');
 const sourceNext=paragraph('','source-next');sourceNext.setAttribute('role','status');
 const playback=el('div','inquiry-playback');playback.hidden=true;
 panelBody.append(sourcePreview,tools);side.append(status,playback,panelBody);
 ctx.cleanup(()=>{if(running){const run=r.runs.at(-1);if(run?.status==='running')run.status='interrupted';ctx.save();}});
 let view:ReturnType<typeof import('../renderers/inquiry2d').mountInquiry>|undefined;
 const putLabel=(t:{id:string;label:string})=>t.label+'에 연결';
 let selectedCard='',demoStep=-1,editingClaim=false,editingAction=false;
 // 2026-12-26: a wrong claim or evidence (M4-4) and a wrong action (M5-4) lock those answers until the learner reads the case again.
 const answerLock=missLock(['look'],r);
 const lookItem=task.kind==='review'?task.items.find(i=>i.target==='help'):undefined;
 // M5-4 actions are listed in an order that never pairs a case with the action in the same place.
 // A wrong claim already submitted (saved) keeps the answers locked when the review is opened again.
 if(lookItem&&r.submitted&&!r.completedAt&&r.assignments.claim&&r.assignments.evidence&&(r.assignments.claim!=='somehelp'||r.assignments.evidence!==lookItem.id))answerLock.miss();
 const actionOrder=task.kind==='publish'?[...task.targets.slice(1),task.targets[0]]:task.targets;
 let demoButton:HTMLButtonElement|undefined,recordButton:HTMLButtonElement|undefined;
 const showMeter=(done:number,total:number)=>{
  if(meter.childElementCount!==total)meter.replaceChildren(...Array.from({length:total},()=>el('span')));
  Array.from(meter.children).forEach((segment,i)=>segment.classList.toggle('complete',i<done));
 };
 const updateStatus=()=>{
  if(demoStep>=0)return;
  playback.hidden=task.kind!=='build'||!r.prediction||!!currentRun(r);
  if(demoButton)demoButton.hidden=!observationFrames(task,r).length;
  updateReadouts();
  const g=guidance(task,r,selectedCard);
  status.hidden=(linking||task.kind==='review')&&!sourcePreview.hidden;
  counter.textContent=g.ready?(task.kind==='review'&&r.assignments.initial?(r.assignments.decision==='revise'?'✓ 생각을 바꿨어요':'✓ 생각이 그대로예요'):'✓ 기록 준비 완료'):`${g.done} / ${g.total}`;
  showMeter(g.done,g.total);
  const instruction=answerLock.locked?(task.kind==='publish'?LOOK_NOTE+' 고른 사례의 근거를 다시 읽어요.':`${LOOK_NOTE} ‘${lookItem?.label}’ 자료를 다시 읽어요.`):editingClaim?'두 자료를 떠올리며 내 주장을 다시 골라요.':editingAction?'고른 사례에 쓰인 생물의 작용을 다시 골라요.':running?'설계도에서 작용이 어느 칸까지 이어지는지 살펴봐요.':g.action;
  const moved=task.kind==='track'&&Number.isFinite(r.pins[0])&&Math.abs(Math.round(trackPlay&&liveTime!==undefined?liveTime:r.time)-r.pins[0])>=3;
  if(trackCapture?.isConnected)trackCapture.disabled=!moved;
  const shownInstruction=task.kind==='track'&&trackPlay&&r.level<2&&!validTrackPair(r)?(moved?'위치가 달라졌어요. ‘나중 사진 찍기’를 눌러요.':'▶ 짚신벌레가 움직이는 중이에요. 처음 사진과 비교하며 살펴봐요.'):instruction;
  if(action.textContent!==shownInstruction)action.textContent=shownInstruction;
  if(sourceNext.textContent!==g.action)sourceNext.textContent=g.action;
  status.classList.toggle('ready',g.ready);ctx.host.classList.toggle('record-ready',g.ready);
  if(autoRecord&&g.ready&&!wasReady&&!r.completedAt&&ready){clearTimeout(autoTimer);autoTimer=setTimeout(()=>{if(!disposed&&demoStep<0&&!running&&guidance(task,r).ready&&!document.querySelector('dialog[open]'))next.click();},task.kind==='timeline'?4500:scope||brew||germ?3200:task.items.some(it=>it.reason)?5000:1700);}
  wasReady=g.ready;
  if(task.kind==='track'&&recordButton)recordButton.disabled=!ready||demoStep>=0||!g.ready;
  if(board){
   if(recordButton)recordButton.disabled=!ready||!g.ready;
   side.hidden=true;
  }
 };
 const save=()=>{feedback.textContent='';r.submitted=false;ctx.save();updateStatus();};
 const paint=()=>{view?.refresh();save();};
 if(task.kind==='track'){const keep=setInterval(()=>{if(trackPlay&&demoStep<0&&ready&&view&&r.level<2&&!validTrackPair(r))view.setPlaying(true);},300);ctx.cleanup(()=>clearInterval(keep));}
 // 2026-12-25: these activities' screens do not call Toto themselves, so a mistake brings out his recorded second hint.
 const totoOnRetry=['M2-1','M2-2','M2-3','M2-4','M4-4','M5-4'].includes(task.id);
 // A press on a locked answer says where to look; Toto stays quiet so his recorded hint is not repeated on every press.
 const lockedNote=()=>{feedback.dataset.kind='retry';feedback.textContent=LOOK_NOTE;};
 const info=(text:string,kind:'retry'|'success'='retry')=>{feedback.dataset.kind=kind;feedback.textContent=text;if(kind==='retry'&&totoOnRetry&&task.hints)totoSay(ctx.host,{text:task.hints[1],mood:'hint'});};
 const source=(id:string,fromList=false)=>{
  const it=task.items.find(i=>i.id===id);if(!it||running||disposed)return;
  if(task.kind==='review'&&!r.assignments.initial)return info('새 자료를 보기 전 생각을 먼저 골라요.');
  if(!r.opened.includes(id))r.opened.push(id);
  if(quiz){save();return;}
  feedback.textContent='';
  if(['collect','connect','sort','build'].includes(task.kind)){
   selectedCard=id;if(fromList)view?.arm(id);
  }
  sourcePreview.hidden=false;sourcePreview.classList.remove('filed');sourcePreview.replaceChildren(...linking?[sourceNext]:[],emphasizeScience(paragraph(it.detail)));
  // 2026-11-15: opening a source is reading it. The text stays beside the next choice instead of asking for a separate "확인" tap.
  if(task.kind==='review'){
   sourcePreview.prepend(el('strong','source-title',it.label));
   if(ctx.state.settings.large){sourcePreview.hidden=true;modal(it.label,[paragraph(it.detail)]);}
  }
  if(linking&&ctx.state.settings.large){sourcePreview.hidden=true;modal(it.label,[paragraph(it.detail)]);}
  panelBody.scrollTop=0;
  if(task.kind==='build'){
   const targets=el('div','source-targets');
   for(const t of task.targets)targets.append(button(putLabel(t),()=>{
    if(running||disposed)return;
    view?.assignCard(id,t.id);
   },'secondary'));
   if(fromList)sourcePreview.append(targets);
   else{const options=el('details','inline-targets');options.append(el('summary','','버튼으로 칸 고르기'),targets);sourcePreview.append(options);}
  }
  save();
  if(task.kind==='review'){controls();view?.refresh();}
 };
 // DOM quizzes and observations load their own small renderers.
 const scene=():Promise<typeof import('../renderers/inquiry2d').mountInquiry>=>task.kind==='summary'?
   import('../renderers/pond-summary').then(m=>(host,t,rec,hooks)=>m.mountPondSummary(host,t,rec,progress.records,hooks)):germ?import('../renderers/germ-games').then(m=>(host,t,rec,hooks)=>m.mountGermGame(host,t,rec,hooks,progress.records)):scope?
   import('../renderers/scope-games').then(m=>m.mountScopeGame):brew?(task.id==='M5-1'?import('../renderers/yogurt-game').then(m=>m.mountYogurtGame):import('../renderers/build-games').then(m=>m.mountBuildGame)):task.kind==='microscope'?
   import('../renderers/simple-microscope').then(m=>m.mountMicroscope):task.id==='M1-4'?import('../renderers/fungi-sort').then(m=>m.mountFungiSort):task.id==='M4-3'?
   import('../renderers/choice-games').then(m=>m.mountChoiceGame):lapse?import('../renderers/timeline-games').then(m=>m.mountTimelineGame):quiz?
   import('../renderers/quiz-board').then(m=>m.mountQuizBoard):import('../renderers/inquiry2d').then(m=>m.mountInquiry);
 void scene().then(async mount=>{await document.fonts.ready;
 if(disposed)return;
 view=mount(host,task,r,{assigned:()=>{selectedCard='';
 sourcePreview.hidden=true;
 sourcePreview.replaceChildren();
 updateStatus();},changed:()=>{save();
 controls();},open:source,feedback:info,tick:t=>{liveTime=t;
 if(trackPlay)updateStatus();},ready:(ok)=>{
  if(disposed)return;
  ready=ok;if(demoButton)demoButton.disabled=!ok;tools.inert=!ok||demoStep>=0;next.disabled=!ok||demoStep>=0;updateStatus();
  if(ok){loading.remove();ctx.host.dispatchEvent(new Event('activity-ready',{bubbles:true}));
   // 2026-11-18: M2-3 opens with the paramecium clip already swimming.
   if(task.kind==='track'&&Number.isFinite(r.pins[0])&&!trackPlay&&!reducedMotion(ctx.state.settings.reduced)&&r.level<2&&!validTrackPair(r)){trackPlay=true;controls();}}
  else{loading.replaceChildren(paragraph('관찰 이미지를 준비하지 못했어요. 연결을 확인하고 다시 열어요.'),button('이미지 다시 준비',ctx.render));}
 }},reducedMotion(ctx.state.settings.reduced));ctx.cleanup(view.dispose);}).catch(()=>{loading.replaceChildren(paragraph('장면을 열지 못했어요.'),button('다시 열기',ctx.render));});
 const nakedWater=()=>{
  const box=el('div','naked-eye-view'),field=el('div','scope-field'),img=el('img');
  img.src='assets/ui/water-drop.webp';img.alt='눈으로 본 투명한 물방울';field.append(img);box.append(field);
  const decor=mountScopeDecor(box,'water');decor.show('eye');
  modal('눈으로 본 연못물',[box,paragraph('눈으로는 물방울이 보여요. 짚신벌레는 현미경으로 살펴봐요.')]);
 };
 const drawControls=()=>{trackCapture=undefined;tools.replaceChildren();playback.querySelector('.run-play')?.remove();
  tools.dataset.phase=task.kind==='review'?(!r.assignments.initial?'initial':!task.items.every(it=>r.opened.includes(it.id))?'sources':!r.assignments.claim||editingClaim?'claim':'evidence'):task.kind;
  if(task.kind==='microscope'){
   if(!r.capture){
    const modes=el('div','observation-modes');modes.setAttribute('role','group');modes.setAttribute('aria-label','관찰 방법');
    for(const [level,label] of [[0,'눈으로 보기'],[1,'돋보기로 보기'],[2,r.level===2?'현미경으로 보기':'현미경으로 관찰하기']] as const){
     const mode=button(label,()=>{
      if(r.level===level)return;
      r.level=level;r.zoom=1;r.light=65;paint();controls();
      tools.querySelector<HTMLButtonElement>(`[data-view-level="${level}"]`)?.focus({preventScroll:true});
      playEffect(level===2?'capture':'click');
     },level===2&&r.level<2?'primary':'secondary');
     // 2026-11-17: on short screens the row shows only 눈 · 돋보기 · 현미경; the full name stays as the button name.
     const cut=label.search(/(으로|로) /);mode.replaceChildren(label.slice(0,cut),el('span','mode-suffix',label.slice(cut)));mode.setAttribute('aria-label',label);
     mode.dataset.viewLevel=String(level);mode.setAttribute('aria-pressed',String(r.level===level));modes.append(mode);
    }
    tools.append(modes);
   }
   if(r.level===2&&!r.capture){
    const sharp=()=>Math.abs(r.focus-65)<=12;
    const capture=button('관찰 사진 남기기',()=>{if(!sharp())return info('초점을 맞춰 선명하게 보아요.');r.capture=true;r.level=2;r.light=65;r.marks=[];paint();controls();playEffect('capture');},'primary',!sharp());
    tools.append(slider('초점',35,95,5,r.focus,v=>{const was=sharp();r.focus=v;paint();capture.disabled=!sharp();if(!was&&sharp())playEffect('focus');}),capture);
   }else if(r.capture)tools.append(...task.features?[]:[paragraph(task.organism==='mushroom'?'포자는 버섯의 주름에서 만들어져요. 알맞은 조건에서 균사가 자랄 수 있어요.':task.organism==='mold'?'이 곰팡이는 균사로 이루어져 있고, 포자주머니 안에서 포자가 만들어져요.':'해캄은 초록색이고 여러 마디가 실처럼 이어져 있어요.')],
    // 2026-12-22: the learner records one feature they saw before the discovery is written down. The step card above asks for it.
    ...task.features?[(()=>{const box=choices(task.features,r.assignments.feature||'',id=>{r.assignments.feature=id;playEffect('click');paint();controls();tools.querySelector<HTMLButtonElement>('.feature-choices [aria-pressed=true]')?.focus({preventScroll:true});});box.classList.add('feature-choices');box.setAttribute('role','group');box.setAttribute('aria-label','내가 본 특징 고르기');return box;})()]:[],
    button('다시 관찰하기',()=>{r.capture=false;
   r.marks=[];
   r.level=2;
   r.focus=65;
   paint();
   controls();}));
  }else if(task.kind==='track'&&r.level===2){
   const found=r.marks.filter(p=>markValid(task,r,p)).length;
   const choice=el('div','cilia-choice');
   if(!found)choice.append(paragraph('가는 털은 어디에 있나요?'),
    // 2026-12-25: both answers look the same, so the colour no longer gives the answer away.
    button('몸 둘레',()=>{if(addMark(task,r,{x:.17,y:.501})){paint();controls();playEffect('snap');recordButton?.focus({preventScroll:true});}}),
    button('몸 안쪽',()=>info('그림에서 몸 바깥의 잔털을 살펴봐요.')));
   // 2026-11-17: the question gives way to the count once a mark is placed; undo appears only when there is something to undo.
   tools.append(found?paragraph(`현미경 · 몸 둘레 표시 ${found}곳`):choice,...r.marks.length?[button('표시 되돌리기',()=>{r.marks.pop();paint();controls();},'secondary')]:[],button('움직임 다시 보기',()=>{r.level=0;paint();controls();}));
  }else if(task.kind==='track'){
   const photos=el('div','track-photos');photos.setAttribute('aria-label','내가 찍은 짚신벌레 사진');
   for(let i=0;i<2;i++){const card=el('figure','track-photo'),caption=el('figcaption','',i===0?'처음 사진':'나중 사진');const at=r.pins[i];
    if(Number.isFinite(at)){const picture=el('img');picture.src=`assets/study/live/paramecium-${String(Math.max(0,Math.min(20,Math.round(at*2)))).padStart(2,'0')}.webp`;picture.alt=(i===0?'처음':'나중')+'에 찍은 같은 짚신벌레의 위치';card.append(picture);card.classList.add('is-taken');}
    else card.append(el('span','track-photo-empty',i===0?'① 처음 모습':'② 움직인 뒤'));
    card.append(caption);photos.append(card);
   }
   // 2026-12-25: once both photos are taken the learner taps where it moved to, on the photos laid over each other.
   const moved=r.assignments.moved==='yes'||!!r.completedAt;
   if(!validTrackPair(r)||moved)tools.append(photos);
   const moment=()=>Math.round(trackPlay&&liveTime!==undefined?liveTime:r.time);
   const halt=()=>{if(trackPlay){r.time=moment();trackPlay=false;liveTime=undefined;view?.setPlaying(false);}};
   if(!Number.isFinite(r.pins[0])){
    tools.append(button('처음 사진 찍기',()=>{const at=moment();halt();r.pins=[at];delete r.assignments.moved;r.time=at;trackPlay=!reducedMotion(ctx.state.settings.reduced);paint();controls();if(trackPlay)view?.setPlaying(true);playEffect('capture');},'primary'));
   }else if(!validTrackPair(r)){
    const toggle=button(trackPlay?'잠깐 멈추기':'움직임 보기',()=>{if(trackPlay){halt();view?.setPreview(true);paint();controls();}else{trackPlay=true;view?.setPlaying(true);controls();updateStatus();}},'secondary');
    const advance=button('움직인 모습 보기',()=>{halt();const first=r.pins[0];r.time=first<=5?first+5:first-5;view?.setPreview(true);paint();controls();playEffect('page-turn');},'secondary');
    trackCapture=button('나중 사진 찍기',()=>{const at=moment();if(Math.abs(at-r.pins[0])<3)return info('움직인 모습 보기를 누른 뒤 나중 사진을 찍어요.');halt();r.time=at;r.pins[1]=at;view?.setPreview(false);paint();controls();playEffect('capture');},'primary',Math.abs(moment()-r.pins[0])<3);
    tools.append(toggle,advance,trackCapture);
   }else{
    tools.append(paragraph(moved?'짚신벌레가 옮겨 갔어요!':'두 사진에서 위치가 달라졌나요?','track-compare-question'));
    if(!moved)tools.append(trackCompare(r.pins,()=>{r.assignments.moved='yes';paint();controls();playEffect('snap');info('맞아요. 나중 사진에서 몸이 옮겨 갔어요.','success');},
     ()=>{r.misses++;save();playEffect('retry');info('점선 안은 처음 자리예요. 몸이 점선 밖으로 나온 쪽을 찾아봐요.');}));
    else if(r.v===2)tools.append(button('현미경으로 움직임의 비밀 찾기',()=>{halt();r.level=2;paint();controls();playEffect('capture');},'primary'));
   }
  }else if(task.kind==='timeline'){
   if(!validTimelinePair(r))tools.append(slider('관찰 순서',0,3,1,r.time,v=>{r.time=v;view?.setPreview(true);paint();}),
    button(`이전 고정${r.pins[0]===undefined?'':` · ${r.pins[0]+1}`}`,()=>{r.pins=[r.time];r.marks=[];view?.setPreview(true);paint();controls();playEffect('capture');}),
    button(`이후 고정${r.pins[1]===undefined?'':` · ${r.pins[1]+1}`}`,()=>{if(!Number.isFinite(r.pins[0])||r.time<=r.pins[0])return info('이전보다 뒤의 관찰 순서를 골라요.');if(r.pins[1]!==r.time)r.marks=[];r.pins[1]=r.time;view?.setPreview(false);paint();controls();playEffect('capture');}));
   else{
    tools.append(slider('전후 겹쳐 보기',0,100,5,50,v=>view?.setReveal(v/100)));
    tools.append(button('변화 위치 고르기',()=>alternative()));
    if(r.marks.length&&!r.marks.every(p=>markValid(task,r,p)))tools.append(button('표시 되돌리기',()=>{r.marks=[];paint();controls();}));
    const process=paragraph(task.organism==='bread'?'곰팡이가 자라 먹을 빵이 변질되었어요. 이 빵은 먹지 않아요.':'균류와 세균은 죽은 생물의 물질을 분해하는 데 관여해요. 전후 모습만으로 어떤 생물이 관여했는지 모두 알 수는 없어요.','process-note');
    tools.append(button(r.opened.includes('process')?'✓ 조사 자료 다시 보기':'관련 조사 자료 읽기',()=>{
     modal('변화를 설명하는 조사 자료',[process]);
     if(!r.opened.includes('process')){r.opened.push('process');save();controls();}
    },r.opened.includes('process')?'secondary':'primary'));
   }
  }else if(task.kind==='sample'){
   if(!r.assignments.site)tools.append(choices([{id:'edge',label:'물가 가까이'},{id:'plant',label:'물풀 가까이'}],'',v=>{r.assignments.site=v;r.sequence=0;paint();controls();}));
   else if(r.sequence<3)tools.append(button(r.sequence===2?'한 방울 옮기기':'한 방울 채집',()=>{r.sequence=r.sequence<2?2:3;paint();controls();playEffect(r.sequence===3?'pipette-drop':'water');},'primary'));
  }else if(task.kind==='build'){
   const yes='사례처럼 이어질 것 같아요',no='중간에 멈출 것 같아요';
   const filled=task.targets.every(t=>!!r.assignments[t.id]);
   if(!running)tools.append(button('자료 골라 연결하기',()=>alternative()));
   if(!filled){updateStatus();return;}
   const run=currentRun(r);
   if(run&&run.result&&(!run.reflection||r.reflection!==run.reflection)){run.reflection=r.reflection=run.prediction===run.result?'matches':'differs';ctx.save();}
   if(run)tools.append(button('새 예상으로 다시 실험',()=>{invalidateRun(r);save();controls();view?.refresh();}));
   else if(!running&&!r.prediction)tools.append(paragraph('나의 예상','field-label'),choices([{id:'supported',label:yes},{id:'stopped',label:no}],r.prediction,v=>{r.prediction=v;save();controls();}));
   if(!run&&r.prediction&&!running)tools.append(button('예상 바꾸기',()=>{r.prediction='';save();controls();},'text-button'));
   if(!run)playback.prepend(button(running?'흐름을 시험하고 있어요…':'설계 가동',()=>{if(running)return;
   if(!r.prediction)return info('가동하기 전에 어떤 결과일지 예상해요.');
   const valid=designCorrect(task,r),attempt=startRun(r);
   running=true;
   save();
   controls();
   playEffect('run');
   const finish=()=>{if(disposed)return;
   running=false;
   attempt.status='completed';
   attempt.result=valid?'supported':'stopped';
   r.runResult=attempt.result;
   attempt.reflection=r.reflection=attempt.prediction===attempt.result?'matches':'differs';
   save();
   view?.refresh();
   playEffect(valid?'success':'retry');
   info(valid?'설계가 끝까지 이어졌어요!':task.feedback,valid?'success':'retry');
   controls();};
   view?.animateRun(valid,finish);},'primary observation-play run-play',running||!r.prediction||!task.targets.every(t=>r.assignments[t.id])));
   if(run){const same=run.reflection==='matches';const verdict=paragraph(same?'내 예상과 같았어요!':'내 예상과 달랐어요. 결과를 보고 생각을 고쳤어요.','run-reflection');verdict.dataset.result=run.reflection;tools.append(verdict);}
  }else if(task.kind==='review'){
   if(!r.assignments.initial&&r.completedAt)tools.append(paragraph('도움과 피해로 나눠 본 기록이에요.'));
   else if(!r.assignments.initial)tools.append(choices([{id:'allbad',label:'작은 생물은 모두 해로울 것 같아요'},{id:'somehelp',label:'도움을 주는 작은 생물도 있을 것 같아요'}],'',v=>{r.assignments.initial=v;reflectClaim(r);save();controls();}));
   else if(!task.items.every(it=>r.opened.includes(it.id)))task.items.forEach(it=>tools.append(button((r.opened.includes(it.id)?'✓ ':'')+it.label,()=>source(it.id))));
   else if(answerLock.locked&&lookItem){
    const claim=choices(task.targets,r.assignments.claim||'',()=>lockedNote()),evidence=choices(task.items.map(it=>({id:it.id,label:it.label.replace('새 자료: ','')})),r.assignments.evidence||'',()=>lockedNote());
    const again=button(`✓ ${lookItem.label} 다시 읽기`,()=>{source(lookItem.id);answerLock.look();
     // The wrong parts go with the lock, so a reopened record is not locked again by the old answer.
     if(r.assignments.claim!=='somehelp')delete r.assignments.claim;if(r.assignments.evidence!==lookItem.id)delete r.assignments.evidence;reflectClaim(r);r.submitted=false;save();editingClaim=true;controls();},'secondary');
    paintLock(true,[...claim.querySelectorAll<HTMLElement>('button'),...evidence.querySelectorAll<HTMLElement>('button')],[again]);
    tools.append(again,paragraph('내 주장','field-label'),claim,paragraph('내 주장을 뒷받침하는 근거','field-label'),evidence);
   }else if(!r.assignments.claim||editingClaim){
    tools.append(paragraph('자료를 읽은 뒤, 내 주장','field-label'),choices(task.targets,r.assignments.claim||'',v=>{r.assignments.claim=v;editingClaim=false;sourcePreview.hidden=true;reflectClaim(r);save();controls();}));
   }else{
    tools.append(paragraph(`내 주장: ${task.targets.find(t=>t.id===r.assignments.claim)?.label}`,'review-claim'),paragraph('내 주장을 뒷받침하는 근거','field-label'),choices(task.items.map(it=>({id:it.id,label:it.label.replace('새 자료: ','')})),r.assignments.evidence||'',v=>{r.assignments.evidence=v;save();controls();}),button('주장 다시 고르기',()=>{editingClaim=true;controls();},'text-button'));

   }
  }else if(task.kind==='publish'){
   const selected=task.items.find(it=>it.id===r.assignments.case);
   if(selected){
    // The chosen case already contains its evidence; do not ask learners to choose the identical case twice.
    if(r.assignments.evidence!==selected.id){r.assignments.evidence=selected.id;save();}
    if(!r.assignments.action||editingAction||answerLock.locked){
     const box=choices(actionOrder,r.assignments.action||'',v=>{
      if(answerLock.locked)return lockedNote();
      // A wrong action is not stored: the choices lock until the case's evidence is read again.
      if(v!==selected.target){answerLock.miss();controls();return info(`${LOOK_NOTE} 빛나는 ‘${selected.label} 근거 다시 읽기’를 눌러요.`);}
      editingAction=false;const previous=introduction(task,r);r.assignments.action=v;if(!r.note||r.note===previous)r.note=introduction(task,r);paint();controls();
     });
     // While locked the glowing button comes first, right under the instruction, above Toto's bubble.
     if(answerLock.locked){const again=button(`✓ ${selected.label} 근거 다시 읽기`,()=>{source(selected.id);answerLock.look();controls();},'secondary');tools.append(again);paintLock(true,box.querySelectorAll<HTMLElement>('button'),[again]);}
     tools.append(paragraph('어떤 생물의 작용인가요?','field-label'),box);
    }
    if(r.assignments.action&&!editingAction&&!answerLock.locked){
    const note=el('textarea');note.maxLength=100;note.value=r.note;note.placeholder='사례와 작용을 연결하면 소개 문장이 만들어져요.';note.setAttribute('aria-label','내 소개 문장');note.oninput=()=>{r.note=note.value;save();view?.refresh();};
    tools.append(note);
    tools.append(button('작용 다시 고르기',()=>{editingAction=true;controls();},'text-button'));
    }
    if(r.assignments.action&&!editingAction&&!answerLock.locked)tools.append(button('소개할 사례 바꾸기',()=>{
     const dialog=modal('친구에게 소개할 사례',task.items.map(item=>button(item.label,()=>{
      if(chooseCase(task,r,item.id)){paint();controls();}
      dialog.close();
      tools.querySelector<HTMLElement>('.choices button')?.focus();
     },'secondary',item.id===selected.id)));
    },'text-button'));
   }else tools.append(choices(task.items,'',id=>{if(chooseCase(task,r,id)){paint();controls();}}));
  }else{
  }
  sourcePreview.inert=running;if(running)tools.querySelectorAll<HTMLButtonElement>('button').forEach(b=>b.disabled=true);
  updateStatus();
 };
 // Keep each question with its choices; wrapping must not detach a label from its answers.
 const organizeControls=()=>{
  Array.from(tools.querySelectorAll<HTMLElement>(':scope > .field-label')).forEach((label,i)=>{
   const answers=label.nextElementSibling;
   if(!answers?.classList.contains('choices'))return;
   const group=el('div','inquiry-choice-group');
   label.id=`${task.id}-choice-${i}`;group.setAttribute('role','group');group.setAttribute('aria-labelledby',label.id);
   label.before(group);group.append(label,answers);
  });
  for(const choice of tools.querySelectorAll<HTMLButtonElement>('.choices > .button')){
   choice.replaceChildren(el('span','inquiry-choice-label',choice.textContent||''));
  }
  for(const field of tools.querySelectorAll<HTMLElement>('.field.slider')){
   const input=field.querySelector<HTMLInputElement>('input[type=range]');
   const label=field.querySelector('.field-label');
   if(!input||!label)continue;
   const value=el('output','instrument-readout');value.setAttribute('aria-hidden','true');label.append(value);
   input.addEventListener('input',updateReadouts);
   for(const step of field.querySelectorAll('.step'))step.addEventListener('click',updateReadouts);
  }
  updateReadouts();
 };
 function updateReadouts(){
  for(const field of tools.querySelectorAll<HTMLElement>('.field.slider')){
   const input=field.querySelector<HTMLInputElement>('input[type=range]');
   const value=field.querySelector('output');if(!input||!value)continue;
   const name=input.getAttribute('aria-label');
   value.textContent=name==='관찰 순서'?`${+input.value+1} / ${+input.max+1}`:name==='관찰 시점'?`${input.value} / ${input.max}`:`${input.value}${name==='밝기'?'%':''}`;
  }
 }
 const toolControls=()=>Array.from(tools.querySelectorAll<HTMLElement>('button,input,textarea,summary'));
 const controlName=(node:HTMLElement)=>(node.getAttribute('aria-label')||node.textContent||'').replace(/^✓ /,'').split(' · ')[0];
 const controls=()=>{
  const active=document.activeElement as HTMLElement;
  const previous=toolControls();
  const index=previous.indexOf(active);
  const name=index>=0?controlName(active):'';
  drawControls();
  organizeControls();
  if(index<0)return;
  const current=toolControls();
  const usable=(n:HTMLElement)=>!n.matches(':disabled')&&!!n.getClientRects().length;
  const same=current.filter(n=>controlName(n)===name&&usable(n));
  const target=same.find(n=>n===current[index])||same[0]||current.slice(index).find(usable)||current.find(usable);
  target?.focus({preventScroll:true});
 };
 controls();
 const alternative=()=>{
  if(!ready||running)return info(running?'실험 중에는 설계를 바꿀 수 없어요.':'이미지가 준비되면 조작할 수 있어요.');
  if(task.kind==='timeline'&&validTimelinePair(r))view?.setPreview(false);
  const list:Node[]=[];let selected='';
  if(task.kind==='build'){
   const picked=paragraph('자료를 먼저 살펴보고 선택해요.');
   picked.setAttribute('role','status');
   list.push(picked);
   const buttons:HTMLButtonElement[]=[];
   task.items.forEach(it=>{const b=button(it.label,()=>{selected=it.id;
   source(it.id,true);
   picked.textContent=`선택한 자료: ${it.label} · ${it.detail}`;
   buttons.forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
   save();});
   b.setAttribute('aria-pressed','false');
   buttons.push(b);
   list.push(b);});
   for(const t of task.targets)list.push(button(putLabel(t),()=>{if(!selected){picked.textContent='먼저 자료를 골라요.';
   return;}
   view?.assignCard(selected,t.id);
   const it=task.items.find(i=>i.id===selected)!,correct=!!it.target&&r.assignments[it.target]===it.id;
   picked.textContent=correct?`✓ ${withEul(it.label)} 알맞은 칸에 연결했어요.`:task.feedback;
   info(picked.textContent,correct?'success':'retry');}));
  }else if(task.kind==='timeline'){
   const picture=artFor(observedKind(task,r),r.pins[1]??r.time);
   const pad=el('div','mark-pad');const cross=el('span','mark-cross');cross.setAttribute('aria-hidden','true');
   const message=paragraph('사진 위의 조준점을 옮긴 뒤 표시 버튼을 눌러요.','mark-message');message.setAttribute('role','status');
   let x=.5,y=.45;const aim=()=>{cross.style.left=x*100+'%';cross.style.top=y*100+'%';};aim();
   const horizontal=slider('표시 가로 위치',0,1,.01,x,v=>{x=v;aim();});
   const vertical=slider('표시 세로 위치',0,1,.01,y,v=>{y=v;aim();});
   horizontal.querySelector('.field-label')!.textContent='조준점 왼쪽 ↔ 오른쪽';
   vertical.querySelector('.field-label')!.textContent='조준점 위 ↕ 아래';
   if(picture){
    const img=el('img');img.src=picture.src;img.alt=picture.label;pad.append(img,cross);
    pad.onclick=e=>{const rect=pad.getBoundingClientRect();x=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));y=Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height));horizontal.querySelector('input')!.value=String(x);vertical.querySelector('input')!.value=String(y);aim();};
    list.push(pad);
   }
   const say=(text:string)=>{message.textContent=text;};
   list.push(message,horizontal,vertical,button('이 위치 표시',()=>{
    if(!validTimelinePair(r))return say('먼저 이전과 이후를 고정해요.');if(!addMark(task,r,{x,y}))return say(markHint(task,r));paint();controls();playEffect('snap');say(`✓ 특징을 표시했어요. 지금까지 ${r.marks.length}곳을 찾았어요.`);}));
  }
  const controlDialog=modal(task.kind==='build'?'자료 골라 연결하기':'변화 위치 고르기',list);
  if(controlDialog.querySelector('.mark-pad'))controlDialog.classList.add('observation-control-dialog');
 };
 let frames=observationFrames(task,r);
 let timer:ReturnType<typeof setTimeout>|undefined;
 demoButton=!board&&['microscope','sample','timeline','track'].includes(task.kind)?button('자동재생',()=>{if(demoStep>=0)stopDemo();else{frames=observationFrames(task,r);if(frames.length)playFrame(0);}},'observation-play secondary',true):undefined;
 function stopDemo(){
  if(demoStep<0)return;
  clearTimeout(timer);demoStep=-1;view?.setPlaybackRate(1);view?.endDemo();
  host.inert=false;tools.inert=!ready;next.disabled=!ready;
  status.classList.remove('demonstrating');demoButton!.textContent='자동재생';demoButton!.setAttribute('aria-pressed','false');
  updateStatus();feedback.textContent='';
 }
 function playFrame(index:number){
  if(disposed||!ready||!view||document.hidden||document.querySelector('dialog[open]')){stopDemo();return;}
  if(index>=frames.length){stopDemo();finishObservation(task,r);view.refresh();ctx.save();controls();return;}
  if(demoStep<0)view.setPlaybackRate(AUTO_RATE);
  demoStep=index;
  view.showFrame(frames[index]);host.inert=true;tools.inert=true;next.disabled=true;
  feedback.textContent='';status.classList.add('demonstrating');counter.textContent=`자동재생 · ${index+1} / ${frames.length}`;
  showMeter(index+1,frames.length);action.textContent=frames[index].caption;
  demoButton!.textContent='직접 해보기';demoButton!.setAttribute('aria-pressed','true');
  scheduleFrame();
 }
 function scheduleFrame(){clearTimeout(timer);timer=setTimeout(()=>playFrame(demoStep+1),2600/AUTO_RATE);}
 if(demoButton){
  demoButton.title='도구가 움직이는 모습을 보고 직접 이어서 탐구해요';
  demoButton.setAttribute('aria-pressed','false');
  updateStatus();
  const interrupt=()=>{if(document.hidden||document.querySelector('dialog[open]'))stopDemo();};
  document.addEventListener('visibilitychange',interrupt);document.addEventListener('focusin',interrupt);
  ctx.cleanup(()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',interrupt);document.removeEventListener('focusin',interrupt);demoButton.remove();});
 }
 const footer=el('div','expedition-footer');const left=el('div','expedition-secondary');
 // 2026-11-18: on the first discovery the top-left 「이전」 already goes to the map, so the footer keeps only 「이전 발견」.
 if(index>0)left.append(button('이전 발견',()=>{progress.current[stage]=index-1;ctx.save();ctx.go(index-1<2?stages.find(s=>s.id===stage)!.entry:stages.find(s=>s.id===stage)!.exit);}));
 const next=button(task.kind==='summary'?'정리 마치기':r.completedAt?'기록 확인하고 계속':'발견 기록하기',()=>{
  if(!ready||running)return info('이미지와 실행 결과를 확인한 뒤 기록해요.');
  if(document.querySelector('.discovery-dialog'))return;
  if(task.kind==='publish'&&!r.note.trim())r.note=introduction(task,r);
  r.tries++;const issues=taskIssues(task,r);r.submitted=true;if(issues.length){r.misses++;
   if(lookItem&&!r.completedAt&&r.assignments.claim&&r.assignments.evidence&&(r.assignments.claim!=='somehelp'||r.assignments.evidence!==lookItem.id)){answerLock.miss();editingClaim=false;controls();}info(answerLock.locked?(lookItem?`이 주장으로 ‘${lookItem.label}’ 자료도 설명할 수 있나요? 빛나는 ‘${lookItem.label} 다시 읽기’를 눌러요.`:`${LOOK_NOTE} 고른 사례의 근거를 다시 읽어요.`):task.kind==='review'?guidance(task,r).action:issues[0]);playEffect('retry');ctx.save();return;}
  r.clean=r.clean!==false&&r.misses===0;r.misses=0;r.completedAt=new Date().toISOString();if([2,4].includes(task.order)&&!progress.rewards.includes(task.id))progress.rewards.push(task.id);publishRecord(ctx.attempt,task,r);ctx.save();
  if(task.kind==='summary'){playEffect('success');ctx.complete(stage);return;}
  playEffect('success');
  const found=list.filter(t=>progress.records[t.id]?.completedAt).length;
  const pips=el('div','discovery-pips');pips.setAttribute('role','img');pips.setAttribute('aria-label',`발견 도장 4개 중 ${found}개`);
  for(const [i,t] of list.entries())pips.append(el('span',progress.records[t.id]?.completedAt?(i===index?'pip on fresh':'pip on'):'pip'));
  pips.append(el('span','pip-label',`발견 도장 ${found} / 4`));
  const card=el('div','discovery-card');card.append(activityIllustration(task,'discovery-stamp',r),emphasizeScience(heading(successFor(task,r))),...task.terms?.length?[termChips(task.terms)]:[]);const model=modelButton(task.id);if(model)card.append(model);
  const onward=paragraph('','discovery-next');
  if(index===3)onward.textContent='발견 네 개를 모두 모았어요. 연구소를 복구해요.';
  else onward.append(el('span','discovery-next-label','다음 발견'),list[index+1].title);
  const dialog=modal(index===3?'발견 기록을 모두 모았어요!':'새로운 발견을 기록했어요',[card,pips,onward,button(index===3?'연구소 복구하기':'다음 발견으로',()=>{dialog.close();
  if(index===3){ctx.complete(stage);
  return;}
  playEffect('page-turn');
  progress.current[stage]=index+1;
  ctx.save();
  ctx.go(index+1<2?stages.find(s=>s.id===stage)!.entry:stages.find(s=>s.id===stage)!.exit);},'primary')],{showClose:false});
  dialog.classList.add('discovery-dialog');
  voiceDialog(dialog,[successFor(task,r)]);
 },'primary',true);
 recordButton=next;
 if(demoButton)left.append(demoButton);
 footer.append(left,next);
 ctx.host.append(footer);
 const stepper=el('div','activity-stepper');
 stepper.setAttribute('aria-label','발견 기록 진행');
 for(const [i,t] of list.entries()){const done=!!progress.records[t.id]?.completedAt;
 const step=button(String(i+1),()=>{progress.current[stage]=i;
 ctx.save();
 ctx.go(i<2?stages.find(s=>s.id===stage)!.entry:stages.find(s=>s.id===stage)!.exit);},i===index?'current':done?'done':'',!done&&i!==index&&!ctx.state.settings.admin);
 step.setAttribute('aria-label',`${i+1}번째 발견: ${t.title}`);
 if(i===index)step.setAttribute('aria-current','step');
 stepper.append(step);}
 footer.insertBefore(stepper,next);

 if(linking&&!quiz)left.append(badge);
 if(task.hints)left.prepend(mountTotoHint(ctx.host,task,()=>task.kind==='track'&&!r.completedAt&&r.level<2&&validTrackPair(r)&&r.assignments.moved!=='yes'?TRACK_TAP_HINTS:undefined));
}

/** 새 낱말 chips: the concept words a discovery introduced. */
