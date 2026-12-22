import {narrationRecordings} from './narration-recordings';
/** Project BGM (main loop, ending loop) + locally hosted CC0 interaction sounds. Every bus meets in one limiter before the speakers. */
export type AudioSettings = {sound: boolean; voice?: boolean; bgm?: boolean; bgmVolume?: number; effectVolume?: number};
export type EffectName = 'click'|'success'|'retry'|'snap'|'capture'|'water'|'hint'|'run'|'page-turn'|'pipette-drop'|'core-wake'|'focus'|'sparkle'
  |'map-swing'|'map-hit-1'|'map-hit-2'|'map-finish'|'map-exit'|'map-hurt'|'map-appear'|'map-victory'
  |'card-whoosh'|'card-reveal'|'card-epic'|'card-slot'|'card-complete';
// 2026-11-17 map villain cues (CC0, see public/assets/audio/sources.json). Everything else is <name>.wav.
const effectNames: EffectName[] = ['click','success','retry','snap','capture','water','hint','run','page-turn','pipette-drop','core-wake','focus','sparkle','map-swing','map-hit-1','map-hit-2','map-finish','map-exit','map-hurt','map-appear','map-victory',
  // 2026-11-18 achievement card cues (CC0, sources.json cardEffects): fly in, reveal (the two rarest use the longer jingle), land in the slot, full set.
  'card-whoosh','card-reveal','card-epic','card-slot','card-complete'];
const effectFile = (name: EffectName) => /^(map|card)-/.test(name) ? `assets/audio/sfx/${name}.mp3` : `assets/audio/${name}.wav`;
// The impact lands while the swing is still ringing, so these do not cut the previous effect.
// A card flies in over the villain's exit and its chimes follow one another closely; the map finale jingle still cuts them.
const layered = new Set<EffectName>(['map-hit-1','map-hit-2','map-finish','map-exit','card-whoosh','card-reveal','card-epic','card-slot','card-complete']);
export type MusicTrack = 'main'|'ending';
const tracks: Record<MusicTrack, string> = {main: 'assets/audio/bgm-main-theme.m4a', ending: 'assets/audio/bgm-ending-theme.m4a'};
// 2026-12-05 mix standard (_shared/AUDIO-MIX-STANDARD-20261205.md, earshot levels in docs/reviews/AUDIO-20261205.md).
// Character lines play as plain <audio> at 1.0 (files -13.4 … -14.3 LUFS). Both music files are -16.0 LUFS, so the default 64% slider
// puts the map music at -19.9 (6.3 LU under a line), activity and reading screens ×.85 at -21.3 (7.7 LU), and any screen under a line
// ×.72 at -22.7 (9.1 LU). A story film with sound rests the music; every change glides over about 0.25 s (MUSIC_GLIDE).
const MUSIC_MAX_GAIN = 1;
const EFFECT_GAIN = .5;
const NARRATION_DUCK = .72;
const FOCUS_LEVEL = .85;
const MUSIC_GLIDE = .08;
const MUSIC_FADE_MS = 280;
// The map finale opens on the victory jingle, so its ending theme rises over this long instead of starting at full level.
const FINALE_RISE = 2.6;
// 2026-11-19 second pass: one limiter in front of the speakers. The music's peak (.26 at the default level) plus a loud cue (capture .9)
// could pass 1.0 for a moment. The threshold sits at the loudest single sound, so nothing below it changes; the node's built-in
// make-up gain (Web Audio: full-range gain to the power -0.6) is taken back out by LIMIT_TRIM so everyday levels stay where they were.
const LIMIT_DB = -1;
const LIMIT_RATIO = 20;
const LIMIT_TRIM = 10 ** (.6 * LIMIT_DB * (1 - 1 / LIMIT_RATIO) / 20);
// Map footsteps (CC0, sources.json stepEffects): the loudest 100 ms of both files lands near -30 dB, about 3 dB under the music's
// everyday level (-26.6 dB) and well under every other cue. A character line halves them.
const stepFiles = ['assets/audio/sfx/step-01.mp3', 'assets/audio/sfx/step-02.mp3'];
// 2026-12-05: both files measure the same K-weighted level (-16.8 LUFS over their loudest 100 ms), so both get the shared .18.
const STEP_LEVEL = [.18, .18];
const STEP_DUCK = .5;
const STEP_RATE_SPREAD = .06;
let settings: AudioSettings = {sound: false, bgm: false, bgmVolume: 64};
// 2026-11-20 effect volume slider (0-100, default 100): multiplies every effect bus and the footsteps, so 100 keeps the levels above unchanged.
function effectScale() {const v = settings.effectVolume;return Number.isFinite(v) ? Math.max(0, Math.min(100, v!)) / 100 : 1;}
const busTarget = new WeakMap<GainNode, number>();
/** The duck under a line glides like the music does while cues sound. `idle`: nothing is sounding, so the level is set outright —
 * Chrome does not run a glide on a bus with no input, and the first cue after a line would otherwise swell up from the ducked level. */
