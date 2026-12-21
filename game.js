'use strict';
const art={
 map:'<g transform="rotate(-8 50 50)"><path fill="#fff3bd" d="m9 26 25-10 30 10 28-10-3 57-26 11-30-10-24 10z"/><path fill="#efd694" d="m34 16 30 10-1 58-30-10z"/><path d="M17 65q21-23 36-18t27-14" fill="none" stroke="#598fa4" stroke-width="5" stroke-linecap="round"/><path d="m69 59 12 12m0-12L69 71" stroke="#bc4c56" stroke-width="5"/></g>',
 lamp:'<path d="M50 2v31" stroke="#b6c6c9" stroke-width="3.5" stroke-linecap="round"/><rect x="42" y="27" width="16" height="12" rx="3" fill="#38454f" stroke="#87999f" stroke-width="2"/><path d="M13 65Q18 40 42 36h16q24 4 29 29Z" fill="#303840" stroke="#a4b3b9" stroke-width="2.5"/><path d="M27 57q5-10 17-13" fill="none" stroke="#738792" stroke-width="3" stroke-linecap="round"/><ellipse cx="50" cy="65" rx="38" ry="7" fill="#684a32" stroke="#a4b3b9" stroke-width="2.5"/><ellipse cx="50" cy="74" rx="10" ry="12" fill="#ffcb72"/><ellipse cx="50" cy="74" rx="5" ry="8" fill="#fff2c4"/><path d="M34 68q0 25 16 27 16-2 16-27M43 69q0 25 7 26 7-1 7-26M36 85q14 5 28 0" fill="none" stroke="#34434a" stroke-width="2.4"/>',
 window:'<rect x="10" y="9" rx="8" width="80" height="78" fill="#9e6454"/><rect x="17" y="16" rx="3" width="66" height="62" fill="#91d5e1"/><path d="M17 65q23-19 38-5t28 2v16H17z" fill="#72ad91"/><circle cx="67" cy="32" r="9" fill="#ffe491"/><path d="M49 16v63M17 47h66" stroke="#fff2cc" stroke-width="6"/><rect x="6" y="81" rx="4" width="88" height="11" fill="#75445b"/>',
 spoon:'<g transform="rotate(31 50 50)"><ellipse cx="50" cy="29" rx="16" ry="20" fill="#afc2cc" stroke="#47556f" stroke-width="3"/><ellipse cx="48" cy="27" rx="9" ry="12" fill="#e3eced"/><rect x="45" y="47" width="10" height="46" rx="5" fill="#e3eced" stroke="#47556f" stroke-width="3"/></g>',
 fork:'<g transform="rotate(-26 50 50)" stroke="#47556f" stroke-width="3" stroke-linejoin="round"><path fill="#e3eced" d="M32 10h6l1 23h7V10h7v23h7l1-23h6v27q0 10-12 15v37a5 5 0 0 1-10 0V52Q32 47 32 37Z"/></g>',
 knife:'<g transform="rotate(28 50 50)"><path fill="#e3eced" stroke="#47556f" stroke-width="3" d="M56 9q-18 9-22 41l22 6z"/><rect x="45" y="53" width="14" height="40" rx="7" fill="#4c4c79"/><circle cx="52" cy="80" r="2.4" fill="#fff1cc"/><circle cx="52" cy="64" r="2.4" fill="#fff1cc"/></g>',
 cup:'<path d="M69 34q24-10 22 10-2 17-21 17" fill="none" stroke="#a84a49" stroke-width="9"/><path d="M17 28h59l-5 46q-3 13-24 13T24 74z" fill="#d9655b"/><ellipse cx="46.5" cy="28" rx="29.5" ry="10" fill="#f59883"/><ellipse cx="46.5" cy="28" rx="22" ry="5.5" fill="#723747"/><path d="M29 43q1 24 7 32" stroke="#f8ab98" fill="none" stroke-width="5" stroke-linecap="round"/>',
 plate:'<ellipse cx="50" cy="55" rx="43" ry="32" fill="#faf2de" stroke="#516c91" stroke-width="4"/><ellipse cx="50" cy="55" rx="29" ry="20" fill="#d6e7ed" stroke="#6d9bbb" stroke-width="3"/><path d="M25 58q4 8 13 10" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
 ice:'<path d="M27 48h46L54 94q-4 7-8 0z" fill="#c7844e" stroke="#925551" stroke-width="3"/><path d="m34 60 28 17m-22-1 21-14m-16 25 10-7" stroke="#efb868" stroke-width="2"/><path d="M27 52q-13-5-6-20a15 15 0 0 1 9-7 20 20 0 0 1 39-1q16 5 12 17-1 10-12 11z" fill="#f69cbd" stroke="#a64970" stroke-width="3"/><path d="M36 29q4-10 15-12" stroke="#ffe0e8" stroke-width="4" fill="none" stroke-linecap="round"/>',
 dessert:'<path d="M17 57 49 30l37 23-8 26H23z" fill="#a65548"/><path d="m17 60 7 8 58-1 3-11-36-20z" fill="#fff0b6"/><path d="M14 53 49 27l39 22-10 10H25Z" fill="#fff4de" stroke="#c18264" stroke-width="3"/><circle cx="52" cy="38" r="8" fill="#c74452"/><path d="M52 34q-1-10 7-11" fill="none" stroke="#477751" stroke-width="3"/>',
 meat:'<path d="M20 67C4 48 22 25 48 23c23-2 30 15 42 21q8 15-5 26-21 18-65-3Z" fill="#74384c"/><path d="M21 58C9 42 27 22 49 21c23 0 29 14 41 20 7 9 1 19-10 22-17 6-42 4-59-5Z" fill="#c75258" stroke="#f3ae98" stroke-width="5"/><path d="M35 52q11-16 32-13M56 60q5-10 17-12" stroke="#ec9383" fill="none" stroke-width="3" stroke-linecap="round"/>'
};
'use strict';
const $=id=>document.getElementById(id), all=s=>[...document.querySelectorAll(s)];
const gear=[
 ['spoon','湯匙','tāngchí','la cuchara'],['fork','叉子','chāzi','el tenedor'],['knife','刀子','dāozi','el cuchillo'],
 ['cup','杯子','bēizi','la taza'],['plate','盤子','pánzi','el plato']
], foods=[['ice','冰淇淋','bīngqílín','el helado'],['dessert','點心','diǎnxīn','el postre'],['meat','肉','ròu','la carne']];
const dirs=[
 {id:'forward',zh:'往前走',py:'wǎng qián zǒu',es:'Sigue derecho.',rot:0},
 {id:'right',zh:'向右轉',py:'xiàng yòu zhuǎn',es:'Da vuelta a la derecha.',rot:90},
 {id:'left',zh:'向左轉',py:'xiàng zuǒ zhuǎn',es:'Da vuelta a la izquierda.',rot:-90},
 {id:'back',zh:'走錯了。往回走！',py:'zǒu cuò le. Wǎng huí zǒu!',es:'Te equivocaste. Regresa.',rot:180}
];
const landmarks=[['lamp','燈','dēng','la lámpara','看前面，有燈！'],['window','窗戶','chuāng hù','la ventana','窗戶！']];
const svg=id=>'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">'+art[id]+'</svg>';
const word=w=>'<strong lang="zh-Hant">'+w[1]+'</strong> · '+w[2]+' · '+w[3];
const sprites={};for(const w of gear){let i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(svg(w[0]));sprites[w[0]]=i}
const canvas=$('view'), cx=canvas.getContext('2d'), H=canvas.height, wideW=canvas.width;
let W=wideW;

function resizeScene(){
 const box=canvas.getBoundingClientRect();
 if(!box.width||!box.height)return;
 const width=Math.max(190,Math.min(1680,Math.round(H*box.width/box.height)));
 if(width!==W){W=width;canvas.width=width}
}
if('ResizeObserver' in window)new ResizeObserver(resizeScene).observe(canvas);
else window.addEventListener('resize',resizeScene);
resizeScene();
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const opening=false;

