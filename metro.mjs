import {buildOpeningStage,makeStationCladding} from './opening-stage.mjs?v=column-width1';
import {platformArt} from './platform-art.mjs?v=column-width1';
// Shared geometry for the WebGL and software paths. All distances are in world units.
export function buildMetro(scene,{group,box,round,decal,mat,glow,ell,tex,add,T,water,shadow}){
 const C={
  ground:mat('#456477'),stone:mat('#86a6a9'),stoneDark:mat('#517082'),dark:mat('#183448'),roof:mat('#273950'),
  blue:mat('#30727e'),cream:mat('#e0c18d'),edge:mat('#ffcf74'),track:mat('#233945'),steel:mat('#799aa2'),
  cool:glow('#bff4f2',.48),warm:glow('#ffd68a',.52),night:mat('#173449'),glass:mat('#1d566e',.29,.28),
  rose:mat('#a74469',.37,.26),mint:mat('#237e87',.37,.26),ink:mat('#233f52'),coral:mat('#f29569'),paper:mat('#fbdfb1')
 };
 const metro=group(scene), concourse=group(scene), stairs=group(scene);
 const modules=[], length=5.6;
 const opening=buildOpeningStage(metro,{T,tex,add,group});
 // A tuft of old silk supported by the top and outside edges, not screen-fixed.
 const webTexture=tex(192,176,(c,w,h)=>{
  const hub=[.20,.20];
  const anchors=[[.95,.055],[.94,.26],[.82,.50],[.66,.70],[.43,.89],[.22,.96],[.045,.98]];
  const stroke=(points,tint,weight,curve=false)=>{
   c.beginPath();c.strokeStyle=tint;c.lineWidth=weight;
   c.moveTo(points[0][0]*w,points[0][1]*h);
   for(let i=1;i<points.length;i++){
    const [x,y]=points[i];
    if(curve){
     const [a,b]=points[i-1];
     c.quadraticCurveTo(((a+x)/2*.91+hub[0]*.09)*w,((b+y)/2*.91+hub[1]*.09)*h,x*w,y*h);
    }else c.lineTo(x*w,y*h);
   }
   c.stroke();
  };
  for(const [i,a] of anchors.entries())stroke([hub,a],i%2?'#bbcccfab':'#e3e9ddc3',1.5+i%2*.32);
  for(let r=1;r<=5;r++){
   const points=anchors.map(([x,y],i)=>{
    const k=r*.155+.049+.021*Math.sin(i*2.33+r);
    return [hub[0]+k*(x-hub[0]),hub[1]+k*(y-hub[1])];
   });
   stroke(r===5?points.slice(1,6):points,r===1?'#f0ecd5bd':'#cadad3ad',1.25+r*.064,true);
  }
  stroke([[.018,.060],hub,[.25,.018]],'#e5e4c4cd',1.62);
  stroke([[.95,.055],[.74,.071],[.52,.078]],'#cbdad39e',1.4,true);
  stroke([[.045,.98],[.039,.78],[.068,.62]],'#a5b7bf82',1.45,true);
 });
 const webMat=new T.MeshBasicMaterial({map:webTexture,transparent:true,opacity:.82,depthWrite:false,side:T.DoubleSide,toneMapped:false});
 const webPlane=new T.PlaneGeometry(1,1);
 function cornerWeb(parent,side,x,y,z,w,h,yaw=.20){
  const web=add(parent,webPlane,webMat,side*x,y,z);
  web.scale.set(-side*w,h,1);
  web.rotation.y=side*yaw;
  return web;
 }

 const platformEdgeX=2.19;
 const {platformColumn,cladPost,wallBand,stairCap}=makeStationCladding({T,group,box,add,mat,tex});
 const set=platformArt(metro,{T,tex,add,box,group,decal,mat,glow,water});
 for(let k=0;k<7;k++){
  const g=group(metro);modules.push(g);
  box(g,4.82,.24,length,0,-.13,0,C.stoneDark);
  box(g,10.6,.19,length,0,3.85,0,C.roof);
  for(let j=0;j<3;j++){
   const z=(j-1)*length/3;
   box(g,1.43,.035,1.82,0,-.008,z,k%3===1?C.stone:C.ground);
   for(const side of [-1,1]){
    box(g,1.27,.04,1.82,side*1.38,-.008,z,C.stoneDark);
    box(g,.37,.05,1.82,side*platformEdgeX,-.005,z,C.edge);
    for(let q=0;q<3;q++)box(g,.20,.017,.031,side*platformEdgeX,.031,z+(q-1)*.45,C.cream);
    box(g,2.8,.13,.094,side*3.85,-.26,z,C.track);
   }
  }
  for(const side of [-1,1]){
   box(g,3.18,.19,length,side*4.0,-.45,0,C.dark);
   for(const x of [3.18,4.06])box(g,.065,.08,length,side*x,-.25,0,C.steel);
   box(g,.22,4.2,length,side*5.27,1.66,0,C.blue);
   box(g,.12,1.32,length-.15,side*5.12,1.55,0,C.stone);
   const z=-length/2+.28;
   platformColumn(g,side*platformEdgeX,z,set.wallMaterial);
   if((k===1||k===4)&&side===-1)cornerWeb(g,side,1.96,3.34,z+.27,.82,.59);
   if((k===2||k===5)&&side===1)cornerWeb(g,side,1.98,3.41,z+.24,.69,.53);

   box(g,.56,.075,2.37,side*1.96,3.64,.45,C.cool);
  }
  box(g,10.62,.23,.31,0,3.68,-length/2+.28,C.dark);
  box(g,2.77,.11,.72,0,3.55,.27,C.blue);
  box(g,2.50,.05,.51,0,3.47,.27,k%3===1?C.warm:C.cool);
  if(k%3===0){
   box(g,2.05,.41,.14,0,2.98,-1.40,C.ink);
   decal(g,k===0?'M · ANDÉN 01':'M · LÍNEA D',0,2.98,-1.316,1.99,.40,'#ffe2a6','#19384c');
  }
  set.decorate(g,k,length);
 }
 const trainGlass=[['#63dce2','#233d64','#bf637d'],['#90ecc4','#234556','#584b78']].map(([cool,back,seat])=>{
  const map=tex(148,74,(p,w,h)=>{
   const lit=p.createLinearGradient(0,0,0,h);
   lit.addColorStop(0,cool);lit.addColorStop(.21,'#3a6884');lit.addColorStop(.72,back);lit.addColorStop(1,'#1a233d');
   p.fillStyle=lit;p.fillRect(0,0,w,h);
   p.fillStyle='#1a2c4d';p.fillRect(0,19,w,4);p.fillRect(0,48,w,15);
   p.fillStyle=seat;p.fillRect(6,37,w-12,20);p.fillStyle='#638e9d';p.fillRect(13,42,w-24,2);
   p.strokeStyle=cool+'9b';p.lineWidth=2;
   for(const x of [20,122]){p.beginPath();p.moveTo(x,3);p.lineTo(x+8,h);p.stroke()}
   p.fillStyle='#defbf25c';p.fillRect(0,0,w,4);
   p.fillStyle='#102a4d45';p.fillRect(0,0,w,h);
  });
  return new T.MeshBasicMaterial({map,toneMapped:false});
 });
 const shells=[['#6b3e58','#9a5167','#c17d82'],['#245367','#357d8a','#67a4a6']].map(([dark,mid,high],idx)=>{
  const map=tex(544,160,(p,w,h)=>{
   let seed=471+idx*35;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
   const g=p.createLinearGradient(0,0,0,h);
   g.addColorStop(0,dark);g.addColorStop(.18,high);g.addColorStop(.33,mid);g.addColorStop(.69,mid);g.addColorStop(1,dark);
   p.fillStyle=g;p.fillRect(0,0,w,h);
   for(let j=0;j<1850;j++){
    p.fillStyle=j%3?'#c3dff417':'#1924312d';p.fillRect(rand()*w,rand()*h,12+rand()*140,.32+rand()*.53);
   }
   for(let y of [5,11,h-11,h-6]){
    p.fillStyle='#182535a8';p.fillRect(0,y,w,1.5);p.fillStyle='#ddddd967';p.fillRect(0,y+2,w,.75);
   }
   for(const x of [5,115,177,365,427,539]){
    p.fillStyle='#0e202dce';p.fillRect(x,6,2.6,h-12);p.fillStyle='#c7cbce71';p.fillRect(x+3,9,1.3,h-18);
    if(x===115||x===365){p.fillStyle='#e6d9b68a';p.fillRect(x+11,h*.52,3,14);p.fillStyle='#161c26';p.fillRect(x+14,h*.52,2,14)}
   }
   for(let x=12;x<w-8;x+=20)for(const y of [14,h-14]){
    p.fillStyle='#243249bf';p.beginPath();p.arc(x,y,1.8,0,Math.PI*2);p.fill();p.fillStyle='#f4dcbc8a';p.fillRect(x-1,y-1,1.5,.9);
   }
   for(let j=0;j<55;j++){p.fillStyle=j%2?'#fbe5c736':'#222535a0';p.fillRect(rand()*w,h*.69+rand()*h*.24,rand()*15+1,rand()*2+.2)}
   p.fillStyle='#152a3eeb';p.fillRect(w*.52,h*.46,w*.115,h*.22);p.fillStyle='#f6e3b2';p.textAlign='center';p.font='700 21px system-ui';p.fillText(idx?'D-028':'D-014',w*.576,h*.617);
  });
  return new T.MeshStandardMaterial({map,roughness:.42,metalness:.22});
 });
 const lampHalo=tex(92,92,(p,w,h)=>{
  const g=p.createRadialGradient(w/2,h/2,1,w/2,h/2,w/2);
  g.addColorStop(0,'#ffecbaaa');g.addColorStop(.22,'#ffd78a66');g.addColorStop(.53,'#ecaa5122');g.addColorStop(1,'#b47e3200');
  p.fillStyle=g;p.fillRect(0,0,w,h)
 });
 const headBloom=new T.MeshBasicMaterial({map:lampHalo,transparent:true,opacity:.84,depthWrite:false,toneMapped:false});
 const trainCab=tex(420,205,(c,w,h)=>{
  const gradient=c.createLinearGradient(0,0,0,h);
  gradient.addColorStop(0,'#284665');gradient.addColorStop(.28,'#1b334b');gradient.addColorStop(.78,'#12243a');gradient.addColorStop(1,'#0a182b');
  c.fillStyle=gradient;c.fillRect(0,0,w,h);
  c.fillStyle='#537c9d40';c.beginPath();c.moveTo(w*.18,0);c.lineTo(w*.52,0);c.lineTo(w*.25,h);c.lineTo(0,h);c.fill();
  c.fillStyle='#8ce8de3f';c.fillRect(0,h*.073,w,h*.025);c.fillRect(w*.18,h*.86,w*.59,h*.058);
  c.fillStyle='#0d1928';c.fillRect(w*.54,0,w*.045,h);
  c.strokeStyle='#0a1828';c.lineWidth=5;c.beginPath();c.moveTo(w*.44,h*.88);c.lineTo(w*.32,h*.47);c.moveTo(w*.87,h*.89);c.lineTo(w*.73,h*.50);c.stroke();
  for(let i=0;i<12;i++){c.fillStyle=i%3?'#87b7bc7a':'#ffc395dc';c.fillRect(w*.25+i*12,h*.87,3,3)}
 });
 const trainCabMat=new T.MeshBasicMaterial({map:trainCab,toneMapped:false});
 const cabDisplay=tex(272,69,(c,w,h)=>{
  c.fillStyle='#17272b';c.fillRect(0,0,w,h);c.fillStyle='#f1ba60';c.font='900 37px monospace';c.textAlign='center';c.fillText('D · ÚLTIMO',w/2,47);
  c.fillStyle='#25343e5d';for(let y=0;y<h;y+=4)c.fillRect(0,y,w,1)
 });
 const cabDisplayMat=new T.MeshBasicMaterial({map:cabDisplay,toneMapped:false});
 const trains=[], cabKits=[];
 for(const side of [-1,1]){
  const running=group(metro,side*3.69,-.20,0);trains.push(running);
  const body=side<0?C.rose:C.mint;
  for(let car=0;car<4;car++){
   const g=group(running,0,0,-car*6.65);
   round(g,1.95,2.42,6.45,.12,0,1.29,0,body);
   box(g,1.87,.16,6.22,0,2.56,0,C.cream);
   box(g,1.66,.27,6.17,0,.26,0,C.dark);
   for(const face of [-1,1]){
    box(g,.036,.105,6.03,face*.98,.82,0,C.cream);
    const skin=add(g,new T.PlaneGeometry(6.28,.74),shells[side<0?0:1],face*1.003,1.16,0);
    skin.rotation.y=face*Math.PI/2;

    for(const z of [-2.2,0,2.2]){
     box(g,.039,.91,1.50,face*.979,1.75,z,C.ink);
     box(g,.048,.61,1.25,face*.997,1.81,z,C.glass);
     const pane=add(g,new T.PlaneGeometry(1.17,.53),trainGlass[side<0?0:1],face*1.024,1.80,z);pane.rotation.y=face*Math.PI/2;
     box(g,.049,.085,1.24,face*1.004,2.02,z,C.cool);
     box(g,.052,.63,.039,face*1.031,1.81,z,C.steel);
    }
    for(const z of [-1.1,1.1]) box(g,.045,1.69,.04,face*.999,1.26,z,C.steel);
   }
   if(car===0||car===3){
    const z=car===0?3.23:-3.23;
    box(g,1.54,.78,.06,0,1.78,z,C.ink);
    box(g,1.30,.53,.07,0,1.82,z*1.008,C.glass);
    for(const x of [-.65,.65])box(g,.30,.23,.07,x,.74,z*1.012,car===0?C.warm:C.coral);
    if(car===0)for(const x of [-.65,.65])add(g,new T.PlaneGeometry(.87,.87),headBloom,x,.74,z+.074);
    // Cab accents layered on both exposed ends; the prologue starts with one
    // train already departing, so its rear should still have a readable face.
    const cab=group(g,0,0,z+(car===0?.083:-.083)); if(car===3)cab.rotation.y=Math.PI;
    cabKits.push(cab);cab.visible=false;
    round(cab,1.49,.68,.074,.032,0,1.83,.016,C.ink);
    add(cab,new T.PlaneGeometry(1.36,.51),trainCabMat,0,1.844,.061);
    box(cab,1.07,.22,.064,0,2.259,.027,C.ink);
    add(cab,new T.PlaneGeometry(.96,.184),cabDisplayMat,0,2.262,.064);
    box(cab,1.67,.051,.042,0,1.11,.042,C.cream);
    box(cab,1.46,.190,.064,0,.453,.030,C.dark);
    for(const x of [-.65,.65]){
     round(cab,.37,.23,.067,.025,x,.745,.031,C.ink);
     round(cab,.238,.101,.045,.015,x,.763,.076,car===0?C.warm:C.coral);
     box(cab,.187,.021,.028,x,.724,.082,C.steel);
    }
    for(let v=-2;v<=2;v++)box(cab,.096,.031,.049,v*.15,.466,.069,C.ink);

   }
  }
 }
 // Window light is baked as soft pools so it also appears in the software renderer.
 const spills=[];
 const floorGlow=tex(88,48,(ctx,w,h)=>{
  ctx.save();ctx.scale(w/h,1);
  const r=ctx.createRadialGradient(h*.53,h*.5,2,h*.53,h*.5,h*.5);
  r.addColorStop(0,'#b8ffeeeb');r.addColorStop(.41,'#83e5df8e');r.addColorStop(1,'#54c0b200');
  ctx.fillStyle=r;ctx.fillRect(0,0,h,h);ctx.restore();
 });
 const lightPlane=new T.PlaneGeometry(2.06,1.65);
 const lightMaterial=new T.MeshBasicMaterial({map:floorGlow,transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
 for(const [i,side] of [-1,1].entries()){
  for(let car=0;car<4;car++)for(const dz of [-2.20,0,2.20]){
   const o=add(metro,lightPlane,lightMaterial,side*1.24,.027,0);
   o.rotation.x=-Math.PI/2;
   spills.push({o,i,dz:dz-car*6.65});
  }
 }
 // Three genuine open passages; reverse travel is back down the arrival platform.
 const hub=group(concourse,0,0,-7.65), spread=1.80;
 box(concourse,6.5,.19,19,0,-.10,-6.7,C.ground);
 box(concourse,6.7,.17,19,0,4.20,-6.7,C.roof);
 for(const side of [-1,1]){
  box(concourse,.30,4.2,11,side*3.20,2.09,-3.35,C.blue);
  wallBand(concourse,9.84,1.88,side*3.047,1.44,-3.20,-side*Math.PI/2);
  box(concourse,.32,.44,9.8,side*3.09,.22,-3.18,C.stone);
  box(concourse,.25,.09,9.7,side*3.06,2.51,-3.18,C.edge);
 }
 box(hub,6.4,1,.55,0,3.63,0,C.blue);
 decal(hub,'M · CONEXIONES',0,3.56,.306,2.55,.38,'#ffe6a7','#18364b');
 for(let i=-1;i<=1;i++){
  const path=group(hub,i*spread,0,0);
  // The left and right passage floors and walls turn outward behind the entrances.
  const hall=group(path,0,0,-.45);hall.rotation.y=-i*.25;
  box(hall,1.42,.055,6.1,0,.005,-3,C.stone);
  for(const side of [-1,1]){
   box(hall,.13,3.07,6.1,side*.76,1.52,-3,C.blue);
   wallBand(hall,5.90,1.43,side*.692,1.43,-3,-side*Math.PI/2);
   box(hall,.08,.066,6.1,side*.69,.81,-3,C.steel);
  }
  for(let j=0;j<3;j++)box(hall,1.17,.06,.40,0,2.96,-.65-j*2.34,i===0?C.cool:C.warm);
  box(hall,1.54,3.1,.18,0,1.52,-6.03,C.night);
  for(const side of [-1,1])cladPost(path,side*.81,1.56,.014,.255,3.15,.60);
  box(path,1.77,.34,.6,0,3.04,.018,C.ink);
  decal(path,['‹','↑','›'][i+1],0,3.03,.325,.73,.31,'#ffdf92','#17364e');
  box(path,1.63,.06,.31,0,.031,.13,C.edge);
 }
 for(const x of [-2.74,-.9,.9,2.74])cladPost(hub,x,1.53,.08,.375,3.1,.55);
 cornerWeb(hub,-1,2.75,3.72,.37,.87,.67,.25);
 cornerWeb(hub,1,2.80,3.58,.43,.63,.46,.35);


 const junctionEffects=set.junctionEffects(concourse);
 const rat=group(concourse);
 const fur=mat('#655b61',.86),headFur=mat('#776973',.80),feetMat=mat('#af818e',.86),nose=mat('#322937',.72);
 const eyeDot=mat('#201c29',.44), glint=glow('#cab8b5',.21);
 shadow(rat,0,0,.74,.39);
 const ratBody=group(rat);
 ell(ratBody,0,.157,-.035,.139,.142,.252,fur);
 ell(ratBody,0,.146,.194,.112,.101,.119,headFur);
 ell(ratBody,0,.109,.281,.069,.059,.101,headFur);
 ell(ratBody,0,.103,.355,.031,.031,.029,nose);
 for(const side of [-1,1]){
  const ear=ell(ratBody,side*.090,.238,.155,.045,.055,.023,fur);ear.rotation.z=-side*.25;
  const inner=ell(ratBody,side*.091,.240,.173,.030,.041,.011,feetMat);inner.rotation.z=-side*.25;
  ell(ratBody,side*.080,.166,.269,.021,.025,.018,eyeDot);
  ell(ratBody,side*.086,.173,.279,.007,.008,.007,glint);
 }
 const paws=[];
 for(const side of [-1,1])for(const z of [-.174,.127])paws.push(ell(ratBody,side*.102,.037,z,.036,.028,.063,feetMat));
 const tailRoot=group(ratBody,0,.115,-.226);
 const tailShape=[[0,0,0],[.035,-.066,-.095],[.085,-.066,-.226],[.065,-.055,-.386],[.011,-.054,-.475]];
 const tailCurve=new T.CatmullRomCurve3(tailShape.map(p=>new T.Vector3(...p)));
 const tailGeometry=new T.TubeGeometry(tailCurve,14,.021,5,false);
 const tailPos=tailGeometry.attributes.position;
 for(let ring=0;ring<=14;ring++){
  const f=ring/14,anchor=tailCurve.getPointAt(f),width=1-.80*f;
  for(let j=0;j<=5;j++){
   const k=ring*6+j;
   tailPos.setXYZ(k,anchor.x+(tailPos.getX(k)-anchor.x)*width,anchor.y+(tailPos.getY(k)-anchor.y)*width,anchor.z+(tailPos.getZ(k)-anchor.z)*width);
  }
 }
 tailGeometry.computeVertexNormals();add(tailRoot,tailGeometry,feetMat,0,0,0);
 rat.visible=false;
 function updateJunction(time,reduced){
  junctionEffects(time,reduced);
  // Decorative only: its side is unrelated to the correct map answer.
  const f=(time-1.15)/1.65;
  rat.visible=!reduced&&f>=0&&f<=1;
  if(!rat.visible)return false;
  const x=-3.04+6.08*f,z=-4.38+.54*Math.sin(Math.PI*f)+.12*f;
  rat.position.set(x,.012,z);
  rat.rotation.y=Math.PI*.5-.19*Math.cos(f*Math.PI);
  const stride=time*36;
  ratBody.position.y=Math.abs(Math.sin(stride))*.037;
  ratBody.rotation.x=Math.sin(stride)*.083;tailRoot.rotation.y=Math.sin(stride*.49)*.31;
  for(let i=0;i<paws.length;i++)paws[i].rotation.x=Math.sin(stride+i*Math.PI*.5)*.57;
  return true;
 }

 const stairBays=[], stairSpread=1.18;
 cornerWeb(stairs,-1,1.97,3.91,-6.75,.83,.70,.37);
 cornerWeb(stairs,1,2.00,3.49,-6.02,.63,.50,.42);

 box(stairs,5.3,.19,13,0,-.112,-3.7,C.stoneDark);
 box(stairs,5.4,.18,10,0,4.45,-3.8,C.roof);
 box(stairs,.20,4.5,6.7,0,2.19,-6.68,C.blue);
 for(const s of [-1,1]){
  box(stairs,.16,4.43,12,s*2.35,2.2,-4.8,C.blue);
  wallBand(stairs,10.65,2.05,s*2.265,1.32,-4.98,-s*Math.PI/2);
  wallBand(stairs,6.60,2.05,s*.104,1.34,-6.68,s*Math.PI/2);
  box(stairs,.12,.11,8,s*2.25,2.75,-4.38,C.steel);
  const bay=group(stairs,s*stairSpread,0,-4.44);stairBays.push(bay);
  box(bay,1.82,.07,1.4,0,.023,.55,C.ground);
  box(bay,1.74,.04,.19,0,.066,.17,C.edge);
  for(let i=0;i<9;i++){
   const top=(i+1)*.159,z=-.27-i*.385;
   box(bay,1.81,top,.415,0,top/2,z,C.stone);
   stairCap(bay,1.78,0,top+.004,z-.018);
   box(bay,1.80,.042,.056,0,top+.016,z+.19,C.cream);
  }
  box(bay,1.9,1.43,1.06,0,.715,-4.01,C.stoneDark);
  box(bay,2.00,3.02,.16,0,2.92,-4.62,C.ink);
  for(const side of [-1,1]){
   const rail=box(bay,.062,.078,3.65,side*.84,1.31,-1.77,C.edge);
   rail.rotation.x=.392;
   for(let i=0;i<3;i++)box(bay,.051,.69,.051,side*.84,.50+.445*i,-.60-1.09*i,C.steel);
  }
 }
 return {metro,stairs,concourse,hub,stairBays,stairSpread,updateJunction,
   update(travel,time,cinema=null){
    const t=((travel*2.85)%length+length)%length;
    modules.forEach((part,k)=>part.position.z=t-length*k-1);
    set.motion(t,time);
    trains[0].position.z=((time*5.5+47)%48)-22;
    trains[1].position.z=23-((time*5.1+8)%48);
    for(const {o,i,dz} of spills){o.position.z=trains[i].position.z+dz;o.visible=!cinema&&o.position.z<.95&&o.position.z>-22}
    for(const cab of cabKits)cab.visible=!!cinema;
    opening.update(cinema?{...cinema,on:true,trains:trains.map(g=>g.position.z)}:{on:false});
   }};
}