function effectBusLevels(idle = false) {
  const scale = EFFECT_GAIN * effectScale(), now = context?.currentTime ?? 0;
  for (const [bus, duck] of [[effectGain, .3], [combatGain, .8]] as const) if (bus) {
    const target = scale * (narration && !held ? duck : 1);
    if (!idle && busTarget.get(bus) === target) continue;
    busTarget.set(bus, target);bus.gain.cancelScheduledValues(now);
    if (idle) bus.gain.setValueAtTime(target, now);else bus.gain.setTargetAtTime(target, now, MUSIC_GLIDE);
  }
}
let context: AudioContext | undefined;
let musicGain: GainNode | undefined;
let effectGain: GainNode | undefined;
// Map fight cues (map-*) have their own bus: a character line lowers them to 80% at most, never mutes them (VILLAIN-VOICE-SFX-FIX-20261118).
let combatGain: GainNode | undefined;
let output: AudioNode | undefined;
// Footsteps keep one voice of their own: they never cut another cue and no other cue cuts them.
const stepSamples: AudioBuffer[] = [];
let stepVoice: {source: AudioBufferSourceNode; level: GainNode} | undefined;
let stepCount = 0;
let unlocked = false;
let explicitQuiet = false;
let installed = false;
let track: MusicTrack = 'main';
let focus = false;
let pauseTimer: ReturnType<typeof setTimeout> | undefined;
let film: {track:MusicTrack;playing:boolean;voiced:boolean} | undefined;
let music: HTMLAudioElement | undefined;
let musicTrack: MusicTrack | undefined;
let finaleSince: number | undefined;
const effectVoices = new Set<AudioScheduledSourceNode>();
// The last take of each cue: the same cue again restarts it instead of stacking on top (fast taps on a hit, a chime).
const lastTake = new Map<EffectName, AudioScheduledSourceNode>();
// 2026-12-05 (earshot, K-weighted loudest 100 ms × EFFECT_GAIN × this level): activity cues -15 … -17.8, map cues -14.5 … -17.6,
// card cues -14.5 … -17 LUFS, so each kind sits within ±2 LU of its middle and above the music's everyday level. Every sample peaks
// at -1.5 dBTP or lower; focus, page-turn, sparkle, hint, click and the heavy hit are held there by their peaks. The click is a 10 ms tick.
const effectLevel: Partial<Record<EffectName, number>> = {click:1.68,run:.32,success:.53,retry:1.48,hint:1.66,'core-wake':.88,water:1.67,'pipette-drop':1.89,capture:1.61,'page-turn':2.46,
  focus:2.55,sparkle:2.49,snap:1.39,
  'map-swing':.93,'map-hit-1':1.37,'map-hit-2':1.33,'map-finish':2.38,'map-exit':.86,'map-hurt':1.85,'map-appear':1.22,'map-victory':1.46,
  'card-whoosh':1.08,'card-reveal':1.38,'card-epic':.88,'card-slot':1.11,'card-complete':1.16};
const samples=new Map<EffectName,AudioBuffer>();
let samplesRequested=false;let lastEffect=0;
let observer: MutationObserver | undefined;
let narration:HTMLAudioElement|undefined;
export type NarrationState='loading'|'playing'|'waiting'|'ended'|'stopped'|'unavailable';
let narrationState:((state:NarrationState)=>void)|undefined;
/** Every playable ID is backed by a shipped, validated character recording. */
/** A line waiting for the current one to end (a discovery card after Toto's cheer); any new line drops it. */
let queued:(()=>void)|undefined;
/** 2026-12-22 (earshot): a line asked for while a long activity cue rings (the 0.54 s success chime, the capture cue) starts when the cue ends,
 * so the chime never covers its first word. `held`: the line is still waiting, and nothing is lowered for it yet. */