const viewport=canvas.parentElement;
const playScene=viewport.parentElement,menuScene=$('menuScene');
const isMenu=()=>phase==='home'||phase==='intro';
let lastMenuDraw=-1, introDue=Infinity,introLeft=3000;
let world=null;
import('./world.mjs?v=junction-drip1').then(({createWorld})=>{
 try { world=createWorld(viewport,$('landmarks')); }
 catch { viewport.classList.remove('render3d'); }
}).catch(()=>{});
function renderWorld(){
 if(!world)return false;
 if(isMenu()){
  const time=reduced ? .42 :clock-railZero;
  try{return world.render({phase:'attract',clock:time,railTime:time,age:0,travel:0,turn:0,advance:0,paused:false,reduced,opening})}
  catch (error) {console.warn('3D renderer fallback:',error);world=null;viewport.classList.remove('render3d');return false;}
 }
 const advance=Math.min(1,age/limit);
 const turn=nudge*Math.max(0,1-(clock-nudgeAt)/.9);
 if(shot&&shot.approach===undefined)shot.approach=(shot.size-.63)/2.20;
 try{return world.render({phase,clock,railTime:clock-railZero,age,travel,turn,shot,advance,paused,reduced,direction:direction?.id,stairSide,opening,zombieRush:zombieRush()})}
 catch (error) {console.warn('3D renderer fallback:',error);world=null;viewport.classList.remove('render3d');return false;}
}

const limit=18, maxHP=5, goal=opening?3:21, gateInterval=3, totalBranches=goal/gateInterval;
const audio=$('voice');let audioSerial=0, spoken;
// Decode once, then start tracks on the audio clock unlocked by the Start button.
const railToggle=$('ambienceToggle');
let railEnabled=true,menuArmed=false,railZero=0,voicePriority=false,railContext=null;
let railBuffer=null,railDecode=null,railFallback=false,railBus=null,railLevel=-1;
const tracks=all('[data-train]').map(el=>({
 el,when:el.dataset.train==='right'?0:3.20,period:el.dataset.train==='right'?48/5.1:48/5.5,
 pan:el.dataset.train==='right'?.40:-.40,pass:-1,source:null,channel:null
}));
const railBytes=fetch(tracks[0].el.getAttribute('src')).then(r=>{
 if(!r.ok)throw Error('Train audio unavailable');
 return r.arrayBuffer();
}).catch(()=>null);
const menuSound=$('menuSound');
const music=$('music');
let musicArmed=false,musicWanted=false,musicNode=null,musicGain=null,musicMix='';
function armMusic(){
 if(!railEnabled)return;
 musicArmed=true;
 updateMusic(true);
}
function updateMusic(retry=false){
 const play=musicArmed&&railEnabled&&!paused&&phase!=='end'&&!document.hidden;
 const mix=play?(voicePriority?'ducked':'background'):'off';
 if(mix!==musicMix||(!musicGain&&play&&railContext?.state==='running'&&!musicNode)){
  musicMix=mix;
  music.dataset.mix=mix;
  // The file is mastered quietly for browsers that ignore element volume.
  // Use the audio context for smooth extra ducking where available.
  if(play&&!musicNode&&railContext?.state==='running'){
   try{
    musicGain=railContext.createGain();
    musicGain.gain.value=voicePriority?.38:1;
    musicNode=railContext.createMediaElementSource(music);
    musicNode.connect(musicGain);musicGain.connect(railContext.destination);
    music.volume=1;
   }catch{musicGain=null}
  }
  if(musicGain)musicGain.gain.setTargetAtTime(voicePriority?.38:1,railContext.currentTime,voicePriority?.022:.12);
  else music.volume=voicePriority?.38:1;
 }
 if(play!==musicWanted||retry){
  musicWanted=play;
  if(play){if(music.paused)music.play().catch(()=>{});}
  else if(!music.paused)music.pause();
 }
}
const menuGrowlBytes=fetch('sfx/trial-zombie.mp3').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null);
let menuGrowl=null,menuGrowlDecode=null,menuGrowlSource=null,nextMenuGrowl=0;
function syncMenuSound(){
 menuSound.setAttribute('aria-pressed',String(railEnabled));menuSound.textContent=railEnabled?'Sonido: sí':'Sonido: no';
 railToggle.setAttribute('aria-pressed',String(railEnabled));
}
function armMenu(){
 if(menuArmed||!railEnabled)return;
 menuArmed=true;railZero=clock;nextMenuGrowl=clock+.85;
 unlockRail();syncMenuSound();
}
menuSound.onclick=()=>{
 railEnabled=!railEnabled;
 if(railEnabled){if(!menuArmed)armMenu();unlockRail();armMusic();nextMenuGrowl=clock+.7}
 syncMenuSound();updateRail();
};
function menuRoar(){
 if(phase!=='home'||!menuArmed||!railEnabled||document.hidden){
  if(menuGrowlSource){try{menuGrowlSource.stop()}catch{}menuGrowlSource=null}
  return;
 }
 if(!menuGrowl||railContext?.state!=='running'||clock<nextMenuGrowl)return;
 nextMenuGrowl=clock+7.6;
 const source=railContext.createBufferSource();source.buffer=menuGrowl;
 const gain=railContext.createGain();gain.gain.value=.86;source.connect(gain);gain.connect(railContext.destination);
 menuGrowlSource=source;
 source.onended=()=>{source.disconnect();gain.disconnect();if(menuGrowlSource===source)menuGrowlSource=null};
 source.start();
}
function unlockRail(){
 const AudioEngine=window.AudioContext||window.webkitAudioContext;
 if(!AudioEngine){railFallback=true;return}
 try{
  if(!railContext){
   railContext=new AudioEngine();
   railBus=railContext.createGain();railBus.gain.value=0;railBus.connect(railContext.destination);
   for(const track of tracks){
    if(railContext.createStereoPanner){
     track.channel=railContext.createStereoPanner();track.channel.pan.value=track.pan;track.channel.connect(railBus)
    }else track.channel=railBus;
   }
  }
  railContext.resume().catch(()=>{railFallback=true});
  if(!menuGrowlDecode)menuGrowlDecode=menuGrowlBytes.then(bytes=>bytes?railContext.decodeAudioData(bytes):null).then(buffer=>{menuGrowl=buffer}).catch(()=>{});
  if(!railDecode)railDecode=railBytes.then(bytes=>{
   if(!bytes)throw Error('No audio data');
   return railContext.decodeAudioData(bytes)
  }).then(buffer=>{railBuffer=buffer}).catch(()=>{railFallback=true});
 }catch{railFallback=true}
}
function silenceTrack(track){
 if(track.source){const node=track.source;track.source=null;try{node.stop()}catch{}}
 if(!track.el.paused)track.el.pause();
 track.pass=-1;
}
function updateRail(){
 updateMusic();
 const platform=['walk','fight','hit','chest','chestOpening','supply','supplyDone'].includes(phase);
 const active=railEnabled&&(platform||(isMenu()&&menuArmed))&&!paused&&!document.hidden;
 const level=active?(voicePriority ? .60 : .88):0;
 if(railLevel!==level){
  railLevel=level;
  railToggle.dataset.mix=level===0?'off':voicePriority?'voice-and-train':'train';
  if(railBus)railBus.gain.setTargetAtTime(level,railContext.currentTime,voicePriority ? .025 : .09);
 }
 for(const track of tracks){
  const t=clock-railZero-track.when,pass=Math.floor(t/track.period),offset=t-pass*track.period;
  const play=active&&t>=0&&offset<Math.min(5.77,railBuffer?.duration??track.el.duration??5.77);
  if(!play){silenceTrack(track);track.el.dataset.playing='false';continue}
  if(railBuffer&&railContext.state==='running'&&!railFallback){
   if(track.pass===pass)continue;
   silenceTrack(track);track.pass=pass;
   const source=railContext.createBufferSource();source.buffer=railBuffer;source.connect(track.channel);
   track.source=source;
   source.onended=()=>{if(track.source===source){track.source=null;track.el.dataset.playing='false'}};
   source.start(0,offset);track.el.dataset.playing='true';
  }else if(railFallback){
   // Fall back to the browser player if Web Audio is unavailable.
   track.el.volume=level;
   if(track.pass===pass)continue;
   track.pass=pass;
   try{track.el.currentTime=offset;track.el.play().then(()=>{track.el.dataset.playing='true'}).catch(()=>{})}catch{}
  }
 }
}
railToggle.onclick=()=>{
 railEnabled=!railEnabled;syncMenuSound();
 if(railEnabled){unlockRail();armMusic()}
 updateRail();
};
const sounds={right:$('fxRight'),wrong:$('fxWrong')};
const utensilSounds=Object.fromEntries([...all('[data-utensil-sfx]')].map(a=>[a.dataset.utensilSfx,a]));
const zombieSounds=all('[data-zombie-sfx]');
let zombieSound=null,nextGrowl=0,fightCluePending=false;
function silenceZombie(){if(zombieSound){zombieSound.pause();zombieSound=null}}
function playZombie(){
 silenceZombie();
 zombieSound=zombieSounds[nextGrowl++%zombieSounds.length];
 if(!zombieSound)return;
 try{zombieSound.currentTime=0;zombieSound.play()?.catch(()=>{})}catch{}
}
let fxPlaying=null,damageMotion=null,lastDamage=-10;
let shakeMotion=null,lastShake=-10;
function shakeScene(isDamage){
 if(reduced||(!viewport.animate)||(isDamage&&clock-lastShake<.28))return;
 lastShake=clock;
 shakeMotion?.cancel();
 const surface=viewport.classList.contains('render3d')?viewport.querySelector('.world-canvas'):canvas;
 if(!surface?.animate)return;
 const v=isDamage?1:.55;
 const frame=(x,y,s=1.035)=>({transform:'translate('+x*v+'px,'+y*v+'px) scale('+s+')'});
 shakeMotion=surface.animate([
  frame(0,0,1),frame(isDamage?-9:4,isDamage?4:8),
  frame(8,-5),frame(-5,3),frame(3,-2),frame(0,0,1)
 ],{duration:isDamage?325:245,easing:'cubic-bezier(.18,.72,.31,1)'});
}
function flashDamage(){
 // A single red pulse, at most twice per second, even with rapid taps.
 if(clock-lastDamage<.5)return;
 lastDamage=clock;
 const glow=$('damageFlash');
 if(!glow.animate)return;
 damageMotion?.cancel();
 damageMotion=glow.animate(reduced?[
  {opacity:.68},{opacity:.68,offset:.65},{opacity:0}
 ]:[
  {opacity:.96},{opacity:.76,offset:.28},{opacity:0}
 ],{duration:reduced?460:385,easing:'ease-out'});
}
const impactVisual=$('impactVisual');
const impactKindByPhase={fight:'zombie',map:'rat',landmark:'bats',supplyDone:'roach'};
const impactDuration={zombie:.58,rat:.66,bats:.99,roach:1.64};
let impact=null;
const ratArt=`<svg class="impact-rat" viewBox="0 0 220 173" focusable="false"><defs><linearGradient id="ratCoat" x2=".8" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#a9a0ab"/><stop offset="1" stop-color="#524656"/></linearGradient></defs>
 <path d="M163 104q53 11 45-31-4-22 6-32" fill="none" stroke="#8a646e" stroke-width="9" stroke-linecap="round"/>
 <ellipse cx="115" cy="96" rx="61" ry="45" fill="#564959" stroke="#282435" stroke-width="4"/>
 <path d="M55 123q-20 1-26 14t12 15l30-12m62-9q26-1 35 13t-13 14l-36-15" fill="#ad7c84" stroke="#594553" stroke-width="4" stroke-linecap="round"/>
 <path d="M52 78Q26 74 26 49q2-25 22-26 28-1 34 36m26 0q5-35 32-36 20 1 22 26 0 25-27 29" fill="#837582" stroke="#352d40" stroke-width="5"/>
 <path d="M40 61q-12-13 0-26 13-9 26 19m80 7q12-13 0-26-13-9-26 19" fill="#c6929b"/>
 <path d="M44 102q-4-24 16-42 15-14 34-14t33 14q22 20 16 44-9 22-49 36-38-13-50-38Z" fill="url(#ratCoat)" stroke="#362e42" stroke-width="4"/>
 <path d="M55 112q14-21 39-21t40 20q-10 19-40 27-29-9-39-26" fill="#aaa0a5"/>
 <ellipse cx="70" cy="87" rx="9" ry="11" fill="#241b2d"/><ellipse cx="119" cy="87" rx="9" ry="11" fill="#241b2d"/>
 <circle cx="67" cy="83" r="3" fill="#fff0dd"/><circle cx="116" cy="83" r="3" fill="#fff0dd"/>
 <path d="M85 117h19v9q-8 8-18 0z" fill="#f5e4bd"/><path d="M94 119v9" stroke="#987e74" stroke-width="1.5"/>
 <path d="M84 108q10-7 21 0-2 11-10 11t-11-11" fill="#513344"/>
 <path d="M69 105 28 93m40 20-45-2m96-6 40-12m-39 20 45-2" fill="none" stroke="#e6cad0" stroke-width="2" stroke-linecap="round"/>
 </svg>`;
