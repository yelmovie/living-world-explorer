import {createChoiceLock} from './choice-lock.js';
import {el,modal,paragraph} from './ui';

/** 2026-12-26: after a wrong answer the choices lock until the learner looks at the evidence again.
 * No timer opens it, nothing is saved and nothing is counted; a learner who answers right never sees it. */
export const LOOK_NOTE='먼저 빛나는 곳을 다시 봐요.';
// Held beside the record object (not in the save), so leaving and reopening an activity keeps it locked.
// shortcut: a page reload forgets it, as nothing new is saved; keep it in the save only if reloads become a way through.
const held=new WeakMap<object,Map<string,unknown>>();
export function missLock(looks:string[]=['look'],record?:object,key=''){
 const kit=createChoiceLock({pick:['pick'],look:looks,all:looks.length>1?looks:null});
 const slot=record?held.get(record)??held.set(record,new Map()).get(record)!:undefined;
 if(slot?.has(key))kit.press('pick',{missed:true});
 return {
  get locked(){return kit.locked;},
  /** What the wrong move left behind (the card or creature to look at again), kept across reopening. */
  get held(){return slot?.get(key);},
  miss(what:unknown=true){kit.press('pick',{missed:true});slot?.set(key,what);},
  /** true when this look opened the lock. */
  look(look=looks[0]){const opened=kit.locked&&kit.press(look)==='open';if(opened)slot?.delete(key);return opened;},
  todo:()=>kit.todo(),
 };
}
/** Locked choices stay focusable but read as disabled; of the places that can glow, the lit ones glow while locked. */
export function paintLock(locked:boolean,picks:Iterable<HTMLElement>,looks:Iterable<HTMLElement>,lit?:Iterable<HTMLElement>){
 const on=new Set(lit??looks);
 for(const b of picks){b.classList.toggle('choice-dim',locked);if(locked){b.setAttribute('aria-disabled','true');b.dataset.lockDim='1';}else if(b.dataset.lockDim){delete b.dataset.lockDim;b.removeAttribute('aria-disabled');}}
 for(const n of looks)n.classList.toggle('look-here',locked&&on.has(n));
}
/** Shows a picture large with its text: the "look again" for a photo card. */
export function lookCloser(title:string,src:string,text:string){
 const pic=el('img','look-closer');pic.src=src;pic.alt=title;pic.draggable=false;
 return modal(title,[...src?[pic]:[],paragraph(text)]);
}
/** A shuffled copy so a fixed answer slot cannot pass; with differ it is never the given order. */
export function mixed<T>(list:readonly T[],differ=false):T[]{
 let out:T[];do out=list.map(v=>[Math.random(),v] as const).sort((a,b)=>a[0]-b[0]).map(p=>p[1]);while(differ&&list.length>1&&out.every((v,i)=>v===list[i]));
 return out;
}
