import {el,button,modal,reducedMotion} from './ui';
import {scoreStoryFilm} from './audio';

export type Film='intro'|'final';
const titles:Record<Film,string>={intro:'연구소의 의뢰 영상',final:'연구소 복구 영상'};

// 2026-12-05: the -20261205 copies carry the same picture with the sound raised to -14.5 LUFS (was -17.7), near the character lines.
/** Full-screen story film. Both films carry 모아's voice mixed into their own sound, so they play muted while the character voice is off (2026-11-20). Captions are burned in; the VTT track repeats them for assistive tech. A missing film (offline) just continues. */
export function showFilm(name:Film,settings:{sound:boolean;voice?:boolean;reduced:boolean},onDone?:()=>void){
 const reduced=reducedMotion(settings.reduced);
 const video=el('video','film-video');video.src=`assets/film/${name}-20261205.mp4`;video.poster=`assets/film/${name}.webp`;video.playsInline=true;video.preload='auto';const voiced=settings.voice??settings.sound;video.muted=!voiced;video.controls=reduced;video.setAttribute('aria-label',titles[name]);
 // Captions are burned into the bottom of the picture, so native controls appear only while the film is paused; a tap pauses it.
 video.addEventListener('playing',()=>{video.controls=false;});video.addEventListener('pause',()=>{video.controls=true;});video.addEventListener('click',()=>{if(!video.paused)video.pause();});
 const track=el('track');track.kind='captions';track.srclang='ko';track.label='한국어';track.src=`assets/film/${name}.vtt`;video.append(track);
 // Tablets may refuse sound without a fresh tap; the picture and captions still carry the film.
 const play=()=>{void video.play().catch(()=>{video.muted=true;void video.play().catch(()=>{video.controls=true;});});};
 const dialog=modal(titles[name],[video,button('건너뛰기',()=>dialog.close(),'secondary film-skip')],{showClose:false});dialog.classList.add('film-dialog');
 const releaseScore=scoreStoryFilm(video,name==='intro'?'main':'ending',voiced);
 let wasPlaying=false;
 const visibility=()=>{if(document.hidden){wasPlaying=!video.paused;video.pause();}else if(wasPlaying){wasPlaying=false;play();}};document.addEventListener('visibilitychange',visibility);
 video.onended=()=>dialog.close();video.onerror=()=>dialog.close();
 dialog.addEventListener('close',()=>{video.onerror=null;video.pause();video.removeAttribute('src');video.load();releaseScore();document.removeEventListener('visibilitychange',visibility);onDone?.();},{once:true});
 if(!reduced)play();
 return dialog;
}