const roachArt=`<svg class="impact-roach" viewBox="0 0 205 104" focusable="false">
 <defs><linearGradient id="roach-shell" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#b6754e"/><stop offset=".44" stop-color="#73412d"/><stop offset="1" stop-color="#3e231e"/></linearGradient></defs>
 <ellipse cx="95" cy="54" rx="56" ry="23" fill="#140b19" opacity=".20"/>
 <g fill="none" stroke="#4a2822" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
  <path class="roach-step step-a" d="M60 43 47 25 20 18M83 61 63 76 37 85M108 43 125 22 133 9"/>
  <path class="roach-step step-b" d="M60 61 49 77 21 87M83 43 63 26 35 18M108 61 126 80 147 88"/>
 </g>
 <g class="roach-feelers" fill="none" stroke="#8f5438" stroke-width="2.8" stroke-linecap="round">
  <path d="M133 48q25-23 61-21M132 56q28 22 63 18"/>
 </g>
 <path d="M32 52q2-21 35-28 40-8 61 13 12 12 5 25-11 22-64 17-33-4-37-27z" fill="url(#roach-shell)" stroke="#332026" stroke-width="3.3"/>
 <path d="M39 50q36-5 77 2m-63-14q-4-4-5-7m16 32-8 11m19-11-4 15m15-15-1 16m17-19 2 12m-43-35q24-11 47-5" fill="none" stroke="#d39769" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/>
 <path d="M109 35q19-7 30 8 7 11 0 20-9 11-29 7l8-18z" fill="#a46444" stroke="#4a2c27" stroke-width="3"/>
 <path d="M135 45q12-4 16 7-4 10-16 5" fill="#583527" stroke="#362329" stroke-width="2.5"/>
 <circle cx="144" cy="49" r="1.8" fill="#231a23"/><circle cx="144" cy="55" r="1.8" fill="#231a23"/>
 </svg>`;
const batArt=`<svg viewBox="0 0 120 72" focusable="false"><g class="wing"><path d="M61 47Q30 5 1 11q10 9 10 27 7-8 16-3t10 16q8-6 18-1Z"/></g><g class="wing"><path d="M59 47q31-42 60-36-10 9-10 27-7-8-16-3t-10 16q-8-6-18-1Z"/></g><path class="bat-body" d="m50 42 2-11 6 7 4 0 5-8 2 12q6 13-9 17-14-4-10-17Z"/>
 <path d="M56 46h1m6 0h1" fill="none" stroke="#f8d38c" stroke-width="2" stroke-linecap="round"/></svg>`;
