import {recoverInquiry} from './inquiry-model';
import {normalizeMapHits} from './map-encounters.js';
import {tasksFor} from './curriculum';
import {makeState,makeAttempt,type State,type Attempt,stageIds,captureValid} from './model';
import {routes,activityRoutes,stages} from './content';
import {validDraft,recoverDraft} from './validate';
import {missing} from './evaluate';
import {isGermTask} from './germ-lab';
const blobs=new Map<string,Blob>();
let db:IDBDatabase|undefined;
export let restoredFromPreview=false;
export let storageMessage='기기에 저장 중';
let queue=Promise.resolve();
let protectedOriginal=false;
let observedState:string|undefined;
let clearCapturesPending=false;
function request<T>(req:IDBRequest<T>):Promise<T>{return new Promise((resolve,reject)=>{req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});}
export function restoreAttempt(raw:unknown):Attempt{
 const base=makeAttempt();
 if(!raw||typeof raw!=='object')return base;
 const v=raw as Attempt;
 if(typeof v.id!=='string'||!v.draft||!['m1','m2','m3','m4','m5'].every(k=>k in v.draft))return base;
 // Invalid records never become completed missions. Keep only records from this attempt.
 const a={...base,...v,draft:recoverDraft(v.draft),inquiry:recoverInquiry(v.inquiry)};
 // 2026-11-17: M3 became new hands-on games. Working records from the old card activities start over;
 // finished evidence snapshots below are kept, so unlocked stages and rewards stay.
 for(const t of tasksFor('M3'))if(isGermTask(t)&&a.inquiry.records[t.id]&&a.inquiry.records[t.id].assignments.germ!=='1')delete a.inquiry.records[t.id];
 a.route=routes.includes(v.route)?v.route:'nature-map';
 // Historical accepted snapshots keep their original validation policy. A stricter
 // image mask must never erase an older student's completed lab or rewards.
 a.evidence=Object.fromEntries(Object.entries(v.evidence||{}).filter(([key,e])=>stageIds.includes(key as typeof stageIds[number])&&e?.stage===key&&e.attemptId===a.id&&
   ['learner','demo'].includes(e.origin)&&(e.inquiry?tasksFor(e.stage).every(t=>!!recoverInquiry(e.inquiry).records[t.id]?.completedAt):validDraft(e.draft)&&
   missing(e.stage,e.draft).length===0)).map(([key,e])=>[key,{...e,...(e.inquiry?{inquiry:recoverInquiry(e.inquiry)}:{})}]));
 // Recover the last unfinished research area from older saves made on the home screen.
 if('resumeRoute' in v)a.resumeRoute=typeof v.resumeRoute==='string'&&activityRoutes.includes(v.resumeRoute)?v.resumeRoute:null;
 else if(activityRoutes.includes(a.route))a.resumeRoute=a.route;
 else {
  const stage=stages.findLast(s=>!a.evidence[s.id]&&tasksFor(s.id).some(t=>a.inquiry.records[t.id]));
  if(stage)a.resumeRoute=(a.inquiry.current[stage.id]??0)>=2?stage.exit:stage.entry;
 }
 if('mapHits' in v)a.mapHits=normalizeMapHits(v.mapHits,stageIds.filter(id=>a.evidence[id]));
 a.report=[...new Set((Array.isArray(v.report)?v.report:[]).filter(s=>stageIds.includes(s)&&a.evidence[s]))];
 a.ports=[...new Set((Array.isArray(v.ports)?v.ports:[]).filter(s=>stageIds.includes(s)&&a.evidence[s]))];
 a.activated=v.activated===true&&a.report.length===5&&a.ports.length===5;
 a.cardTitle=typeof v.cardTitle==='string'?v.cardTitle.slice(0,36):base.cardTitle;
 a.cardNote=typeof v.cardNote==='string'?v.cardNote.slice(0,100):'';
 // Only touch these when the saved attempt has them, so restoring never rewrites an untouched original.
 if('canDo' in v)a.canDo=Array.isArray(v.canDo)?[...new Set(v.canDo.filter(s=>stageIds.includes(s)))]:[];
 if('canDoNote' in v)a.canDoNote=typeof v.canDoNote==='string'?v.canDoNote.slice(0,40):'';
 if(v.presentation&&typeof v.presentation==='object')a.presentation={observation:typeof v.presentation.observation==='string'?v.presentation.observation.slice(0,140):'',
   evidence:typeof v.presentation.evidence==='string'?v.presentation.evidence.slice(0,140):'',life:typeof v.presentation.life==='string'?v.presentation.life.slice(0,140):''};
 if(!v.mapPosition||!Number.isFinite(v.mapPosition.x)||!Number.isFinite(v.mapPosition.y)||v.mapPosition.x<0||v.mapPosition.x>1280||v.mapPosition.y<0||v.mapPosition.y>720)a.mapPosition=base.mapPosition;
 if(!Array.isArray(a.draft.m1.captures)||!Array.isArray(a.draft.m5.runs))return base;
 return a;
}
/** Saved switches. The teacher preview flag is never restored. */
export function restoreSettings(raw:unknown):State['settings']{
 const base=makeState().settings,v=(raw&&typeof raw==='object'?raw:{}) as Partial<Record<keyof State['settings'],unknown>>;
 const s={...base};
 for(const k of ['large','reduced','flat'] as const)s[k]=v[k]===true;
 s.villains=v.villains!==false;
 s.bgmVolume=typeof v.bgmVolume==='number'&&Number.isFinite(v.bgmVolume)?Math.max(0,Math.min(100,v.bgmVolume)):base.bgmVolume;
 // 2026-11-20: saves from before the effect volume slider play effects at the level they always had (100%).
 s.effectVolume=typeof v.effectVolume==='number'&&Number.isFinite(v.effectVolume)?Math.max(0,Math.min(100,v.effectVolume)):base.effectVolume;
 // 2026-11-19: sound used to start off. A save from that time (no audioDefaults mark) is switched on once, and because the music
 // scale became louder with the same change its old slider value never starts above the new default. After that the learner's own switches are kept.
 // 2026-12-06: the music slider started at 30 until 12-05. A save still at exactly 30 was never moved, so it takes the new default once;
 // the mark becomes 3 with the next save, and a 30 chosen after that is kept.
 if(v.audioDefaults!==3&&v.bgmVolume===30)s.bgmVolume=base.bgmVolume;
 if(v.audioDefaults!==2&&v.audioDefaults!==3){s.bgmVolume=Math.min(s.bgmVolume,base.bgmVolume);return s;}
 s.sound=v.sound===true;s.bgm=v.bgm===true;
 s.voice=typeof v.voice==='boolean'?v.voice:s.sound;
 return s;
}
export async function load():Promise<State>{
 const fallback=makeState();
 protectedOriginal=false;
 restoredFromPreview=false;
 observedState=undefined;
 try{
  db=await new Promise<IDBDatabase>((resolve,reject)=>{const r=indexedDB.open('life-code-lab',1);
  r.onupgradeneeded=()=>{r.result.createObjectStore('state');
  r.result.createObjectStore('captures');};
  r.onsuccess=()=>resolve(r.result);
  r.onerror=()=>reject(r.error);
  r.onblocked=()=>reject(new Error('blocked'));});
  const raw=await request(db.transaction('state').objectStore('state').get('current'));
  observedState=raw===undefined?undefined:JSON.stringify(raw);
  if(raw===undefined){storageMessage='기기에 저장';return fallback;}
  if(!raw||raw.version!==1||typeof raw.learner?.id!=='string'||!raw.learner.draft||!['m1','m2','m3','m4','m5'].every(k=>raw.learner.draft[k]&&typeof raw.learner.draft[k]==='object')){
   protectedOriginal=true;storageMessage='저장 원본을 보호하고 있어요. 기존 기록을 자동으로 덮어쓰지 않아요.';return fallback;
  }
  const s:State={...fallback,learner:restoreAttempt(raw.learner),preview:restoreAttempt(raw.preview),settings:restoreSettings(raw.settings)};
  // Classroom previews are temporary. Reload always returns to the student's own attempt.
  restoredFromPreview=raw.settings?.admin===true;
  s.settings.admin=false;
  s.preview=makeAttempt();
  for(const a of [s.learner,s.preview]){
   for(const c of a.draft.m1.captures){const blob=await request(db.transaction('captures').objectStore('captures').get(c.id));if(blob instanceof Blob)blobs.set(c.id,blob);}
   if(a.draft.m1.captures.some(c=>captureValid(c)&&!blobs.has(c.id))){a.evidence={};a.report=[];a.ports=[];a.activated=false;a.route='fungi-microscope';storageMessage='사진이 빠져 있어요. 다시 촬영해 주세요.';}
  }
  if(!storageMessage.startsWith('사진'))storageMessage='기기에 저장';return s;
 }catch{db=undefined;storageMessage='임시 저장 · 창을 닫으면 사라질 수 있어요';return fallback;}
}
export function rememberBlob(id:string,blob:Blob){blobs.set(id,blob);}
export function getBlob(id:string){return blobs.get(id);}
export function save(s:State):Promise<void>{
 if(protectedOriginal){storageMessage='저장 원본을 보호하고 있어요. 기존 기록을 자동으로 덮어쓰지 않아요.';return Promise.resolve();}
 const snapshot=structuredClone(s);const pending=[...blobs.entries()];const clearCaptures=clearCapturesPending;
 queue=queue.then(async()=>{
  if(protectedOriginal)return;
  if(!db){storageMessage='임시 저장 · 창을 닫으면 사라질 수 있어요';return;}
  try{await new Promise<void>((resolve,reject)=>{
   const tx=db!.transaction(['state','captures'],'readwrite');const current=tx.objectStore('state').get('current');
   current.onsuccess=()=>{
    const actual=current.result===undefined?undefined:JSON.stringify(current.result);
    if(actual!==observedState){protectedOriginal=true;storageMessage='다른 창에서 기록이 바뀌었어요. 새로고침해 최신 기록을 열어 주세요.';tx.abort();return;}
    tx.objectStore('state').put(snapshot,'current');
    if(clearCaptures)tx.objectStore('captures').clear();
    for(const [id,blob] of pending)tx.objectStore('captures').put(blob,id);
   };
   tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);
  });observedState=JSON.stringify(snapshot);if(clearCaptures)clearCapturesPending=false;storageMessage='기기에 저장됨';}
  catch{if(!protectedOriginal)storageMessage='저장 실패 · 현재 작업은 이 창에 남아 있어요';}
 });return queue;
}

export async function clearResearchCaptures(){if(protectedOriginal)return;blobs.clear();clearCapturesPending=true;}
