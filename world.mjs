import {buildStairAir} from './stair-air.mjs?v=gust2';
import {setupWater} from './water-surface.mjs?v=water3';
import * as T from './vendor/three.module.min.js';
import {buildMetro} from './metro.mjs?v=junction-drip1';
import {MeshCanvasRenderer} from './software-world.mjs?v=water4';

export function createWorld(viewport, landmarkLayer){
 let renderer;
 const c=document.createElement('canvas');
 try{
  const context=c.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'low-power'});
  if(context){
   renderer=new T.WebGLRenderer({canvas:c,context,antialias:true,alpha:false,powerPreference:'low-power'});
   renderer.outputColorSpace=T.SRGBColorSpace;
   renderer.toneMapping=T.ACESFilmicToneMapping;
   renderer.toneMappingExposure=1.24;
   renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35));
   c.dataset.engine='webgl';
  }
 }catch{}
 renderer??=new MeshCanvasRenderer();
 const surface=renderer.domElement;
 surface.className='world-canvas';surface.setAttribute('aria-hidden','true');
 viewport.prepend(surface);
 const scene=new T.Scene();
 scene.background=new T.Color('#172a44');scene.fog=new T.FogExp2('#203a55',.029);
 const cam=new T.PerspectiveCamera(57,1,.075,64);
 cam.position.set(0,1.65,0);
 const mat=(color,roughness=.75,metalness=.0)=>new T.MeshStandardMaterial({color,roughness,metalness});
 const glow=(color,intensity=.85)=>new T.MeshStandardMaterial({color,emissive:color,emissiveIntensity:intensity,roughness:.65});
 const M={
  wall:mat('#314660'),panels:mat('#526d79'),upper:mat('#627e8b'),column:mat('#213044',.65,.15),trim:mat('#456279',.43,.34),
  carpet:mat('#1c5d66',.96),floorA:mat('#405565',.83),floorB:mat('#344654',.85),floorC:mat('#4a5964',.76),ceiling:mat('#263651'),
  amber:glow('#ed9c51',.9),aqua:glow('#74e5dd',1.0),ice:glow('#b5f4ff',.9),dim:mat('#18243b'),
  brass:mat('#c99558',.47,.44),gold:mat('#fac076',.51,.23),wood:mat('#865755'),crate:mat('#2d7365'),
  skin:mat('#a7c494',.73),skinLight:mat('#b3d6a2',.7),skinDark:mat('#5d8b76',.77),
  hair:mat('#3d5159',.89),hoodie:mat('#d3a350',.85),cuff:mat('#936444',.85),denim:mat('#4d6570',.91),shoe:mat('#253249',.72),
  eye:mat('#fdf1d1',.57),pupil:mat('#2b3444',.43),mouth:mat('#31484b',.86),cheek:mat('#d09a8c',.8),patch:mat('#f9c66e',.83),
  porcelain:mat('#b2e5e9',.40),silver:mat('#b1d0d6',.34,.60),red:mat('#d47d64',.57),shade:glow('#ffbd79',.45)
 };
 const tileBox=new T.BoxGeometry(1,1,1), ball=new T.SphereGeometry(1,12,8);
 const cylinders=new Map(), toruses=new Map(), rounds=new Map();
 function add(parent,g,m,x,y,z){const o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o}
 function box(parent,w,h,d,x,y,z,m){const o=add(parent,tileBox,m,x,y,z);o.scale.set(w,h,d);return o}
 function ell(parent,x,y,z,w,h,d,m){const o=add(parent,ball,m,x,y,z);o.scale.set(w,h,d);return o}
 function group(parent,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g}
 function cylinder(parent,rt,rb,h,x,y,z,m,n=24){
  const k=[rt,rb,h,n].join(':');if(!cylinders.has(k))cylinders.set(k,new T.CylinderGeometry(rt,rb,h,n));
  return add(parent,cylinders.get(k),m,x,y,z)
 }
 function ring(parent,r,t,x,y,z,m){
  const k=r+':'+t;if(!toruses.has(k))toruses.set(k,new T.TorusGeometry(r,t,8,36));
  return add(parent,toruses.get(k),m,x,y,z)
 }
 function round(parent,w,h,d,r,x,y,z,m){
  const k=[w,h,d,r].join(':');
  if(!rounds.has(k)){
   const xx=w/2-r, yy=h/2-r, rr=r*.55, sh=new T.Shape();
   sh.moveTo(-xx+rr,-yy);sh.lineTo(xx-rr,-yy);sh.quadraticCurveTo(xx,-yy,xx,-yy+rr);
   sh.lineTo(xx,yy-rr);sh.quadraticCurveTo(xx,yy,xx-rr,yy);sh.lineTo(-xx+rr,yy);sh.quadraticCurveTo(-xx,yy,-xx,yy-rr);
   sh.lineTo(-xx,-yy+rr);sh.quadraticCurveTo(-xx,-yy,-xx+rr,-yy);
   const g=new T.ExtrudeGeometry(sh,{depth:Math.max(.01,d-2*r),bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelSegments:2,curveSegments:4,steps:1});
   g.center();rounds.set(k,g)
  }
  return add(parent,rounds.get(k),m,x,y,z)
 }
 function tex(width,height,paint){
  const can=document.createElement('canvas');can.width=width;can.height=height;paint(can.getContext('2d'),width,height);
  const t=new T.CanvasTexture(can);t.colorSpace=T.SRGBColorSpace;return t
 }
 function decal(parent,text,x,y,z,w,h,color='#e4f8dd',background='#1c3d52'){
  const map=tex(384,100,(c,w,h)=>{
   c.fillStyle=background;c.fillRect(0,0,w,h);c.strokeStyle='#739baf';c.lineWidth=4;c.strokeRect(3,3,w-6,h-6);
   c.textAlign='center';c.textBaseline='middle';c.fillStyle=color;c.font='800 39px system-ui';c.fillText(text,w/2,h/2,w*.87)
  });
  const p=new T.MeshBasicMaterial({map});return add(parent,new T.PlaneGeometry(w,h),p,x,y,z)
 }
 const shadowMap=tex(96,96,(p,w,h)=>{const r=p.createRadialGradient(w/2,h/2,2,w/2,h/2,w/2);r.addColorStop(0,'#071020e0');r.addColorStop(.35,'#081020a0');r.addColorStop(1,'#08102000');p.fillStyle=r;p.fillRect(0,0,w,h)});
 function shadow(parent,x,z,w,h){const m=new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false,opacity:.77});const o=add(parent,new T.PlaneGeometry(w,h),m,x,.022,z);o.rotation.x=-Math.PI/2;return o}
 scene.add(new T.HemisphereLight('#d5efff','#686585',2.0));
 const key=new T.DirectionalLight('#ffd8aa',2.25);key.position.set(-3.5,6.2,3.3);scene.add(key);
 const rim=new T.DirectionalLight('#82c8f8',1.7);rim.position.set(5,2,-5);scene.add(rim);
 const guide=new T.PointLight('#79ddfc',6.5,7,2);guide.position.set(.2,2.75,-3);scene.add(guide);

 const water=setupWater(T,renderer,viewport,()=>new MeshCanvasRenderer());
 const metro=buildMetro(scene,{group,box,round,decal,mat,glow,ell,tex,add,T,water,shadow});
 const colorWash=[new T.PointLight('#39e1e9',7,8,2),new T.PointLight('#e753a9',6,9,2),new T.PointLight('#ffc477',7,8,2)];
 for(const [i,l] of colorWash.entries()){l.position.set([-2.12,2.12,0][i],2.57,[-3.3,-7.7,-13][i]);metro.metro.add(l);}


 const zgroup=group(scene);
 const contact=shadow(zgroup,0,.1,1.44,.78);
 contact.position.y=.046;
 // A soft ground silhouette cast away from the nearest ceiling fixture.
 const castMap=tex(112,176,(c,w,h)=>{
  c.filter='blur(3px)';c.fillStyle='#080e1be0';
  const oval=(x,y,rx,ry)=>{c.beginPath();c.ellipse(x*w,y*h,rx*w,ry*h,0,0,Math.PI*2);c.fill()};
  oval(.50,.24,.265,.174);oval(.50,.50,.163,.178);
  oval(.32,.50,.082,.168);oval(.68,.50,.082,.168);
  oval(.40,.75,.081,.153);oval(.60,.75,.081,.153);
  c.filter='none';c.globalCompositeOperation='destination-in';
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#0002');g.addColorStop(.34,'#0009');g.addColorStop(.82,'#000f');g.addColorStop(1,'#0002');
  c.fillStyle=g;c.fillRect(0,0,w,h);
 });
 const castMat=new T.MeshBasicMaterial({map:castMap,transparent:true,opacity:.68,depthWrite:false,toneMapped:false});
 const cast=add(scene,new T.PlaneGeometry(1.45,2.40),castMat,0,.052,0);
 cast.rotation.x=-Math.PI/2;
 const actor=group(zgroup);
 const torso=round(actor,.75,.78,.42,.09,0,1.07,.02,M.hoodie);
 round(actor,.65,.31,.39,.075,0,.70,.022,M.denim);
 round(actor,.37,.22,.08,.035,0,1.04,.255,M.cuff);
 box(actor,.035,.38,.018,0,1.25,.251,M.brass);
 ell(actor,-.08,1.30,.255,.017,.017,.018,M.gold);ell(actor,.083,1.30,.255,.017,.017,.018,M.gold);
 round(actor,.18,.18,.045,.025,-.21,1.19,.248,M.patch);
 const head=group(actor,0,1.78,.09);
 round(head,.90,.76,.67,.135,0,0,0,M.skin);
 for(const side of [-1,1])ell(head,side*.447,-.03,.015,.10,.117,.066,M.skinDark);
 round(head,.91,.22,.70,.075,-.018,.254,-.02,M.hair);
 for(let i=0;i<3;i++){
  const b=round(head,.20,.143,.09,.023,-.23+i*.18,.177+i*.020,.284,M.hair);b.rotation.z=.24-.12*i;
 }
 for(const side of [-1,1]){
  ell(head,side*.170,.028,.357,.077,.103,.038,M.pupil);
  ell(head,side*.170-.007,.017,.380,.041,.059,.023,M.pupil);
  ell(head,side*.170-.015,.065,.390,.018,.019,.011,M.eye);
  const brow=round(head,.157,.038,.055,.011,side*.16,.147,.317,M.hair);brow.rotation.z=side*.14;
  ell(head,side*.21,-.102,.306,.06,.031,.017,M.cheek);
 }
 ell(head,.005,-.055,.348,.065,.058,.061,M.skinLight);
 round(head,.245,.093,.033,.021,-.016,-.155,.314,M.mouth);
 round(head,.061,.04,.019,.006,-.055,-.128,.335,M.eye);
 round(head,.046,.036,.019,.006,.02,-.129,.335,M.eye);
 const arms=[],legs=[];
 for(const side of [-1,1]){
  const arm=group(actor,side*.37,1.28,.03);arms.push(arm);
  round(arm,.22,.30,.24,.044,0,-.12,0,M.hoodie);
  round(arm,.17,.25,.18,.037,0,-.35,.017,M.skin);
  ell(arm,0,-.505,.024,.12,.103,.114,M.skinLight);
  box(arm,.16,.055,.166,0,-.22,.014,M.cuff);
  const leg=group(actor,side*.188,.65,.02);legs.push(leg);
  round(leg,.253,.51,.25,.046,0,-.25,0,M.denim);
  round(leg,.28,.15,.40,.04,0,-.565,.083,M.shoe);
  round(leg,.285,.061,.409,.018,0,-.609,.082,M.trim);
 }

 // Close-up costume accents and a separate impact rig for the opening.
 const seam=mat('#80634a',.92), thread=mat('#f0d091',.83), badge=mat('#48716c',.76);
 const costume=group(actor);
 const hood=cylinder(costume,.27,.35,.15,0,1.49,.05,seam,12);
 hood.scale.z=.81;
 round(costume,.67,.14,.022,.015,0,.873,.241,seam);
 for(const side of [-1,1]){
  const cord=box(costume,.025,.19,.024,side*.125,1.325,.273,thread);cord.rotation.z=side*.07;
  box(costume,.076,.015,.025,side*.15,.916,.262,thread);
 }
 round(costume,.136,.126,.031,.016,.229,1.179,.273,badge);
 for(let i=0;i<3;i++)box(costume,.076-i*.011,.012,.008,.226,1.207-i*.024,.292,thread);
 const charge=group(scene);
 const ringMap=tex(128,128,(c,w,h)=>{
  const g=c.createRadialGradient(64,64,16,64,64,63);
  g.addColorStop(0,'#fff3d800');g.addColorStop(.39,'#ffd99900');g.addColorStop(.51,'#fff4c09c');
  g.addColorStop(.57,'#fff3c5fa');g.addColorStop(.66,'#f2b47163');g.addColorStop(.78,'#7ee7df20');g.addColorStop(1,'#85f7dd00');
  c.fillStyle=g;c.fillRect(0,0,w,h)
 });
 const pulseMat=new T.MeshBasicMaterial({map:ringMap,transparent:true,opacity:.80,depthWrite:false,toneMapped:false});
 const burst=add(charge,new T.PlaneGeometry(1.68,1.68),pulseMat,0,0,0);
 const trailMap=tex(48,48,(c,w,h)=>{
  const g=c.createRadialGradient(24,24,1,24,24,24);g.addColorStop(0,'#fff4d4ee');g.addColorStop(.23,'#ffce8aa0');g.addColorStop(1,'#86f9e000');
  c.fillStyle=g;c.fillRect(0,0,w,h)
 });
 const trailMat=new T.MeshBasicMaterial({map:trailMap,transparent:true,opacity:.69,depthWrite:false,toneMapped:false});
 const trail=Array.from({length:7},()=>add(scene,new T.PlaneGeometry(.25,.25),trailMat,0,0,0));
 const trainKey=new T.PointLight('#a6fff1',0,4.8,2);scene.add(trainKey);
 // Baked light spill keeps the two landings distinct even in the software renderer.
 function landingLight(parent,hot,middle,edge){
  const map=tex(128,128,(p,w,h)=>{
   const a=p.createRadialGradient(w*.5,h*.56,4,w*.5,h*.56,w*.51);
   a.addColorStop(0,hot);a.addColorStop(.60,middle);a.addColorStop(1,edge);
   p.fillStyle=a;p.fillRect(0,0,w,h);
  });
  return add(parent,new T.PlaneGeometry(1.78,2.22),new T.MeshBasicMaterial({map}),0,1.12,-.194)
 }
 const landmarks={};
 const lamps=group(scene);landmarks.lamp=lamps;const lampSpill=landingLight(lamps,'#e9b977','#987955','#20364a');
 // Ceiling-hung industrial pendant: matte spun metal, warm bulb and a protective cage.
 const pivot=group(lamps,0,2.859,.28);
 const pendant=group(pivot,0,-.949,0);
 const iron=mat('#282f37',.52,.24),rimIron=mat('#46545d',.47,.28),cageIron=mat('#293740',.62,.15);
 const bulb=glow('#ffe1a1',1.35),reflector=glow('#e2a569',.24);
 cylinder(lamps,.117,.117,.045,0,2.844,.28,iron,16);
 cylinder(pendant,.019,.019,.72,0,.558,0,iron,12);
 cylinder(pendant,.095,.119,.13,0,.187,0,iron,16);
 const profile=[[.086,.13],[.17,.137],[.29,.091],[.415,-.005],[.50,-.111],[.50,-.130],[.476,-.137],[.455,-.107],[.390,-.024],[.276,.070],[.159,.111],[.086,.108]];
 add(pendant,new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x,y)),28),iron,0,0,0);
 ring(pendant,.486,.017,0,-.126,0,rimIron).rotation.x=Math.PI/2;
 cylinder(pendant,.375,.400,.025,0,-.113,0,reflector,24);
 ell(pendant,0,-.208,0,.106,.142,.106,bulb);
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3,c=Math.cos(a),q=Math.sin(a);
  const curve=new T.CatmullRomCurve3([[.151,-.144],[.149,-.262],[.126,-.360],[.062,-.408],[0,-.418]].map(([r,y])=>new T.Vector3(c*r,y,q*r)));
  add(pendant,new T.TubeGeometry(curve,8,.011,5,false),cageIron,0,0,0);
 }
 ring(pendant,.144,.009,0,-.270,0,cageIron).rotation.x=Math.PI/2;
 const lampLight=new T.PointLight('#ffb76c',4.6,4.1,2);lampLight.position.set(0,-.29,.14);pendant.add(lampLight);
 const stairAir=buildStairAir(scene,{T,group,add,ell,tex,glow});
 stairAir.attachBeam(pendant);
 const windowObj=group(scene);landmarks.window=windowObj;landingLight(windowObj,'#5d9ea9','#3d7387','#20364a');

 round(windowObj,1.50,1.45,.24,.065,0,1.00,0,M.trim);
 round(windowObj,1.29,1.22,.11,.035,0,1.00,.17,M.wood);
 const sky=tex(256,256,(c,w,h)=>{
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#30487d');g.addColorStop(1,'#abc3b8');c.fillStyle=g;c.fillRect(0,0,w,h);
  c.fillStyle='#ffe5ad';c.beginPath();c.arc(183,66,22,0,Math.PI*2);c.fill();c.fillStyle='#5f86a5';c.beginPath();c.moveTo(0,143);c.lineTo(64,93);c.lineTo(145,164);c.lineTo(188,109);c.lineTo(256,159);c.lineTo(256,256);c.lineTo(0,256);c.fill();
  c.fillStyle='#436e83';c.beginPath();c.moveTo(0,226);c.lineTo(117,144);c.lineTo(208,204);c.lineTo(256,164);c.lineTo(256,256);c.lineTo(0,256);c.fill();
 });
 add(windowObj,new T.PlaneGeometry(1.11,1.03),new T.MeshBasicMaterial({map:sky}),0,1,.235);
 box(windowObj,.061,1.12,.075,0,1,.253,M.gold);box(windowObj,1.17,.06,.071,0,.99,.253,M.gold);
 round(windowObj,1.52,.10,.34,.024,0,.435,.155,M.brass);


 const supply=group(scene,0,0,-3.8);shadow(supply,0,.07,1.95,1.36);
 // An actual hollow chest with a hinge at the back. The lid swings away from
 // the player so the lip and lit interior become visible from the platform.
 round(supply,1.33,.24,.92,.06,0,.145,0,M.crate);
 box(supply,1.32,.49,.15,0,.46,-.42,M.crate);
 box(supply,1.32,.49,.15,0,.46,.42,M.crate);
 for(const u of [-1,1]){
  box(supply,.16,.49,.84,u*.58,.46,0,M.crate);
  box(supply,.11,.51,.056,u*.49,.44,.51,M.gold);
  box(supply,.056,.058,.92,u*.628,.70,-.01,M.brass);
 }
 box(supply,1.22,.057,.067,0,.70,.479,M.brass);
 const inner=box(supply,1.10,.035,.73,0,.38,0,M.shade);inner.visible=false;
 const lid=group(supply,0,.73,-.46);
 round(lid,1.43,.22,1.01,.075,0,.10,.46,M.brass);
 for(const u of [-1,1])box(lid,.106,.064,1.02,u*.49,.222,.46,M.gold);
 box(lid,1.37,.053,.078,0,.056,.97,M.gold);
 round(supply,.36,.25,.076,.043,0,.58,.504,M.dim);
 box(supply,.058,.104,.028,0,.591,.551,M.aqua);
 ell(supply,0,.637,.547,.057,.05,.019,M.aqua);
 const supplyLight=new T.PointLight('#ffc777',3.9,4,2);supplyLight.position.set(0,1.02,.25);supply.add(supplyLight);
 const chestButton=viewport.querySelector('#chestButton');

 const projectiles={};
 for(const name of ['plate','fork','knife','cup','spoon']){
  const g=group(scene);projectiles[name]=g;
  if(name==='plate'){
   const p=cylinder(g,.28,.24,.06,0,0,0,M.porcelain);p.rotation.x=Math.PI/2;ring(g,.233,.024,0,0,.04,M.trim);
  }else if(name==='cup'){
   cylinder(g,.17,.13,.25,0,0,0,M.red);cylinder(g,.138,.138,.024,0,.127,0,M.dim);const r=ring(g,.079,.023,.17,.002,0,M.red);r.scale.y=1.28;
  }else{
   round(g,.054,.34,.037,.012,0,-.115,0,M.brass);
   if(name==='spoon')ell(g,0,.143,0,.087,.12,.039,M.silver);
   if(name==='fork'){
    round(g,.157,.077,.043,.014,0,.105,0,M.silver);
    for(let j=0;j<4;j++)round(g,.023,.15,.026,.007,(j-1.5)*.042,.181,0,M.silver)
   }
   if(name==='knife')round(g,.098,.225,.022,.010,-.015,.13,0,M.silver);
  }
 }
 // The whole low-poly character breaks into its costume and skin colours at impact.
 const dissolve=group(scene), shards=[];
 const cubeShard=new T.BoxGeometry(1,1,1), chipShard=new T.OctahedronGeometry(.70);
 for(let j=0;j<57;j++){
  const row=j%19, h=.12+row*.104, a=j*2.399963;
  const radius=h>1.42?.40:h>.68?.30:.22;
  const palette=h>1.42?[M.skin,M.skinLight,M.hair]:h>.68?[M.hoodie,M.gold,M.cuff]:[M.denim,M.trim,M.shoe];
  const piece=add(dissolve,j%3?cubeShard:chipShard,palette[j%3],0,0,0);
  shards.push({piece,x:Math.cos(a)*radius,z:Math.sin(a)*(.19+j%4*.018),h,vx:Math.cos(a)*(.48+j%8*.17),vz:Math.sin(a)*(.66+j%5*.24),vy:.35+(j%11)*.16,spin:a,scale:.064+(j%5)*.019});
 }
 const spark=group(scene), sparkItems=[];
 for(let k=0;k<12;k++){const p=ell(spark,0,0,0,.037,.037,.037,k%3?M.shade:M.aqua);sparkItems.push(p)}
 const vector=new T.Vector3(), focus=new T.Vector3(), from=new T.Vector3(), to=new T.Vector3();
 let oldW=0,oldH=0,lastOrder='',prevTime=-1,pausedFrames=0,junctionStart=null,stairStart=null;
 function projectMarkers(){
  const buttons=[...landmarkLayer.querySelectorAll('[data-item]')];
  const names=buttons.map(b=>b.dataset.item).join(',')+':'+cam.aspect.toFixed(3);
  if(names!==lastOrder){
   lastOrder=names;
   buttons.forEach((b,i)=>{
    const x=(i===0?-1:1)*metro.stairSpread,o=landmarks[b.dataset.item];
    o.position.set(x,1.47,-8.71);o.rotation.y=0;
   })
  }
  buttons.forEach((b,i)=>{
   const x=(i===0?-1:1)*metro.stairSpread;
   vector.set(x,1.05,-5.73).project(cam);
   const pos=vector.x*.5+.5;
   b.style.setProperty('--mx',(Math.max(.23,Math.min(.77,pos))*100).toFixed(2)+'%');
   b.style.setProperty('--mw',Math.min(44,Math.max(10,Math.abs(pos-.5)*176)).toFixed(2)+'%');
   b.style.setProperty('--my',((.5-vector.y*.5)*100).toFixed(2)+'%');
  })
 }
 let lost=false;
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true;viewport.classList.remove('render3d')});
 surface.addEventListener('webglcontextrestored',()=>{lost=false;oldW=0});
 return {
  render(s){
   if(lost)return false;
   const w=viewport.clientWidth,h=viewport.clientHeight;
   if(w<=1||h<=1)return false;
   if(w!==oldW||h!==oldH){oldW=w;oldH=h;renderer.setSize(w,h,false);cam.aspect=w/h;cam.fov=cam.aspect<.68?68:55;cam.updateProjectionMatrix();pausedFrames=0}
   if(s.paused&&prevTime===s.clock&&viewport.classList.contains('render3d')&&++pausedFrames>2)return true;
   pausedFrames=0;prevTime=s.clock;
   const motion=!(s.reduced||s.paused);
   const cine=s.opening;
   const bob=!s.reduced?Math.sin(s.travel*4.2):0;
   const turn=(!s.reduced?s.turn:0);
   const landmark=s.phase==='landmark'||s.phase==='landmarkDone';
   const route=s.phase==='route', junction=s.phase==='gate'||s.phase==='map'||route;
   const f=route&&!s.reduced?Math.min(1,s.age/1.05):0;
   const dir=s.direction==='left'?-1:s.direction==='right'?1:0;
   const back=s.direction==='back'?-1:1;
   const climb=s.phase==='landmarkDone'&&!s.reduced?Math.min(1,s.age/1.15):0;
   const stairDir=s.stairSide??0;
   cam.position.set(junction?dir*f*1.18:landmark?stairDir*climb*.54:turn*.35,
    1.64+(landmark?climb*.35:bob*.045),junction?-f*3.9*back:landmark?-climb*1.82:0);
   focus.set(junction?dir*f*2.0:landmark?stairDir*climb*.80:turn*2.0,landmark?1.95+climb*.40:1.62+bob*.019,-8);
   cam.lookAt(focus);cam.updateMatrixWorld();
   metro.metro.visible=!junction&&!landmark;
   metro.concourse.visible=junction;
   if(junction&&junctionStart===null)junctionStart=s.clock;
   if(!junction)junctionStart=null;
   const junctionTime=junction?Math.max(0,s.clock-junctionStart):0;
   const leak=junction?metro.updateDrips(junctionTime,s.reduced):'idle';
   if(viewport.dataset.leak!==leak)viewport.dataset.leak=leak;
   const ratOn=junction&&metro.updateJunction(junctionTime,s.reduced);
   if(viewport.dataset.rat!==(ratOn?'running':'hidden'))viewport.dataset.rat=ratOn?'running':'hidden';
   metro.stairs.visible=landmark;
   if(metro.metro.visible)metro.update(s.travel,s.reduced?0:s.railTime,cine?{time:s.clock,reduced:s.reduced}:null);
   lamps.visible=windowObj.visible=landmark;
   if(landmark&&stairStart===null)stairStart=s.clock;
   if(!landmark)stairStart=null;
   const stairTime=landmark?s.clock-stairStart:0;
   const swing=s.reduced?0:.117*Math.sin(stairTime*2.65)+.024*Math.sin(stairTime*4.45);
   pivot.rotation.z=swing;pivot.rotation.x=.40*swing;
   // The warm wall light shifts with the moving fixture in both renderers.
   lampSpill.position.x=swing*.92;
   const lifted=stairAir.update(landmark,stairTime,lamps.position.x,s.reduced);
   if(viewport.dataset.draft!==(lifted?'paper':'still'))viewport.dataset.draft=lifted?'paper':'still';
   supply.visible=['chest','chestOpening','supply','supplyDone'].includes(s.phase);
   if(supply.visible){
    const k=s.phase==='chest'?0:s.phase==='chestOpening'?Math.min(1,s.age/.56):1;
    lid.rotation.x=-1.92*(1-(1-k)**3);
    inner.visible=k>.18;
    supplyLight.intensity=1.2+k*4.6;
    if(s.phase==='chest'){
     vector.set(0,.57,supply.position.z+.18).project(cam);
     chestButton.style.setProperty('--chest-x',((vector.x*.5+.5)*100).toFixed(2)+'%');
     chestButton.style.setProperty('--chest-y',((.5-vector.y*.5)*100).toFixed(2)+'%');
    }
   }
   const attract=s.phase==='attract',fight=s.phase==='fight', hit=s.phase==='hit';
   const rush=s.zombieRush||0;
   zgroup.visible=attract||fight||(hit&&s.age<.29)||rush>.01;
   const advance=fight?s.advance:s.shot?.approach??.3;
   const zo=attract?-5.5+.55*Math.cos(s.clock*.65):-9.2+5.95*advance;
   const zx=attract?Math.sin(s.clock*.73)*1.44:hit?(s.shot?.targetX??0):Math.sin(s.clock*1.75)*.14;
   zgroup.position.set(zx,0,zo);
   const foot=s.clock*(attract?6:2.75+advance*2.1);
   const stride=motion&&(fight||attract);
   zgroup.scale.setScalar(1.10);
   actor.position.y=stride?Math.abs(Math.sin(foot))*.05:0;
   actor.position.z=hit&&cine&&!s.reduced?Math.sin(Math.min(1,s.age/.29)*Math.PI/2)*-.25:0;
   actor.rotation.x=hit&&cine&&!s.reduced?Math.min(.27,s.age*.92):0;
   actor.rotation.y=attract?Math.cos(s.clock*.73)*.91:Math.sin(foot*.43)*.10;
   actor.rotation.z=hit?-.31*Math.min(1,s.age*3):Math.sin(foot)*.045;
   head.rotation.z=Math.sin(s.clock*1.35)*.065;
   legs.forEach((o,i)=>o.rotation.x=stride?Math.sin(foot+i*Math.PI)*.36:0);
   arms.forEach((o,i)=>{o.rotation.x=stride?-.42+Math.sin(foot+i*Math.PI)*.29:-.23;o.rotation.z=i?.18:-.18});
   if(rush>0){
    zgroup.position.set(T.MathUtils.lerp(zx,cam.position.x,rush),
     rush*(cam.position.y-1.78*1.1+.018),T.MathUtils.lerp(zo,-1.16,rush));
    actor.position.y*=1-rush;
    actor.rotation.set(-.11*rush,actor.rotation.y*(1-rush),-.065*rush);
    head.rotation.z-=.058*rush;
    arms.forEach((arm,i)=>{arm.rotation.x-=1.02*rush;arm.rotation.z+=(i?1:-1)*.13*rush});
   }
   cast.visible=metro.metro.visible&&zgroup.visible&&rush<.70;
   if(cast.visible){
    const bay=5.6, offset=((s.travel*2.85)%bay+bay)%bay-.73;
    const u=(zgroup.position.z-offset)/bay, near=offset+Math.round(u)*bay;
    // Near the midpoint use a short, weaker cast rather than snapping a long shadow.
    const shade=Math.max(0,1-1.8*Math.abs(u-Math.round(u)));
    const toward=zgroup.position.z-near;
    const side=zgroup.position.x-.36;
    const dx=side*.71, dz=toward*.68;
    const len=Math.min(1.65,Math.hypot(dx,dz));
    cast.scale.y=.36+len*.47;
    cast.rotation.z=Math.atan2(dx,-dz);
    cast.position.set(zgroup.position.x+dx*.42,.052,zgroup.position.z+dz*.42);
    castMat.opacity=(.31+.37*shade)*(1-rush);
   }
   costume.visible=!!cine;
   trainKey.intensity=cine&&!junction&&!landmark?(s.reduced?3:2.0+2.5*Math.pow(Math.max(0,Math.cos(s.railTime*5.5/2.2*Math.PI*2)),4)):0;
   trainKey.position.set(-2.45,1.50,Math.max(-9.0,zo+.45));
   const hitTime=s.shot?.age??-1;
   charge.visible=!!cine&&!s.reduced&&hitTime>=.285&&hitTime<.67;
   if(charge.visible){
    const u=(hitTime-.285)/.385;
    charge.position.set(zx,1.42,zo+.61);
    burst.quaternion.copy(cam.quaternion);burst.scale.setScalar(.26+1.10*(1-(1-u)**2));
    pulseMat.opacity=.87*(1-u)**1.47;
   }
   for(const [i,p] of trail.entries()){
    const offset=hitTime-i*.020;
    p.visible=!!cine&&!s.reduced&&offset>.012&&offset<.285&&hitTime<.34;
    if(p.visible){
     const k=Math.min(1,offset*3.35);
     from.set(cam.aspect*.26,-.28,-.75).applyMatrix4(cam.matrixWorld);
     to.set(zx,1.35,zo+.12);
     p.position.lerpVectors(from,to,k);p.position.y+=Math.sin(k*Math.PI)*.19;
     p.quaternion.copy(cam.quaternion);p.scale.setScalar(1.05-i*.102);
    }
   }
   guide.position.z=-3;guide.color.set(landmark?'#ffc890':supply.visible?'#83ffd6':'#8bdfff');
   dissolve.visible=hit&&!s.reduced&&s.age>=.29&&s.age<.97;
   if(dissolve.visible){
    const t=(s.age-.29)/.68;
    dissolve.position.copy(zgroup.position);
    for(const q of shards){
     q.piece.position.set(q.x+t*q.vx,Math.max(.035,q.h+t*q.vy-t*t*1.29),q.z+t*q.vz);
     q.piece.scale.setScalar(q.scale*Math.min(1,(1-t)*2.35));
     q.piece.rotation.set(q.spin+t*7,q.spin+t*5,-q.spin+t*4.2);
    }
   }
   for(const o of Object.values(projectiles))o.visible=false;
   spark.visible=Boolean(!s.reduced&&s.shot&&s.shot.age<.79&&s.shot.age>.29);
   if(s.shot){
    const p=projectiles[s.shot.id], e=Math.min(1,s.shot.age*3.35);
    if(p&&e<1){from.set(cam.aspect*.26,-.28,-.75).applyMatrix4(cam.matrixWorld);
     to.set(zgroup.position.x,1.35,zo+.12);
     p.position.lerpVectors(from,to,e);p.position.y+=Math.sin(e*Math.PI)*.19;
     p.rotation.set(e*6.0,e*4.5,e*5.7);p.scale.setScalar(.65+e*.38);p.visible=true}
    if(spark.visible){
      const a=(s.shot.age-.29)/.50;spark.position.set(cine?zx:.02,1.40,zo+.3);
      for(let k=0;k<sparkItems.length;k++){
       const ang=k*Math.PI*.75, q=(.14+a*.88)*(k%3===0?1:.63);
       sparkItems[k].position.set(Math.cos(ang)*q,Math.sin(ang)*q+.24*a,-(k%3)*a*.16);
       sparkItems[k].scale.setScalar(Math.max(.007,(1-a)*.057))
      }
    }
   }
   if(landmark)projectMarkers();
   water.render(scene,cam,s.clock,s.reduced,metro.concourse.visible);
   renderer.render(scene,cam,s.phase);
   if(!viewport.classList.contains('render3d'))viewport.classList.add('render3d');
   return true;
  }
 }
}