function clearImpact(){
 if(!impact)return;
 impact=null;delete viewport.dataset.impact;
 impactVisual.hidden=true;impactVisual.replaceChildren();
}
function playImpact(){
 const kind=impactKindByPhase[phase];
 if(reduced||!kind||impact)return;
 impact={kind,start:clock};
 viewport.dataset.impact=kind;
 if(kind==='rat'){
  impactVisual.innerHTML=ratArt;impactVisual.hidden=false;
 }else if(kind==='roach'){
  impactVisual.innerHTML=roachArt;impactVisual.hidden=false;
  const bug=impactVisual.firstElementChild;
  const {width,height}=impactVisual.getBoundingClientRect();
  // Normalized lens-space path, with the head pointing along the local tangent.
  const path=Array.from({length:49},(_,i)=>{
   const t=i/48, k=2*Math.PI, wave=Math.sin(k*t), slope=k*Math.cos(k*t);
   const x=1.14-1.33*t+.11*wave, y=1.13-1.35*t-.155*wave;
   const heading=Math.atan2((-1.35-.155*slope)*height,(-1.33+.11*slope)*width);
   return {left:x*100+'%',top:y*100+'%',transform:`translate(-50%,-50%) rotate(${heading}rad)`};
  });
  bug.animate(path,{duration:1580,easing:'linear',fill:'both'});
 }else if(kind==='bats'){
  const swarm=Array.from({length:13},(_,i)=>{
   const side=i%2?1:-1, step=(i*7)%13;
   return `<div class="impact-bat" style="--x:${27+step*3.8}%;--y:${35+(i*13)%35}%;--dx:${side*(95+step*20)}%;--dy:${-75-(i*11)%120}%;--delay:${i*21}ms;--w:${49+(i*17)%82}px;--tilt:${side*(7+step*2)}deg">${batArt}</div>`;
  });
  impactVisual.innerHTML=swarm.join('');impactVisual.hidden=false;
 }
}
function zombieRush(){
 if(impact?.kind!=='zombie')return 0;
 const elapsed=clock-impact.start;
 const reach=Math.min(1,elapsed/.145);
 const retreat=Math.max(0,Math.min(1,(elapsed-.225)/.355));
 return (1-(1-reach)**3)*(1-retreat*retreat*(3-2*retreat));
}
function clearDamage(){clearImpact();damageMotion?.cancel();shakeMotion?.cancel();lastDamage=lastShake=-10;}

function stopEffect(){if(fxPlaying){fxPlaying.pause();fxPlaying=null}if(opening){sounds.right.pause()}}
function answerEffect(right,utensil,keepVoice=false){
 // Feedback is independent of the Mandarin track and always starts on the tap/key action.
 if(!keepVoice)stopAudio();silenceZombie();
 stopEffect();
 fxPlaying=right?(utensilSounds[utensil]||sounds.right):sounds.wrong;
 try{fxPlaying.currentTime=0;fxPlaying.play()?.catch(()=>{})}catch{}
 if(opening&&right&&fxPlaying!==sounds.right){
  try{sounds.right.volume=.48;sounds.right.currentTime=0;sounds.right.play()?.catch(()=>{})}catch{}
 }
 if(right)clearImpact();
 else { flashDamage();playImpact(); }
}