let cueUntil=0,held=false;
function clearNarration(){
 queued=undefined;held=false;
 const previous=narration,onState=narrationState;narration=undefined;narrationState=undefined;
 if(previous){previous.onended=previous.onerror=previous.onplaying=previous.onwaiting=previous.onpause=null;previous.pause();previous.removeAttribute('src');previous.load();onState?.('stopped');}
}
export function stopNarration(owner?:(state:NarrationState)=>void){if(owner&&narrationState!==owner)return;clearNarration();sync();}
export function narrationEnabled(){return settings.voice??settings.sound;}
/** A character line is loading or playing (a reward card waits for it). */
export function narrationPlaying(){return !!narration;}
export function playNarration(id:string,onState?:(state:NarrationState)=>void):boolean{
 if(!narrationEnabled()||document.hidden||explicitQuiet||filmOpen())return false;
 clearNarration();
 const key=/^M[1-5]$/.test(id)?id+'-welcome':id,recording=narrationRecordings[key];
 // Unknown IDs must not create broken requests or leave the previous line playing.
 if(!recording){sync();return false;}
 const audio=new Audio(recording.src);audio.preload='none';narration=audio;narrationState=onState;
 const finish=(state:NarrationState)=>{if(narration===audio){narration=undefined;narrationState=undefined;const next=queued;queued=undefined;sync();onState?.(state);if(state==='ended')next?.();}};
 audio.onended=()=>finish('ended');audio.onerror=()=>finish('unavailable');
 audio.onplaying=()=>{if(narration===audio)onState?.('playing');};
 audio.onwaiting=()=>{if(narration===audio)onState?.('waiting');};
 audio.onpause=()=>{if(!audio.ended)finish('stopped');};
 const wait=cueUntil-performance.now();held=wait>0;
 // 2026-11-18: BGM keeps running from the intro film on; sync() ducks it under the line.
 sync();
 onState?.('loading');
 const start=()=>{if(narration!==audio)return;if(held){held=false;sync();}void audio.play().catch(()=>finish('unavailable'));};
 if(held)setTimeout(start,wait);else start();
 return true;
}

/** Toto hints and villain lines carry no id: they play when their exact on-screen text has a recording. */
const lineIds=new Map(Object.entries(narrationRecordings).map(([id,r])=>[r.text,id]));
export function playVoiceLine(text:string,onState?:(state:NarrationState)=>void){const id=lineIds.get(text.trim());return id?playNarration(id,onState):false;}
export function queueVoiceLine(text:string,onState?:(state:NarrationState)=>void,still:()=>boolean=()=>true){if(!narration)return playVoiceLine(text,onState);if(!lineIds.has(text.trim()))return false;queued=()=>{if(still())playVoiceLine(text,onState);};return true;}
/** Plays voiced lines in order while a dialog is open and stops them when it closes; `now` interrupts a line already playing (a tap), otherwise it waits. */
export function voiceDialog(dialog:HTMLDialogElement,texts:string[],{now=false}={}){let open=true;
texts=[...texts];
const own=(state:NarrationState)=>{if(state==='ended'&&texts.length)voice();};
const voice=()=>{const t=texts.shift();
if(t&&now){now=false;
playVoiceLine(t,own);}else if(t)queueVoiceLine(t,own,()=>open);};
voice();
dialog.addEventListener('close',()=>{open=false;
texts.length=0;
stopNarration(own);},{once:true});}
export function voiceLineSeconds(text:string){const id=lineIds.get(text.trim());return id?narrationRecordings[id].duration:0;}

