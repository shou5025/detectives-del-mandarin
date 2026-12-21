// Matte window projections, registered to passing train windows; the platform is dry.
// The column is part of the platform bay, never a standalone foreground prop.
// Keep the same support depth; wider platform columns sit on the gold edge.
export function makeStationCladding({T,group,box,add,mat,tex}){
 // Retain the existing wall recipe’s random sequence after removing the old column atlas.
 let seed=270208867;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const core=mat('#354957',.67,.18), base=mat('#1c2a32',.85);
 const faces=new Map();
 function plane(w,h){const k=w+'x'+h;if(!faces.has(k))faces.set(k,new T.PlaneGeometry(w,h));return faces.get(k)}
 const plate=tex(128,46,(c,w,h)=>{
  c.fillStyle='#152d40';c.fillRect(0,0,w,h);
  c.fillStyle='#efc17a';c.fillRect(0,0,3,h);c.fillRect(10,11,23,23);
  c.fillStyle='#183144';c.font='900 18px system-ui';c.fillText('D',14,29);
  c.fillStyle='#ccedf0';c.font='800 14px system-ui';c.fillText('ANDÉN',43,26);
  c.fillStyle='#7ba1af';c.fillRect(44,32,65,2);
 });
 const plateMat=new T.MeshBasicMaterial({map:plate,toneMapped:false});
 const plateGeom=new T.PlaneGeometry(.259,.094);
 // Re-use the actual adjacent wall material. Patch the brick-only UV band
 // down each face at wall scale rather than squeezing a whole wall onto a post.
 const skins=new Map();
 const hallProfile={x:9.84,y:1.88,lo:.125,hi:.875};
 const platformProfile={x:5.53,y:1.38,lo:1-109/116,hi:1-1/116};
 const stripe=mat('#e3b56e',.66,.09);
 function shell(w,h,d,p){
  const key=[w,h,d,p.x].join(':');
  if(skins.has(key))return skins.get(key);
  const xyz=[],norm=[],uv=[],idx=[];
  const span=p.y*(p.hi-p.lo), start=-h/2+.016, end=h/2-.016;
  for(let f=0;f<4;f++){
   const a=f*Math.PI/2,c=Math.round(Math.cos(a)),s=Math.round(Math.sin(a));
   const face=f%2?d:w, protrude=(f%2?w:d)*.5+.003;
   const u0=.415+(f%2)*.018, u1=u0+face/p.x;
   for(let bot=start;bot<end-1e-6;bot+=span){
    const top=Math.min(end,bot+span),v1=p.lo+(top-bot)/p.y,i=xyz.length/3;
    const coords=[[-face/2,bot,u0,p.lo],[face/2,bot,u1,p.lo],[face/2,top,u1,v1],[-face/2,top,u0,v1]];
    for(const [x,y,u,v] of coords){
     xyz.push(x*c+protrude*s,y,-x*s+protrude*c);norm.push(s,0,c);uv.push(u,v);
    }
    idx.push(i,i+1,i+2,i,i+2,i+3);
   }
  }
  const g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
  g.setAttribute('normal',new T.Float32BufferAttribute(norm,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setIndex(idx);
  skins.set(key,g);return g;
 }
 function cladPost(parent,x,y,z,w,h,d,style=wallMat,profile=hallProfile){
  const column=group(parent,x,y,z);
  box(column,w,h,d,0,0,0,core);
  const cap=Math.min(.15,w*.49);
  box(column,w+.036,cap,d+.033,0,-h*.5+cap*.5,0,base);
  add(column,shell(w,h,d,profile),style,0,0,0);
  box(column,w+.014,.025,d+.014,0,-h*.227,0,stripe);
  return column;
 }
 function platformColumn(parent,x,z,wallMaterial){
  const column=cladPost(parent,x,1.87,z,.405,3.75,.38,wallMaterial,platformProfile);
  add(column,plateGeom,plateMat,0,-.28,.198);
 }
 const wallSkin=tex(960,180,(c,w,h)=>{
  c.fillStyle='#293e4f';c.fillRect(0,0,w,h);
  const g=c.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#88a0a9');g.addColorStop(.53,'#688995');g.addColorStop(1,'#405f70');
  const bw=w/29,bh=h/8;
  for(let y=0;y<8;y++) for(let x=-1;x<30;x++){
   const xx=(x+(y%2)*.5)*bw,yy=y*bh;
   c.fillStyle=g;c.fillRect(xx+1,yy+1,bw-2,bh-2);
   c.fillStyle=rand()<.44?'#142f4c39':'#aebec225';c.fillRect(xx+1,yy+1,bw-2,bh-2);
   c.fillStyle='#c9d3d243';c.fillRect(xx+2,yy+1,bw-3,1);
  }
  for(let n=0;n<1100;n++){
   c.fillStyle=n%3?'#1d354b22':'#dfecdf38';c.fillRect(rand()*w,rand()*h,1+rand()*2,.7+rand()*1.8);
  }
  c.fillStyle='#253b4d';c.fillRect(0,h-15,w,15);c.fillStyle='#e3b56e';c.fillRect(0,h-15,w,3);
  c.fillStyle='#5b727d';c.fillRect(0,0,w,3);
 });
 const wallMat=new T.MeshStandardMaterial({map:wallSkin,roughness:.88});
 function wallBand(parent,w,h,x,y,z,yaw){
  const band=add(parent,plane(w,h),wallMat,x,y,z);
  band.rotation.y=yaw;
 }
 function stairCap(parent,w,x,y,z){
  const top=add(parent,plane(w,.354),wallMat,x,y,z);
  top.rotation.x=-Math.PI/2;
 }
 return {cladPost,platformColumn,wallBand,stairCap};
}

export function buildOpeningStage(metro,{T,group,add,tex}){
 const set=group(metro),props=group(set);
 let seed=328219;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const lights=group(set);
 const beamTexture=(warm)=>tex(144,96,(c,w,h)=>{
  const colors=warm?['#f9bf9b','#fccc9c','#ff9d91']:['#9bf7ff','#94dffe','#6ad5d9'];
  for(let y=0;y<h;y++){
   const v=y/(h-1), width=.27+v*.22, fade=Math.sin(Math.PI*v)**.57;
   const g=c.createLinearGradient(0,0,w,0);
   g.addColorStop(0,colors[2]+'00');g.addColorStop(.5-width,colors[0]+'00');
   g.addColorStop(.50-width*.72,colors[0]+(Math.round(fade*110).toString(16).padStart(2,'0')));
   g.addColorStop(.5,colors[1]+(Math.round(fade*150).toString(16).padStart(2,'0')));
   g.addColorStop(.50+width*.72,colors[2]+(Math.round(fade*110).toString(16).padStart(2,'0')));
   g.addColorStop(Math.min(1,.50+width),colors[2]+'00');g.addColorStop(1,colors[2]+'00');
   c.fillStyle=g;c.fillRect(0,y,w,1)
  }
 });
 const beamGeometry=new T.PlaneGeometry(.98,2.38,1,1);
 // Rotated 90 degrees on the floor: short window-width band along Z, letting
 // the light extend inward from the train without any mirror imagery.
 beamGeometry.rotateZ(Math.PI/2);beamGeometry.rotateX(-Math.PI/2);
 const projected=[false,true].map(warm=>new T.MeshBasicMaterial({
  map:beamTexture(warm),transparent:true,opacity:.85,depthWrite:false,toneMapped:false
 }));
 const strips=[[],[]];
 for(let i=0;i<2;i++) for(let n=0;n<12;n++){
  const p=add(lights,beamGeometry,projected[i],i?1.10:-1.10,.041,0);p.rotation.y=i?.31:-.31;
  strips[i].push(p);
 }
 const dustTex=tex(24,24,(c,w,h)=>{
  const g=c.createRadialGradient(12,12,0,12,12,12);
  g.addColorStop(0,'#ffdfb0f0');g.addColorStop(.34,'#ffcf8cc0');g.addColorStop(1,'#ffcf8c00');c.fillStyle=g;c.fillRect(0,0,w,h)
 });
 const dustMat=new T.MeshBasicMaterial({map:dustTex,transparent:true,opacity:.46,depthWrite:false,toneMapped:false});
 const specks=Array.from({length:20},(_,i)=>({o:add(props,new T.PlaneGeometry(.026,.026),dustMat,0,0,0),x:(rand()-.5)*3.4,y:.35+rand()*2.6,z:-2-rand()*14,d:rand()*5}));
 return {
  update({on,reduced,time,trains}){
   set.visible=on;if(!on)return;
   for(let i=0;i<2;i++) for(const [n,p] of strips[i].entries()){
    const z=trains[i]-Math.floor(n/3)*6.65+(n%3-1)*2.2;
    p.position.z=z;
    p.visible=z>-18&&z<.7;
   }
   const dustTime=reduced?0:time;
   for(const q of specks){q.o.position.set(q.x+Math.sin(q.d+dustTime*.66)*.34,q.y+Math.sin(q.d+dustTime*.41)*.13,q.z+Math.cos(q.d+dustTime*.29)*.45)}
  }
 };
}
