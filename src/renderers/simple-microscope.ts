import type {InquiryHooks,InquiryView} from './inquiry2d';
import type {InquiryTask,InquiryRecord} from '../inquiry-model';
import {artFor,magnifyFor} from '../artAssets';
import {observedKind} from '../observation';
import {el,paragraph,button} from '../ui';
import {mountScopeDecor} from './scope-view';

/** Microscope steps that play a looping AI-made observation clip instead of a still (2026-11-17). */
const liveClips:Record<string,string>={spirogyra:'assets/study/live/spirogyra-live.mp4'};

/** Direct observation, without hidden targets, aiming or annotation gates. */
export function mountMicroscope(host:HTMLElement,task:InquiryTask,learner:InquiryRecord,hooks:InquiryHooks):InquiryView{
 let record=learner,disposed=false;
 const root=el('div','simple-observation'),viewport=el('div','observation-photo'),field=el('div','scope-field'),img=el('img'),loupe=el('div','observation-loupe'),caption=paragraph('','observation-caption'),lock=el('span','focus-lock','초점이 맞았어요!');lock.setAttribute('aria-hidden','true');
 img.draggable=false;loupe.setAttribute('aria-hidden','true');field.append(img);viewport.append(field,loupe,lock);const disclosure=paragraph('AI 생성 관찰 모형 · 실제 현미경 사진이 아니에요.','observation-disclosure');root.append(viewport,caption,disclosure);host.append(root);
 const clip=liveClips[task.organism||''];let video:HTMLVideoElement|undefined;
 if(clip){video=el('video') as HTMLVideoElement;video.muted=true;video.loop=true;video.playsInline=true;video.preload='auto';video.src=clip;video.setAttribute('aria-hidden','true');video.hidden=true;field.append(video);}
 const decor=mountScopeDecor(viewport,task.stage==='M2'?'water':'forest');
 let active=false;
 const unit=(v:number)=>Math.max(0,Math.min(1,v));
 /** Hand lens at a point of the picture (0–1 of the view). */
 const placeLoupe=(fx:number,fy:number)=>{const b=viewport.getBoundingClientRect(),x=fx*b.width,y=fy*b.height;
 loupe.style.left=x+'px';
 loupe.style.top=y+'px';
 loupe.style.backgroundSize=b.width*2+'px '+b.height*2+'px';
 loupe.style.backgroundPosition=(-x*2+75)+'px '+(-y*2+75)+'px';};
 const move=(e:PointerEvent)=>{if(!active||record.level!==1)return;const b=viewport.getBoundingClientRect();press('');placeLoupe(unit((e.clientX-b.left)/b.width),unit((e.clientY-b.top)/b.height));};
 // 2026-12-22: the magnified place also changes with one tap (on the picture or on a button), not only by dragging.
 // The microscope view zooms in around the chosen place; this is a way of looking and is not saved in the record.
 let aim:{x:number;y:number}|undefined;
 const zoomTo=(x:number,y:number)=>{aim={x,y};refresh();};
 const spots=el('div','observation-spots');spots.setAttribute('role','group');spots.setAttribute('aria-label','확대할 곳 고르기');spots.onpointerdown=e=>e.stopPropagation();
 const press=(id:string)=>spots.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.spot===id)));
 for(const [label,x] of [['왼쪽',.2],['가운데',.5],['오른쪽',.8]] as const){const b=button(label,()=>{if(disposed||record!==learner||record.capture)return;if(record.level===1)placeLoupe(x,.45);else if(record.level>=2)zoomTo(x,.5);press(label);});b.dataset.spot=label;b.setAttribute('aria-pressed','false');spots.append(b);}
 viewport.append(spots);
 viewport.onpointerdown=e=>{if(document.querySelector('dialog[open]'))return;
  if(record.level>=2&&record===learner&&!record.capture){const f=field.getBoundingClientRect(),x=(e.clientX-f.left)/f.width,y=(e.clientY-f.top)/f.height;if(x>=0&&x<=1&&y>=0&&y<=1){press('');zoomTo(x,y);}return;}
  if(record.level!==1)return;active=true;viewport.setPointerCapture(e.pointerId);move(e);};viewport.onpointermove=move;viewport.onpointerup=()=>{active=false;};viewport.onpointercancel=()=>{active=false;};
 function refresh(){
  if(disposed)return;const context=magnifyFor(task.organism,true);
  const kind=record.level<2?(record.level===0?context?.context:context?.lens)||task.organism:observedKind(task,record);
  const art=artFor(kind,record.level===0?context?.time:0);if(!art)return;
  img.alt=art.label;img.src=art.src;loupe.style.backgroundImage='url("'+art.src+'")';loupe.hidden=record.level!==1;
  img.style.filter=record.level>=2?'blur('+Math.abs(record.focus-65)/9+'px)':'none';
  // The clip plays through the eyepiece; the eye and hand-lens steps keep their stills.
  const live=!!video&&record.level>=2;img.hidden=live;disclosure.textContent=live?'AI 생성 관찰 영상 · 실제 현미경 영상이 아니에요.':'AI 생성 관찰 모형 · 실제 현미경 사진이 아니에요.';
  spots.hidden=record.level===0||record.capture||record!==learner;if(record.level<2||spots.hidden)aim=undefined;
  for(const node of [img,video])if(node){node.style.transformOrigin=aim?`${aim.x*100}% ${aim.y*100}%`:'';node.style.transform=aim?'scale(1.6)':'';}
  if(video){video.hidden=!live;video.style.filter=img.style.filter;if(live&&video.paused)void video.play().catch(()=>{});else if(!live&&!video.paused)video.pause();}
  const mode=record.level===0?'eye':record.level===1?'lens':'microscope';if(viewport.dataset.mode!==mode)press('');viewport.dataset.mode=mode;viewport.dataset.sharp=String(record.level>=2&&!record.capture&&Math.abs(record.focus-65)<=12);root.dataset.captured=String(record.capture);
  decor.show(record.level===0?'eye':record.level>=2?'scope':null,record.capture);
  caption.textContent=record.level<2?(context?.captions[record.level]||'돋보기를 움직여 생김새를 살펴봐요.'):task.organism==='mushroom'?'현미경으로 본 주름이에요. 주름에 붙은 작은 알갱이가 포자예요.':task.organism==='mold'?'가는 실이 균사예요. 실 끝 동그란 주머니 안에 포자가 들어 있어요.':task.features&&!record.assignments.feature&&!record.completedAt?'색과 모양, 마디를 살펴봐요.':'초록색 해캄은 여러 마디가 실처럼 이어져 있어요.';
 }
 img.onload=()=>{if(!disposed)hooks.ready(true);};img.onerror=()=>{if(!disposed)hooks.ready(false);};refresh();
 const idle=()=>{};const assign=()=>false;
 return {refresh,showFrame:frame=>{record={...learner,...frame.patch};
 refresh();},endDemo:()=>{record=learner;
 refresh();},setPlaybackRate:idle,setPreview:idle,setReveal:idle,setPlaying:idle,arm:idle,assignCard:assign,assign,place:assign,animateRun:(_ok,finish)=>finish(),dispose:()=>{disposed=true;
 video?.pause();
 video?.removeAttribute('src');
 root.remove();}};
}