function engine() {
  if (!context) {
    const Audio = window.AudioContext;
    if (!Audio) return;
    try {
      context = new Audio();
      musicGain = context.createGain();
      effectGain = context.createGain();
      musicGain.gain.value = 0;
      effectGain.gain.value = EFFECT_GAIN * effectScale();
      combatGain = context.createGain();combatGain.gain.value = EFFECT_GAIN * effectScale();
      output = limiter(context);
      for (const bus of [musicGain, effectGain, combatGain]) bus.connect(output);
    } catch { context = undefined; }
  }
  return context;
}
function limiter(ctx: AudioContext): AudioNode {
  try {
    const node = ctx.createDynamicsCompressor();
    node.threshold.value = LIMIT_DB;node.knee.value = 0;node.ratio.value = LIMIT_RATIO;node.attack.value = .002;node.release.value = .12;
    const trim = ctx.createGain();trim.gain.value = LIMIT_TRIM;
    node.connect(trim).connect(ctx.destination);
    return node;
  } catch { return ctx.destination; }
}
function stopVoices(voices: Set<AudioScheduledSourceNode>) {
  for (const voice of voices) {try { voice.stop(); } catch { /* Already stopped. */ }}
  voices.clear();
}
// A concept video silences BGM; a story film with sound rests it too (scoreStoryFilm), and settings keep it so the slider can be heard.
// The map finale (muted film) plays the ending theme while it is open and hands back to the main theme when it closes.
function quiet() {return explicitQuiet || document.hidden || !!document.querySelector('dialog[open]:not(.map-finale-dialog) video:not(.film-video)');}
// No character line while a film or concept video with its own voice is open (the map finale film is muted).
function filmOpen() {return !!document.querySelector('dialog[open]:not(.map-finale-dialog) video');}
function mapFinale() {return !!document.querySelector('dialog.map-finale-dialog[open]');}
/** Fades the music out over about 0.25 s, then pauses it; `now` (tab hidden, teardown) pauses at once. */
function stopMusic(now = false) {
  const element = music, ctx = context, gain = musicGain;
  if (!element || element.paused) {if (pauseTimer && now) {clearTimeout(pauseTimer);pauseTimer = undefined;}return;}
  if (now || !ctx || !gain || ctx.state !== 'running') {clearTimeout(pauseTimer);pauseTimer = undefined;element.pause();return;}
  if (pauseTimer) return;
  gain.gain.cancelScheduledValues(ctx.currentTime);gain.gain.setTargetAtTime(0, ctx.currentTime, MUSIC_GLIDE);
  pauseTimer = setTimeout(() => {pauseTimer = undefined;if (music === element) {element.pause();sync();}}, MUSIC_FADE_MS);
}
function voice(frequency: number, duration: number, destination: GainNode, voices: Set<AudioScheduledSourceNode>, start: number, type: OscillatorType = 'sine') {
  const ctx = context;
  if (!ctx || !frequency) return;
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(.6, start + .025);
  envelope.gain.exponentialRampToValueAtTime(.001, start + duration);
  oscillator.connect(envelope).connect(destination);
  voices.add(oscillator);
  oscillator.onended = () => {voices.delete(oscillator);oscillator.disconnect();envelope.disconnect();};
  oscillator.start(start);oscillator.stop(start + duration + .02);
}
// Routed through musicGain because iPad Safari ignores HTMLMediaElement.volume.
function musicElement(ctx: AudioContext) {
  if (!music && musicGain) {
    try {
      const element = new Audio();
      element.loop = true;element.preload = 'none';
      ctx.createMediaElementSource(element).connect(musicGain);
      music = element;
    } catch { /* No BGM; effects still work. */ }
  }
  return music;
}
function sync() {
  if (!settings.sound || document.hidden || explicitQuiet) {stopVoices(effectVoices);stopStep();}
  if (!narrationEnabled() || document.hidden || explicitQuiet || filmOpen()) clearNarration();
  effectBusLevels();
  const finale = mapFinale();
  if (!finale) finaleSince = undefined;
  // A muted story film (character voice off) keeps the music at its usual level: there is nothing to talk over.
  if (!settings.bgm || !unlocked || quiet() || (film && (!film.playing || film.voiced))) {stopMusic(document.hidden || explicitQuiet);return;}
  const ctx = engine();
  if (!ctx || !musicGain) return;
  const element = musicElement(ctx);
  const desiredTrack = finale ? 'ending' : film?.track ?? track;
  // Switching between the main and ending themes fades the old one out first; the pause hands back to sync().
  if (element && musicTrack !== undefined && musicTrack !== desiredTrack && !element.paused) {stopMusic();return;}
  clearTimeout(pauseTimer);pauseTimer = undefined;
  const volume = Number.isFinite(settings.bgmVolume) ? Math.max(0, Math.min(100, settings.bgmVolume!)) / 100 : .64;
  if (finale && finaleSince === undefined) {finaleSince = ctx.currentTime;musicGain.gain.cancelScheduledValues(ctx.currentTime);musicGain.gain.setValueAtTime(0, ctx.currentTime);}
  // Music that is not playing yet starts from silence and rises like every other change.
  if (element?.paused && finaleSince === undefined) {musicGain.gain.cancelScheduledValues(ctx.currentTime);musicGain.gain.setValueAtTime(0, ctx.currentTime);}
  const rising = finaleSince !== undefined && ctx.currentTime - finaleSince < FINALE_RISE;
  musicGain.gain.setTargetAtTime(volume * MUSIC_MAX_GAIN * (narration && !held ? NARRATION_DUCK : focus ? FOCUS_LEVEL : 1), ctx.currentTime, rising ? .8 : MUSIC_GLIDE);
  if (!element) return;
  if (musicTrack !== desiredTrack) {element.src = tracks[desiredTrack];musicTrack = desiredTrack;}
  const start = () => {if (context === ctx && unlocked && element.paused && settings.bgm && !quiet() && (!film || film.playing)) void element.play().catch(() => {});};
  if (ctx.state === 'suspended') void ctx.resume().then(start).catch(() => {});else start();
}
function preloadEffects(){
 if(samplesRequested)return;const ctx=engine();if(!ctx)return;samplesRequested=true;
 for(const name of effectNames)void fetch(effectFile(name)).then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer();}).then(data=>ctx.decodeAudioData(data)).then(buffer=>{if(context===ctx)samples.set(name,buffer);}).catch(()=>{});
 stepFiles.forEach((file,i)=>void fetch(file).then(r=>{if(!r.ok)throw Error('audio');return r.arrayBuffer();}).then(data=>ctx.decodeAudioData(data)).then(buffer=>{if(context===ctx)stepSamples[i]=buffer;}).catch(()=>{}));
}
function firstGesture() {unlocked = true;if(settings.sound)preloadEffects();sync();}
function visibility() {if (document.hidden) {stopMusic(true);stopVoices(effectVoices);stopStep();stopNarration();}else sync();}
function install() {
  if (installed) return;
  installed = true;
  document.addEventListener('pointerdown', firstGesture, {once: true});
  document.addEventListener('keydown', firstGesture, {once: true});
  document.addEventListener('visibilitychange', visibility);
  observer = new MutationObserver(sync);
  observer.observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ['open']});
}
export function syncAudio(value: AudioSettings) {settings = value;install();if(unlocked&&settings.sound)preloadEffects();effectBusLevels();sync();}
export function setAudioQuiet(value: boolean) {explicitQuiet = value;sync();}
export function setMusicTrack(value: MusicTrack) {if (track === value) return;track = value;sync();}
/** Activity, report and reading screens: the music sits a little lower than on the title and the map. */
export function setMusicFocus(value: boolean) {if (focus === value) return;focus = value;sync();}
// A film with sound rests the music while it plays (2026-12-05 mix standard); a film muted because the character voice is off keeps it.
export function scoreStoryFilm(video: HTMLVideoElement, theme: MusicTrack, voiced = true) {
  const session = {track: theme, playing: false, voiced};
  film = session;
  stopNarration();
  const events = new AbortController();
  const update = (playing: boolean) => {session.playing = playing; if (film === session) sync();};
  for (const event of ['pause', 'waiting', 'seeking', 'ended']) video.addEventListener(event, () => update(false), {signal: events.signal});
  video.addEventListener('playing', () => update(true), {signal: events.signal});
  return () => {
    events.abort();
    if (film === session) {film = undefined; sync();}
  };
}
export function anySound(value: AudioSettings) {return !!(value.sound || value.voice || value.bgm);}
export function toggleMasterSound(value: AudioSettings) {const enabled = !anySound(value);value.sound = value.voice = value.bgm = enabled;syncAudio(value);}
export function playEffect(name: EffectName = 'click') {
  if (!settings.sound || document.hidden || explicitQuiet) return;
  const now=performance.now();if(now-lastEffect<65&&name==='click')return;lastEffect=now;
  unlocked = true;
  const ctx = engine();
  if (!ctx || !effectGain) return;
  preloadEffects();
  if(!layered.has(name))stopVoices(effectVoices);
  // Original short motifs: lab droplets, specimen capture and the waking life core.
  const motifs: Record<EffectName, number[]> = {click:[523],success:[523,659,784],retry:[392,330],snap:[880,440],capture:[659,988],water:[784,523,392],hint:[659,784],run:[196],
    'page-turn':[330,220],'pipette-drop':[988,659],'core-wake':[262,392,523,784],focus:[784,1175],sparkle:[784,1047,1319],
    'map-swing':[392,587],'map-hit-1':[330],'map-hit-2':[294],'map-finish':[220,165],'map-exit':[523,392,262],'map-hurt':[247],'map-appear':[311,415],'map-victory':[523,659,784,1047],
    'card-whoosh':[392,587],'card-reveal':[659,988],'card-epic':[523,784,1047],'card-slot':[880],'card-complete':[523,659,784,1047]};
  const frequencies = motifs[name];
  const play = () => {
    if (context !== ctx || !effectGain || !settings.sound || document.hidden || explicitQuiet) return;
    effectBusLevels(effectVoices.size === 0);
    const combat = name.startsWith('map-') && combatGain, bus = combat || effectGain;
    const buffer=samples.get(name);
    if(buffer){const source=ctx.createBufferSource();
    source.buffer=buffer;
    const level=ctx.createGain();
    level.gain.value=effectLevel[name]??1;
    source.connect(level).connect(bus);
    const previous=lastTake.get(name);if(previous){try{previous.stop();}catch{/* Already stopped. */}}
    lastTake.set(name,source);
    // Map fight and card sounds have their own order with the lines; short ticks end before a first syllable.
    if(bus===effectGain&&!layered.has(name)&&buffer.duration>=.3)cueUntil=performance.now()+Math.min(600,buffer.duration*1000);
    effectVoices.add(source);
    source.onended=()=>{effectVoices.delete(source);if(lastTake.get(name)===source)lastTake.delete(name);
    source.disconnect();
    level.disconnect();};
    source.start();
    return;}
    frequencies.forEach((frequency,i) => voice(frequency, .16, bus, effectVoices, ctx.currentTime + i * .09));
  };
  if (ctx.state === 'suspended') void ctx.resume().then(play).catch(() => {});else play();
}
/** The hero stopped (or the map is held): the footstep still ringing fades out in a few hundredths of a second. */
export function stopStep() {
  const voice = stepVoice, ctx = context;
  if (!voice) return;
  stepVoice = undefined;
  try {
    if (ctx) {voice.level.gain.setTargetAtTime(0, ctx.currentTime, .012);voice.source.stop(ctx.currentTime + .06);}
    else voice.source.stop();
  } catch { /* Already stopped. */ }
}
/** One footfall on the map. The two samples alternate and the speed drifts a little so the walk does not sound mechanical. */
export function playStep() {
  if (!settings.sound || !unlocked || document.hidden || explicitQuiet) return;
  const ctx = engine();
  if (!ctx || !output) return;
  preloadEffects();
  if (ctx.state !== 'running') {void ctx.resume().catch(() => {});return;}
  const index = stepCount % stepFiles.length, buffer = stepSamples[index];
  if (!buffer) return;
  stopStep();
  stepCount++;
  const source = ctx.createBufferSource(), level = ctx.createGain(), voice = {source, level};
  source.buffer = buffer;
  source.playbackRate.value = 1 + (Math.random() * 2 - 1) * STEP_RATE_SPREAD;
  level.gain.value = STEP_LEVEL[index] * effectScale() * (narration ? STEP_DUCK : 1);
  source.connect(level).connect(output);
  source.onended = () => {if (stepVoice === voice) stepVoice = undefined;source.disconnect();level.disconnect();};
  stepVoice = voice;
  source.start();
}
export function disposeAudio() {
  stopNarration();stopMusic(true);stopVoices(effectVoices);lastTake.clear();stopStep();stepSamples.length = 0;stepCount = 0;
  observer?.disconnect();observer = undefined;film = undefined;finaleSince = undefined;focus = false;
  document.removeEventListener('pointerdown', firstGesture);
  document.removeEventListener('keydown', firstGesture);
  document.removeEventListener('visibilitychange', visibility);
  installed = false;unlocked = false;samplesRequested=false;samples.clear();
  if (context) void context.close().catch(() => {});
  context = undefined;musicGain = undefined;effectGain = undefined;combatGain = undefined;output = undefined;music = undefined;musicTrack = undefined;
}