let phase='home', paused=false, health=maxHP, hits=0, branches=0, mistakes=0;
let stairSide=0;
let direction, directionDeck=[], lastDirectionId, gearDeck=[], current, lastGear, foodTarget, foodDeck=[], lastFoodId, landmarkTarget, nextLandmark, pendingEvents=[];
const foodStorageKey='mandarin-maze:last-food';
try{lastFoodId=sessionStorage.getItem(foodStorageKey)}catch{}
let timer=0, age=0, travel=0, nudge=0, nudgeAt=0, shot=null, clock=0;
const routeLine=$('routeLine');
for(let i=0;i<totalBranches;i++)routeLine.append(document.createElement('i'));
const btns={};
function buildSlots(items,group,handler){items.forEach((w,i)=>{const b=document.createElement('button');b.className='slot';b.dataset.item=w[0];b.setAttribute('aria-label',w[3]);b.innerHTML=svg(w[0]);if(group==='utensils')b.setAttribute('aria-keyshortcuts',String(i+1));b.onclick=()=>handler(w,b);$(group).append(b);btns[w[0]]=b})}
buildSlots(gear,'utensils',attack);buildSlots(foods,'food',chooseFood);buildSlots(landmarks,'landmarks',chooseLandmark);
$('mapButton').innerHTML=svg('map');
function shuffle(list){const a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function newDeck(items, previous, key){
 const out=shuffle(items);
 if(out.length>1&&key(out.at(-1))===previous)[out[0],out[out.length-1]]=[out.at(-1),out[0]];
 return out;
}
function drawDirection(){
 if(!directionDeck.length)directionDeck=newDeck(dirs,lastDirectionId,d=>d.id);
 const next=directionDeck.pop();lastDirectionId=next.id;return next;
}
function drawFood(){
 if(!foodDeck.length)foodDeck=newDeck(foods,lastFoodId,w=>w[0]);
 const next=foodDeck.pop();lastFoodId=next[0];
 try{sessionStorage.setItem(foodStorageKey,lastFoodId)}catch{}
 return next;
}
function nextGear(){if(!gearDeck.length){gearDeck=shuffle(gear);if(gearDeck.at(-1)===lastGear)[gearDeck[0],gearDeck[4]]=[gearDeck[4],gearDeck[0]]}return lastGear=gearDeck.pop()}
function speak(id, fallback, exactText, done){
 const serial=++audioSerial; audio.pause(); window.speechSynthesis?.cancel();
 voicePriority=true;updateRail();
 const finish=()=>{if(serial===audioSerial){voicePriority=false;done?.()}};
 setTimeout(()=>{if(serial===audioSerial)voicePriority=false},6500);
 const failed=()=>{if(serial===audioSerial){fallback?.();finish()}};
 audio.onended=finish;
 audio.src='audio-trial/'+id+'.mp3';audio.play().catch(()=>{
  if(serial!==audioSerial)return;
  if(!('speechSynthesis' in window)){failed();return}
  const w=[...gear,...foods].find(w=>w[0]===id.replace('-clue',''));
  const mark=landmarks.find(w=>w[0]===id);
  const text=exactText||(id==='map'?'地圖':mark?mark[1]:!w?'':id.endsWith('-clue')?'請找'+w[1]+'。':w[1]);
  if(!text){failed();return}
  try{spoken=new SpeechSynthesisUtterance(text);spoken.lang='zh-TW';spoken.rate=.85;spoken.onend=finish;spoken.onerror=failed;speechSynthesis.speak(spoken)}catch{failed()}
 })
}
function stopAudio(){voicePriority=false;audioSerial++;audio.onended=null;audio.pause();window.speechSynthesis?.cancel()}
const reviewText=$('reviewText');
let review=null;
function hideReview(){reviewText.hidden=true;reviewText.classList.remove('review-in')}
function clearReview(){review=null;hideReview()}
function queueReview(text,es,delay=.20,visibleFor=1.55){
 hideReview();
 review={text,es,showAt:clock+delay,visibleFor,started:false,holdForVoice:false,removeAt:null};
 return review;
}
function updateReview(){
 const r=review;
 if(!r)return;
 if(!r.started&&clock>=r.showAt){
  r.started=true;r.minUntil=clock+r.visibleFor;r.deadline=clock+Math.max(5,r.visibleFor+.4);
  const parts=r.text==='停下來，請看地圖'?['停下來，','請看地圖']:(r.text.match(/[^。！？]+[。！？]?/g)||[r.text]);
  const chinese=parts.map(line=>{
   const el=document.createElement('span');el.className='review-zh';el.lang='zh-Hant';el.textContent=line;return el
  });
  const spanish=document.createElement('span');spanish.className='review-es';spanish.lang='es-MX';spanish.textContent=r.es;
  reviewText.replaceChildren(...chinese,spanish);
  reviewText.hidden=false;
  reviewText.classList.add('review-in');
 }
 if(r.started&&r.removeAt===null&&((!r.holdForVoice&&clock>=r.minUntil)||clock>=r.deadline)){
  reviewText.classList.remove('review-in');
  r.removeAt=clock+(reduced?0:.21);
 }
 if(r.removeAt!==null&&clock>=r.removeAt){
  clearReview();
  if(phase==='supplyDone'){sync();$('supplyNext').focus({preventScroll:true})}
 }
}
function clueItem(){
 if(phase==='fight'&&current)return {id:current[0]+'-male',text:current[1]+'！',word:current};
 if(phase==='supply'&&foodTarget)return {id:foodTarget[0],text:foodTarget[1]+'！',word:foodTarget};
 if(phase==='landmark'&&landmarkTarget)return {id:'sys-'+landmarkTarget[0],text:landmarkTarget[4],word:landmarkTarget};
 if(phase==='gate')return {id:'sys-gate',text:'停下來。請看地圖。',word:['map','地圖','dìtú','el mapa']};
 return null;
}
function announce(label,listenText){
 messageText(label,listenText);
}
function clue(){
 const cue=clueItem();if(!cue||paused)return;
 if(phase==='fight'){fightCluePending=false;silenceZombie()}
 speak(cue.id,()=>{ const p=$('prompt');p.textContent=cue.text;p.lang='zh-Hant';notice('No se pudo reproducir el audio. Lee la instrucción.','bad') },cue.text)
}
function notice(s,t='',html=false){$('message').className=t;if(html)$('message').innerHTML=s;else $('message').textContent=s}
function counts(){
 $('hearts').textContent='♥ '.repeat(health)+'♡ '.repeat(maxHP-health);$('hearts').setAttribute('aria-label','Vida: '+health+' de '+maxHP);
 $('counter').textContent=hits+' / '+goal+' zombis';$('room').textContent='Tramo '+Math.min(totalBranches,branches+1)+' / '+totalBranches;
 [...routeLine.children].forEach((el,i)=>{el.className=i<branches?'passed':i===branches?'active':''});
}
function sync(){
 const atStart=isMenu(),introducing=phase==='intro';
 $('openingMark').hidden=!opening||phase!=='walk'||hits>0||health<maxHP;
 const holder=atStart?menuScene:playScene;
 if(viewport.parentElement!==holder){holder.prepend(viewport);lastMenuDraw=-1;}
 $('menuTitle').hidden=introducing;$('menuDock').hidden=introducing;
 $('introCard').hidden=!introducing;
 railToggle.hidden=atStart||phase==='end';
 $('game').hidden=atStart;document.body.classList.toggle('in-game',!atStart);
 const focusModal=phase==='map'||paused||phase==='end';
 $('overlay').hidden=!focusModal;
 $('titleCard').hidden=!atStart;$('mapCard').hidden=phase!=='map'||paused;
 $('pauseCard').hidden=!paused;$('endCard').hidden=phase!=='end'||paused;
 $('pause').hidden=atStart||phase==='end';$('pause').textContent=paused?'▶':'Ⅱ';$('pause').setAttribute('aria-label',paused?'Continuar':'Pausar');$('pause').title=paused?'Continuar':'Pausar';
 $('threat').hidden=paused||phase!=='fight';
 $('sound').hidden=paused||!clueItem();
 $('supplyNext').hidden=paused||phase!=='supplyDone'||!!review;
 const supplyActive=phase==='supply'||phase==='supplyDone';
 $('chestButton').hidden=paused||phase!=='chest';
 $('foodPanel').hidden=paused||!supplyActive;$('gearPanel').hidden=!['fight','hit'].includes(phase);
 $('sound').textContent='Oír';$('sound').setAttribute('aria-label','Oír pista en chino');
 $('mapButton').hidden=atStart;
 $('mapButton').disabled=paused||['home','end','map'].includes(phase);
 $('mapButton').classList.toggle('ready',phase==='gate'&&!paused);
 $('landmarks').hidden=paused||!['landmark','landmarkDone'].includes(phase);
 landmarks.forEach(w=>btns[w[0]].disabled=paused||phase!=='landmark');
 gear.forEach(w=>btns[w[0]].disabled=phase!=='fight'||paused);
 foods.forEach(w=>btns[w[0]].disabled=paused||phase!=='supply');
 counts()
}
function messageText(label,title){$('phaseLabel').textContent=label;$('prompt').textContent=title;$('prompt').lang='es-MX';$('translation').textContent=''}
function clearSlots(){Object.values(btns).forEach(b=>b.classList.remove('good','bad'))}
function home(){
 missed.clear();showEndReview();
 introDue=Infinity;introLeft=3000;syncMenuSound();
 stopAudio();stopEffect();silenceZombie();fightCluePending=false;clearReview();clearDamage();phase='home';paused=false;health=maxHP;hits=branches=mistakes=0;current=null;travel=0;nudge=0;shot=null;foodTarget=landmarkTarget=null;pendingEvents=[];clearSlots();
 messageText('TU MISIÓN','Abre camino con tus palabras.');notice('Sin sangre. Solo zombis de caricatura y palabras en chino.');sync();
}
function updateIntro(now){
 if(phase!=='intro'||!Number.isFinite(introDue)||document.hidden)return;
 const seconds=Math.ceil((introDue-now)/1000);
 if(seconds<=0){introDue=Infinity;start();return}
 $('introCount').textContent=String(seconds);
}
function setIntroRunning(run){
 introLeft=3000;
 introDue=Infinity;
 $('introCount').hidden=!run;$('introCount').textContent='3';
 $('holdIntro').textContent=run?'Leer con calma':'Empezar en 3 s';
 // Start timing after the guide has had a chance to paint.
 if(run)requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(phase==='intro'&&!$('introCount').hidden)introDue=performance.now()+introLeft;
 }));
}
function openIntro(run){
 if(phase!=='home')return;
 if(run)armMenu();
 phase='intro';sync();
 setIntroRunning(run);
 $('introTitle').focus({preventScroll:true});
}
function returnFromIntro(){if(phase!=='intro')return;home();$('start').focus({preventScroll:true});}
function start(){
 missed.clear();
 if(railEnabled&&!menuArmed)armMenu();
 stopAudio();stopEffect();silenceZombie();fightCluePending=false;clearReview();clearDamage();phase='walk';paused=false;health=maxHP;hits=branches=mistakes=0;current=lastGear=null;gearDeck=[];directionDeck=[];lastDirectionId=null;foodDeck=[];foodTarget=landmarkTarget=null;pendingEvents=[];nextLandmark=landmarkInterval();shot=null;nudge=0;clearSlots();
 if(opening){
  for(const track of tracks)silenceTrack(track);
  railZero=clock;
 }
 walk(.95,'La primera pista está adelante.');updateRail();
}
function walk(sec,text){phase='walk';age=0;timer=sec;messageText('EN CAMINO','Avanzando por el andén…');if(text)notice(text,'good');sync()}
function encounter(){
 current=nextGear();phase='fight';age=0;timer=limit;clearSlots();
 announce('UTENSILIOS','¿Qué utensilio oíste?');
 notice('');$('distance').value=limit;sync();
 fightCluePending=true;playZombie();
}
function attack(w,b){
 if(phase!=='fight'||paused)return;
 answerEffect(w===current,w[0]);
 gear.forEach(w=>btns[w[0]].classList.remove('bad'));
 if(w!==current){
  recordMiss('gear',current);
  mistakes++;b.classList.add('bad');notice('Ese no es. Perdiste un corazón. ¡Inténtalo otra vez!','bad');
  loseHeart();
  return;
 }
 const arrival=Math.min(1,age/limit);phase='hit';age=0;timer=1.12;hits++;b.classList.add('good');shot={age:0,id:w[0],targetX:Math.sin(clock*1.75)*.14,size:.63+arrival*2.2,y:arrival*118};
 shakeScene(false);
 queueReview(w[1],w[3],.40);
 messageText('¡ACIERTO!', '¡Zombi ahuyentado!');$('translation').innerHTML=word(w);
 notice(hits%gateInterval===0?'¡Tres aciertos! Se acerca un cruce.':'Sigue así.','good');sync()
}
function loseHeart(){shakeScene(true);health=Math.max(0,health-1);counts();if(!health){end(false);return true}return false}
const foodInterval=5, foodDamageChance=.5;
const chestOpenTime=.56;
function supply(){
 phase='chest';clearSlots();foodTarget=null;
 messageText('COFRE','¡Encontraste un cofre!');
 notice('Ábrelo para ver qué hay dentro.');sync();
 $('chestButton').focus({preventScroll:true});
}
function openChest(){
 if(paused||phase!=='chest')return;
 phase='chestOpening';age=0;timer=reduced?0:chestOpenTime;
 messageText('COFRE','Abriendo el cofre…');notice('');sync();
}
function revealFood(){
 phase='supply';foodTarget=drawFood();
 for(const w of shuffle(foods))$('food').append(btns[w[0]]);
 announce('COMIDA','¿Qué comida oíste?');
 notice('Acierta para recuperar un corazón.');sync();
 clue();
 $('food').firstElementChild.focus({preventScroll:true});
}
function landmarkInterval(){return 4+Math.floor(Math.random()*3)}
function afterHit(){
 if(!opening&&hits===nextLandmark){pendingEvents.push('landmark');nextLandmark+=landmarkInterval()}
 if(hits%foodInterval===0)pendingEvents.push('supply');
 if(hits%gateInterval===0)pendingEvents.push('gate');
 nextEvent();
}
function nextEvent(){
 const event=pendingEvents.shift();
 if(event==='landmark')observeLandmarks();
 else if(event==='supply')supply();
 else if(event==='gate')gate();
 else walk(.55,'¡Prepárate para el siguiente zombi!');
}
function observeLandmarks(){
 phase='landmark';clearSlots();stairSide=0;
 landmarkTarget=landmarks[Math.floor(Math.random()*landmarks.length)];
 for(const w of shuffle(landmarks))$('landmarks').append(btns[w[0]]);
 announce('ESCALERAS','¿Por cuál escalera subes?');
 notice('Escucha la pista y toca una escalera.');sync();
 $('sound').focus({preventScroll:true});clue();
}
function chooseLandmark(w,b){
 if(paused||phase!=='landmark')return;
 clearSlots();answerEffect(w===landmarkTarget);
 if(w!==landmarkTarget){
  recordMiss('landmark',landmarkTarget);
  b.classList.add('bad');mistakes++;
  if(!loseHeart())notice('Objeto incorrecto. Perdiste un corazón. Escucha o lee la pista de nuevo.','bad');
  return;
 }
 b.classList.add('good');queueReview(w[1],w[3]);stairSide=b===$('landmarks').firstElementChild?-1:1;phase='landmarkDone';age=0;timer=1.20;
 messageText('¡ACIERTO!','Puedes seguir.');$('translation').innerHTML=word(w);
 notice('¡Encontraste el objeto correcto!','good');sync();
}
function chooseFood(w,b){
 if(paused||phase!=='supply')return;
 phase='supplyDone';
 const right=w===foodTarget;answerEffect(right);
 let result;
 if(right){
  queueReview(w[1],w[3]);
  b.classList.add('good');
  result=health<maxHP?'¡Recuperaste un corazón!':'¡Correcto! Ya tienes la vida completa.';
  health=Math.min(maxHP,health+1);
 }else{
  recordMiss('food',foodTarget);
  b.classList.add('bad');btns[foodTarget[0]].classList.add('good');
  const lost=Math.random()<foodDamageChance;
  if(lost&&loseHeart()){
   $('endStats').textContent+=' La comida correcta era '+foodTarget[1]+' ('+foodTarget[2]+').';
   return;
  }
  result=lost?'Comida incorrecta. Perdiste un corazón.':'Comida incorrecta. No perdiste vida.';
 }
 messageText('RESULTADO DEL COFRE',result);$('translation').innerHTML=word(foodTarget);
 notice(right?'¡Bien hecho!':'La opción correcta está marcada en verde.',right?'good':'bad');
 sync();if(!review)$('supplyNext').focus({preventScroll:true});
}
function gate(){
 phase='gate';announce('CRUCE','Sigue la instrucción.');
 queueReview('停下來，請看地圖','Alto. Consulta el mapa.',0,3.6);
 notice('');sync();$('mapButton').focus({preventScroll:true});
 clue();
}
let directionClue=null;
function hearDirection(){
 if(paused||phase!=='map'||!direction||directionClue?.active)return;
 const token={active:true,caption:null};
 directionClue=token;
 speak('dir-'+direction.id,null,direction.zh,()=>{
  token.active=false;
  if(token.caption)token.caption.holdForVoice=false;
 });
}
function map(){
 if(paused)return;
 if(phase!=='gate'){notice('Usa el mapa cuando el sistema lo pida en un cruce.');return;}
 clearReview();phase='map';directionClue=null;direction=drawDirection();
 const arrow=$('mapArrow');arrow.firstElementChild.style.transform='rotate('+direction.rot+'deg)';arrow.setAttribute('aria-label','Oír la dirección en chino. '+({'forward':'Flecha arriba','right':'Flecha derecha','left':'Flecha izquierda','back':'Flecha abajo'})[direction.id]);
 $('mapNotice').textContent='';$('mapNotice').className='';const options=shuffle(dirs);$('directions').replaceChildren();
 for(const d of options){const b=document.createElement('button');b.type='button';b.dataset.dir=d.id;b.lang='zh-Hant';b.textContent=d.zh;b.onclick=()=>chooseDirection(d,b);$('directions').append(b)}
 sync();arrow.focus({preventScroll:true})
}
function chooseDirection(d,b){
 if(phase!=='map'||paused)return;
 const heard=d.id===direction.id&&directionClue?.active?directionClue:null;
 answerEffect(d.id===direction.id,undefined,!!heard);
 if(!heard)directionClue=null;
 if(d.id!==direction.id){recordMiss('direction',direction);mistakes++;if(loseHeart())return;$('mapNotice').textContent='Perdiste un corazón. Mira la flecha e intenta de nuevo.';$('mapNotice').className='bad';return}
 branches++;nudge=d.id==='left'?-1:d.id==='right'?1:d.id==='back'?1.7:0;nudgeAt=clock;
 phase='route';age=0;timer=1.20;
 messageText('CONEXIÓN CORRECTA',d.zh);
 $('prompt').lang='zh-Hant';
 $('translation').textContent=d.py+' · '+d.es;
 notice('','good');
 const caption=queueReview(d.zh,d.es,0);
 if(heard){caption.holdForVoice=true;heard.caption=caption}
 sync();
}
// Session-only review: keep the intended answers, not the distractors.
const missed = new Map();
function recordMiss(type,target){
 const id=type==='direction'?'dir-'+target.id:type==='gear'?target[0]+'-male':type==='landmark'?'sys-'+target[0]:target[0];
 const zh=type==='direction'?target.zh:type==='landmark'?target[4]:target[1];
 const es=type==='direction'?target.es:id==='sys-lamp'?'¡Mira al frente, hay una lámpara!':target[3];
 const previous=missed.get(id);
 // Put the most recent miss last; ties are shown most recent first.
 missed.delete(id);
 missed.set(id,{id,zh,es,count:(previous?.count??0)+1});
}
function reviewItems(){
 return [...missed.values()].reverse().sort((a,b)=>b.count-a.count).slice(0,3);
}
function showEndReview(){
 const list=$('missedList'), entries=reviewItems();
 $('missedReview').hidden=!entries.length;
 $('missedStatus').textContent='';
 list.replaceChildren();
 for(const {id,zh,es} of entries){
  const row=document.createElement('li'), text=document.createElement('div'),
        hanzi=document.createElement('strong'), translation=document.createElement('span'),
        listen=document.createElement('button');
  hanzi.lang='zh-Hant';hanzi.textContent=zh;
  translation.lang='es-MX';translation.textContent=es;
  listen.type='button';listen.className='quiet';listen.textContent='Oír';
  listen.setAttribute('aria-label','Oír en mandarín: '+es);
  listen.onclick=()=>{
   if(phase!=='end')return;
   const status=$('missedStatus');status.textContent='';
   speak(id,()=>{status.textContent='No se pudo reproducir el audio. Intenta de nuevo.'},zh);
  };
  text.append(hanzi,translation);row.append(text,listen);list.append(row);
 }
}
function end(win){
 phase='end';paused=false;stopAudio();silenceZombie();clearReview();$('endTitle').textContent=win?(opening?'Fin del prólogo':'¡Encontraste la salida!'):'Te quedaste sin vida';
 $('endMandarin').hidden=!win;
 if(win)speak('sys-win',null,'你們成功了。');
 $('endStats').textContent=hits+' de '+goal+' zombis ahuyentados · '+branches+' de '+totalBranches+' cruces resueltos.'+(win?(opening?' Probaste el nuevo andén.':''):' Puedes volver a intentarlo.');
 messageText('FIN DE LA MISIÓN',win?'¡Buen trabajo!':'¿Otro intento?');notice(win?'Misión completa.':'Escucha cada pista antes de elegir. Puedes volver a oírla con el botón Oír.',win?'good':'');showEndReview();sync();$('endTitle').focus({preventScroll:true});
}
function togglePause(){
 if(phase==='home'||phase==='end')return;
 paused=!paused;clearImpact();stopAudio();stopEffect();silenceZombie();directionClue=null;
 if(review){
  if(paused){review.holdForVoice=false;hideReview()}
  else if(review.started&&review.removeAt===null){reviewText.hidden=false;reviewText.classList.add('review-in')}
 }
 sync();
 if(paused)$('resume').focus({preventScroll:true});
 else if(phase==='map')$('mapArrow').focus({preventScroll:true});
 else if(phase==='chest')$('chestButton').focus({preventScroll:true});
 else if(phase==='gate')$('mapButton').focus({preventScroll:true});
 else if(clueItem())$('sound').focus({preventScroll:true});
 else if(phase==='supplyDone'&&!review)$('supplyNext').focus({preventScroll:true});
}
$('start').onclick=()=>openIntro(true);
$('readGuide').onclick=()=>openIntro(false);
$('cancelIntro').onclick=returnFromIntro;
$('holdIntro').onclick=()=>{
 const run=$('introCount').hidden;if(run)armMenu();setIntroRunning(run);
};$('again').onclick=$('restart').onclick=()=>{home();$('start').focus({preventScroll:true})};
$('chestButton').onclick=openChest;
$('supplyNext').onclick=()=>{if(phase==='supplyDone'&&!paused&&!review){foodTarget=null;nextEvent()}};
$('sound').onclick=clue;$('mapButton').onclick=map;$('mapArrow').onclick=hearDirection;$('pause').onclick=$('resume').onclick=togglePause;
document.addEventListener('keydown',e=>{
 if(e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key==='Escape'){if(phase==='intro')returnFromIntro();else togglePause();return}
 if(!paused&&/^[1-5]$/.test(e.key)&&phase==='fight')btns[gear[Number(e.key)-1][0]].click();
});
document.addEventListener('visibilitychange',()=>{
 if(phase==='intro'&&!$('introCount').hidden){
  if(document.hidden){if(Number.isFinite(introDue))introLeft=Math.max(150,introDue-performance.now());introDue=Infinity}
  else introDue=performance.now()+introLeft;
 }else if(document.hidden&&!paused&&!isMenu()&&phase!=='end')togglePause();
 updateRail();menuRoar();
});
function poly(points,fill,stroke,line=1){cx.beginPath();cx.moveTo(points[0][0],points[0][1]);for(let i=1;i<points.length;i++)cx.lineTo(...points[i]);cx.closePath();if(fill){cx.fillStyle=fill;cx.fill()}if(stroke){cx.strokeStyle=stroke;cx.lineWidth=line;cx.stroke()}}
function line(x1,y1,x2,y2,color,width){cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.lineWidth=width;cx.strokeStyle=color;cx.stroke()}
function rect(x,y,w,h,r,fill,stroke){cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fillStyle=fill;cx.fill();if(stroke){cx.strokeStyle=stroke;cx.lineWidth=3;cx.stroke()}}
function disk(x,y,r,color){cx.beginPath();cx.arc(x,y,r,0,Math.PI*2);cx.fillStyle=color;cx.fill()}
function corridor(vx,vy){
 const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1d394a');g.addColorStop(.50,'#122638');g.addColorStop(1,'#254855');
 cx.fillStyle=g;cx.fillRect(0,0,W,H);
 const cross=['gate','map','route'].includes(phase);
 poly([[0,0],[vx-62,vy-49],[vx-62,vy+37],[0,H]],'#254653');
 poly([[W,0],[vx+62,vy-49],[vx+62,vy+37],[W,H]],'#21434f');
 poly([[0,H],[vx-62,vy+37],[vx+62,vy+37],[W,H]],'#345060');
 poly([[0,0],[vx-62,vy-49],[vx+62,vy-49],[W,0]],'#1c2e43');
 rect(vx-63,vy-52,126,92,3,'#102438','#396671');
 if(cross){
  rect(vx-63,vy-35,36,75,3,'#071822','#3f867b');rect(vx-15,vy-35,30,75,3,'#071822','#3f867b');rect(vx+28,vy-35,35,75,3,'#071822','#3f867b');
  rect(vx-53,vy-54,106,18,4,'#55b99f');cx.font='800 10px system-ui';cx.fillStyle='#0c3533';cx.textAlign='center';cx.fillText('CRUCE',vx,vy-41);
 } else if(!phase.startsWith('landmark')){
  rect(vx-19,vy-37,38,76,3,'#183244','#306877');
  for(const side of [-1,1]){
   const edge=side<0?0:W;const m=side<0?'#bb6162':'#4d9c96';
   poly([[edge,0],[vx+side*57,vy-48],[vx+side*57,vy+40],[edge,H*.90]],m);
   for(let k=0;k<6;k++){const t=((k+((reduced?0:clock)*.57*(side<0?1:-1))%1+1)%7)/7,q=t*t;const v=vx+side*58;const x=v+(edge-v)*q;const w=11+q*45;const y=(vy-32)*(1-q)+H*.22*q;rect(side<0?x-w:x,y,w,11+q*38,2,'#214253','#9dd6ce');}
  }
 }
 const t0=(travel%1+1)%1;
 for(let k=8;k>=0;k--){
  const t=((k+t0)/9)**2.7, a=1-t;
  const l=(vx-62)*a,r=(vx+62)*a+W*t,top=(vy-49)*a,bottom=(vy+37)*a+H*t;
  line(l,top,l,bottom,k%2?'#2c5661':'#427479',1+t*6);line(r,top,r,bottom,k%2?'#2c5661':'#427479',1+t*6);
  line(l,bottom,r,bottom,'#203946',1+t*4);
  const war=(r-l)*.15;
  poly([[vx-war,top+2],[vx+war,top+2],[vx+war*.84,top+(3+13*t)],[vx-war*.84,top+(3+13*t)]],k%2?'#7bcdbd':'#cbffdf');
  if(k%3===1){const y=top+(bottom-top)*.58;line(l*.94+vx*.06,y,(l*.94+vx*.06)+9+40*t,y,'#79c3a9',2+t*5);line(r*.94+vx*.06,y,(r*.94+vx*.06)-9-40*t,y,'#6db8a4',2+t*5)}
 }
 for(const nx of [.17,.33,.5,.67,.83])line(vx+(nx-.5)*104,vy+38,W*nx,H,'#2a424e',2)
 line(0,H*.90,vx-62,vy+23,'#ffcb7a',3);line(W,H*.90,vx+62,vy+23,'#ffcb7a',3);
 if(phase.startsWith('landmark')){for(const side of [-1,1])for(let j=0;j<9;j++){const w=36+j*3,x=vx+side*(W*.14+j*2),y=vy-7+j*17;rect(x-w/2,y,w,16,1,'#66868d','#94b1b4');}}
}
function zombie(x,y,size,fade=1){
 cx.save();cx.translate(x,y);cx.scale(size,size);cx.globalAlpha=fade;
 cx.beginPath();cx.ellipse(0,10,31,9,0,0,Math.PI*2);cx.fillStyle='#081b2ccc';cx.fill();
 rect(-24,-24,18,34,5,'#34324e','#182539');rect(6,-24,18,34,5,'#34324e','#182539');
 rect(-29,4,23,10,5,'#1c2c40');rect(6,4,24,10,5,'#1c2c40');
 poly([[-24,-73],[26,-73],[31,-25],[0,-20],[-30,-25]],'#c49851','#23354e',3);
 poly([[-27,-68],[-34,-59],[-46,-35],[-43,-26],[-31,-29],[-14,-59]],'#82c996','#253d4a',2.5);
 poly([[24,-67],[38,-60],[48,-40],[47,-30],[35,-32],[18,-57]],'#82c996','#253d4a',2.5);
 rect(-28,-111,56,44,11,'#91d3a0','#294854');
 poly([[-26,-100],[-27,-116],[22,-118],[29,-108],[14,-103],[-4,-107],[-11,-102]],'#364768');
 rect(-19,-98,13,13,4,'#fffbdc');rect(6,-98,13,13,4,'#fffbdc');disk(-11,-92,2.7,'#26394b');disk(14,-92,2.7,'#26394b');
 rect(-10,-82,21,7,3,'#2a4d52');rect(-4,-82,6,4,1,'#f9f6d9');
 line(-8,-64,9,-64,'#f1db9d',2);line(-12,-55,10,-58,'#6f578f',3);
 cx.restore();
}
function display(){
 const mov=!(reduced||paused), wiggle=mov?Math.sin(travel*4)*1.8:0;
 const turn=mov?nudge*Math.max(0,1-(clock-nudgeAt)/.9):0;
 const vx=W/2+turn*Math.min(125,W*.20), vy=H*.44+wiggle;
 corridor(vx,vy);
 if(isMenu()){const m=reduced?0:clock-railZero;zombie(vx+Math.sin(m*.73)*W*.16,vy+115+Math.abs(Math.sin(m*5))*4,1.48);return}
 if(['chest','chestOpening','supply','supplyDone'].includes(phase)){
  const y=vy+57, open=phase==='chest'?0:phase==='chestOpening'?Math.min(1,age/chestOpenTime):1;
  cx.save();cx.shadowColor='#9ff6af';cx.shadowBlur=25;
  rect(vx-56,y,112,64,9,'#477664','#a1efba');cx.restore();
  if(open>.05)rect(vx-55,y-4,110,12,4,'#cfaa65','#ffe4ac');
  rect(vx-62,y-8-open*44,124,21+open*17,6,'#a37c45','#ffe4ac');
  rect(vx-21,y+20,42,33,6,'#203e3c');
  line(vx-10,y+36,vx+10,y+36,'#baffc0',4);line(vx,y+26,vx,y+46,'#baffc0',4);
 }
 if(['fight','hit'].includes(phase)){
  const arrival=phase==='fight'?(Math.min(1,age/limit)):Math.min(.7,(limit-timer)/limit);
  const s=phase==='hit'?(shot?.size??1.5):(.63+arrival*2.20);
  const y=vy+33+(phase==='hit'?(shot?.y??48):arrival*118);
  const x=vx;
  if(phase==='fight'||age<.29) zombie(x,y+(mov?Math.sin(clock*8)*3:0),s);
  else if(!reduced&&age<.96){
   const t=(age-.29)/.67, colors=['#eec673','#82c4b2','#c9ddaa','#8bad91','#ffdec2'];
   cx.save();cx.globalAlpha=1-t;
   for(let j=0;j<38;j++){
    const angle=j*2.39996, v=(j%8+4)*t*1.8;
    const px=x+Math.cos(angle)*((j%4)*5+v)*s;
    const py=y-((j*31)%109)*s+Math.sin(angle)*v*s+t*t*21;
    cx.translate(px,py);cx.rotate(angle+t*j*.33);cx.fillStyle=colors[j%colors.length];
    const q=(3+j%4)*s*(1-t*.8);
    cx.fillRect(-q/2,-q/2,q,q);cx.rotate(-angle-t*j*.33);cx.translate(-px,-py);
   }
   cx.restore();
  }
 }
 if(phase!=='map'&&phase!=='end'){
  const handY=mov?Math.sin(travel*4)*6:0;
  poly([[0,H],[0,H-28+handY],[106,H-56+handY],[181,H-29+handY],[196,H]],'#163b45','#438b89',3);
  poly([[W,H],[W,H-32-handY],[W-120,H-67-handY],[W-185,H-37-handY],[W-198,H]],'#183f50','#55a49a',3);
 }
 if(shot){const z=Math.min(1,shot.age*3.3),x=W*.84+(vx-W*.84)*z,y=H*.92+(vy-18-H*.92)*z;
  if(z<1){const pic=sprites[shot.id],sz=88-66*z;
   for(let i=1;i<=3;i++)disk(x+i*10,y+i*8,5-i,'#eaffb6');
   if(pic?.complete&&pic.naturalWidth)cx.drawImage(pic,x-sz/2,y-sz/2,sz,sz)
  }else if(shot.age<.7){const q=(shot.age-.30)/.4;for(let i=0;i<8;i++){const a=i*Math.PI/4;disk(vx+Math.cos(a)*q*55,vy-18+Math.sin(a)*q*55,Math.max(0,5-q*4),'#b9ffd5')}}
 }
 const rush=zombieRush();
 if(rush>.08) {
  const size=Math.min(W/66,5.4);
  zombie(W/2,H*.47+96*size,size,.93*rush);
 }
 if(phase==='fight'){line(vx-8,vy+10,vx-3,vy+10,'#caffd9',2);line(vx+3,vy+10,vx+8,vy+10,'#caffd9',2);disk(vx,vy+10,1.7,'#f7ffec')}
 const vign=cx.createRadialGradient(W/2,H*.48,H*.23,W/2,H*.49,W*.59);vign.addColorStop(0,'#06101800');vign.addColorStop(1,'#061018cc');cx.fillStyle=vign;cx.fillRect(0,0,W,H);

}
let last;
function frame(now){
 const dt=last===undefined?0:Math.min(.055,(now-last)/1000);last=now;
 updateIntro(now);
 if(!paused){
  clock+=dt;age+=dt;updateReview();
  if(shot){shot.age+=dt;if(shot.age>.8)shot=null}
  if(phase==='walk'){
   travel+=dt*1.6;timer-=dt;if(timer<=0)encounter()
  }else if(phase==='fight'){
   if(fightCluePending&&age>=.97)clue();
   travel+=dt*.43;timer-=dt;$('distance').value=Math.max(0,timer);
   if(timer<=0){answerEffect(false);if(!loseHeart())walk(1.35,'El zombi te alcanzó. Perdiste un corazón.');}
  }else if(phase==='chestOpening'){
   timer-=dt;if(timer<=0)revealFood();
  }else if(phase==='route'){
   timer-=dt;
   if(timer<=0&&!review){if(hits>=goal)end(true);else walk(.63,'')}
  }else if(phase==='landmarkDone'){
   timer-=dt;if(timer<=0&&!review){landmarkTarget=null;nextEvent()}
  }else if(phase==='hit'){
   travel+=dt*.45;timer-=dt;if(timer<=0&&!review){afterHit()}
  }
 }
 if(impact&&clock-impact.start>=impactDuration[impact.kind])clearImpact();
 updateRail();menuRoar();
 if(viewport.dataset.phase!==phase)viewport.dataset.phase=phase;

 if(!isMenu()||now-lastMenuDraw>=42||lastMenuDraw<0){
  if(!renderWorld())display();
  lastMenuDraw=now;
 }
 requestAnimationFrame(frame)
}
// Ambient sound is enabled by default. The browser may require a trusted input first.
function activateDefaultAudio(event){
 if(!event.isTrusted||!railEnabled||event.target?.closest?.('#menuSound'))return;
 if(railContext?.state!=='running'){
  railZero=clock;nextMenuGrowl=clock+.85;
  for(const track of tracks)silenceTrack(track);
  unlockRail();
 }
 armMusic();
 document.removeEventListener('click',activateDefaultAudio,true);
 document.removeEventListener('keydown',activateDefaultAudio,true);
}
document.addEventListener('click',activateDefaultAudio,true);
document.addEventListener('keydown',activateDefaultAudio,true);
home();armMenu();requestAnimationFrame(frame);

