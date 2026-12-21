/* Procedural art for the platform. Textured decal reflections are shared by both renderers. */
export function platformArt(metro,{T,tex,add,box,group,decal,mat,glow,water}){
 function random(seed){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}}
 function basic(map,opacity=1){
  return new T.MeshBasicMaterial({map,transparent:opacity<1,opacity,depthWrite:opacity===1,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2});
 }
 function floor(parent,w,d,x,y,z,m){
  const mesh=add(parent,new T.PlaneGeometry(w,d),m,x,y,z);mesh.rotation.x=-Math.PI/2;return mesh;
 }
 const floors=[12,25,82].map(seed=>basic(tex(480,584,(p,w,h)=>{
  const rnd=random(seed), base=p.createLinearGradient(0,0,w,h);
  base.addColorStop(0,'#35465a');base.addColorStop(.38,'#26384c');base.addColorStop(1,'#3c5161');
  p.fillStyle=base;p.fillRect(0,0,w,h);
  const cellw=w/6, cellh=h/5;
  for(let row=0;row<5;row++)for(let col=0;col<6;col++){
   const x=col*cellw,y=row*cellh;
   const rgb=Math.floor(rnd()*18), glaze=p.createLinearGradient(x,y,x+cellw,y+cellh);
   glaze.addColorStop(0,'rgba(161,188,202,'+(.07+rgb*.004)+')');glaze.addColorStop(1,'rgba(5,17,31,'+(.10+rgb*.006)+')');
   p.fillStyle=glaze;p.fillRect(x+2,y+2,cellw-4,cellh-4);
   for(let n=0;n<14;n++){
    const ix=x+rnd()*(cellw-6)+3,iy=y+rnd()*(cellh-6)+3;
    p.fillStyle=n%3?'#8ea2af26':'#131f32a0';p.beginPath();p.ellipse(ix,iy,rnd()*3.1+.25,rnd()*1.3+.25,rnd()*3,0,Math.PI*2);p.fill();
   }
   p.strokeStyle='#122433';p.lineWidth=1.4;p.strokeRect(x,y,cellw,cellh);
   p.strokeStyle='#788e9a45';p.beginPath();p.moveTo(x+2,y+2);p.lineTo(x+cellw-2,y+2);p.stroke();
  }
  for(let i=0;i<8100;i++){
   p.fillStyle=i%3?'#98b2be19':'#03142132';p.fillRect(rnd()*w,rnd()*h,.6+rnd()*2,rnd()*2+.45);
  }
  for(let i=0;i<17;i++){
   const x=rnd()*w,y=rnd()*h;p.strokeStyle='#aab9be22';p.beginPath();p.moveTo(x,y);p.lineTo(x+9+rnd()*26,y+rnd()*3);p.stroke();
  }
 })));
 const walls=basic(tex(320,116,(p,w,h)=>{
  const rnd=random(187),g=p.createLinearGradient(0,0,0,h);
  g.addColorStop(0,'#32465b');g.addColorStop(.45,'#4b6371');g.addColorStop(1,'#273d4c');
  p.fillStyle=g;p.fillRect(0,0,w,h);
  for(let y=1;y<h;y+=18){
   p.fillStyle='#0d2032';p.fillRect(0,y,w,2);
   p.fillStyle='#879aa241';p.fillRect(0,y+2,w,1.3);
   for(let x=(y%4)*12;x<w;x+=40){p.fillStyle='#15243580';p.fillRect(x,y,1.4,18)}
  }
  for(let i=0;i<690;i++){p.fillStyle=i%3?'#a4bec51f':'#111f39a0';p.fillRect(rnd()*w,rnd()*h,rnd()*2+.5,rnd()*2+.2)}
  for(let i=0;i<32;i++){p.fillStyle='#172a3940';p.fillRect(rnd()*w,rnd()*h,1+rnd()*2,5+rnd()*23)}
 }));
 const colors=[
  {rgb:'77,239,239', bright:'#c3fff5', deep:'#0f404f', neon:glow('#6ef2ef',.74)},
  {rgb:'247,98,169', bright:'#ffc2da', deep:'#44243d', neon:glow('#fb74b7',.81)},
  {rgb:'255,181,82', bright:'#ffe0a4', deep:'#60402b', neon:glow('#ffd087',.70)}
 ];
 const black=mat('#171d2e'), conduit=mat('#4b6078'), steel=mat('#65828d',.45,.25);
 const posters=['SALIDA','LÍNEA D','NO PASE','ANDÉN 02','ESTACIÓN','CONEXIONES'];
 function puddleMask(seed){
  return tex(224,320,(p,w,h)=>{
   const rnd=random(seed), points=[];
   for(let i=0;i<36;i++){
    const a=i/36*Math.PI*2,r=.85+.10*Math.cos(a*3+seed)+rnd()*.13;
    points.push([w*.5+Math.cos(a)*w*.45*r,h*.5+Math.sin(a)*h*.45*r]);
   }
   const path=new Path2D();
   points.forEach(([x,y],i)=>{
    const a=points[(i+points.length-1)%points.length],b=points[(i+1)%points.length];
    if(i===0)path.moveTo((a[0]+x)*.5,(a[1]+y)*.5);
    path.quadraticCurveTo(x,y,(x+b[0])*.5,(y+b[1])*.5);
   });
   path.closePath();
   p.save();p.clip(path);
   const g=p.createLinearGradient(0,0,w,h);g.addColorStop(0,'#27445c');g.addColorStop(.6,'#122939');g.addColorStop(1,'#203747');
   p.fillStyle=g;p.fillRect(0,0,w,h);
   for(let i=0;i<70;i++){p.fillStyle=i%4?'#598b9f29':'#1c34476f';p.fillRect(rnd()*w,rnd()*h,rnd()*9+1,rnd()+.6)}
   p.restore();p.strokeStyle='#8aafbf52';p.lineWidth=1.15;p.stroke(path);
  });
 }
 const puddles=colors.map((_,i)=>water.material(puddleMask(110+i*17)));
 const glare=colors.map(c=>basic(tex(80,96,(p,w,h)=>{
  p.save();p.scale(w/h,1);
  const r=p.createRadialGradient(h*.5,h*.50,1,h*.5,h*.50,h*.5);
  r.addColorStop(0,'rgba('+c.rgb+',.63)');r.addColorStop(.30,'rgba('+c.rgb+',.24)');r.addColorStop(1,'rgba('+c.rgb+',0)');
  p.fillStyle=r;p.fillRect(0,0,h,h);p.restore();
 }),.72));
 const metalFloor=basic(tex(176,32,(p,w,h)=>{
  p.fillStyle='#182939';p.fillRect(0,0,w,h);
  p.strokeStyle='#8ca4af';p.lineWidth=2;p.strokeRect(1,1,w-2,h-2);
  for(let i=9;i<w-3;i+=9){p.fillStyle='#060e1c';p.fillRect(i,5,4,h-10);p.fillStyle='#5e7483';p.fillRect(i+4,7,1,h-14)}
 }));
 function decorate(g,k,L){
  const skin=floors[k%3];floor(g,4.03,L-.04,0,.024,0,skin);
  const pick=k%3,c=colors[pick],d=colors[(pick+1)%3];
  if(k%2===0)floor(g,3.94,.22,0,.026,1.73,metalFloor);
  for(const side of [-1,1]){
   const l=side<0?c:d;
   const wall=add(g,new T.PlaneGeometry(L-.07,1.38),walls,side*5.044,1.55,0);wall.rotation.y=-side*Math.PI/2;
   box(g,.075,.084,L-.16,side*5.014,2.53,0,conduit);
   box(g,.063,.04,L-.20,side*5.012,2.71,0,steel);
   box(g,.115,.095,1.65,side*2.73,3.66,.63,l.neon);
   if(k%2===0)add(g,new T.PlaneGeometry(.69,1.14),glare[side<0?pick:(pick+1)%3],side*2.62,3.44,1.48);
   box(g,.085,.073,.74,side*2.44,3.49,-1.15,l.neon);
   box(g,.052,.055,L-.20,side*2.40,.091,.01,l.neon);
   // Architectural glow, baked separately so low-power renderers still show the color spill.
   const wallWash=add(g,new T.PlaneGeometry(2.15,1.82),glare[side<0?pick:(pick+1)%3],side*5.023,2.43,.65);
   wallWash.rotation.y=-side*Math.PI/2;
   if(k%2===0){
    const x=side*2.31,z=-L/2+.50;
    box(g,.36,.69,.078,x,2.33,z,black);
    decal(g,posters[(k+(side>0?1:0))%posters.length],x,2.38,z+.042,.33,.50,l.bright,l.deep);
   }
  }
  if(k%2===0){
   box(g,2.54,.09,.21,0,3.39,-.46,black);
   box(g,1.83,.044,.12,0,3.322,-.46,c.neon);
  }
 }
 const tunnel=group(metro,0,0,-37.1);
 box(tunnel,10.65,.20,7,0,-.39,-2.4,black);
 box(tunnel,10.6,4.6,.18,0,1.89,-5.0,black);
 for(const [i,dz] of [0,-1.1,-2.4,-3.7].entries()){
  for(const side of [-1,1]){
   box(tunnel,.28,3.8,.32,side*(4.93-i*.21),1.64,dz,conduit);
   box(tunnel,.13,.17,.08,side*(3.98-i*.37),2.49,dz+.22,colors[(i+(side>0?1:0))%3].neon);
  }
  box(tunnel,10.1-i*.61,.22,.39,0,3.52-i*.18,dz,conduit);
 }
 decal(tunnel,'D   ·   VÍA NOCTURNA',0,2.92,.23,2.34,.43,'#a0efdf','#15293a');
 const vapor=tex(144,84,(p,w,h)=>{
  p.save();p.scale(w/h,1);
  const v=p.createRadialGradient(h*.5,h*.46,1,h*.5,h*.48,h*.49);
  v.addColorStop(0,'#8eb9d477');v.addColorStop(.42,'#638eaf52');v.addColorStop(.74,'#5484ac22');v.addColorStop(1,'#31476800');
  p.fillStyle=v;p.fillRect(0,0,h,h);p.restore();
 });
 const mistMat=basic(vapor,.39);
 const mistLayers=[[-.9,.48,-15],[1.05,.52,-20.5],[-.65,.75,-27],[.75,1.02,-32]].map(([x,y,z],i)=>({
  x,y,z,i,m:add(metro,new T.PlaneGeometry(4.3+i*.49,1.28+i*.28),mistMat,x,y,z)
 }));
 const motes=Array.from({length:15},(_,i)=>({
  m:box(metro,.017,.017,.017,0,1,-8,colors[i%3].neon),i
 }));
 function motion(t,time){
  tunnel.position.z=t-36.6;
  for(const {m,x,y,z,i} of mistLayers)m.position.set(x+Math.sin(.21*time+i)*.48,y+.052*Math.cos(.31*time+i),z+t*.57);
  for(const {m,i} of motes){
   m.visible=time>0;
   m.position.set((i%5-2)*.72+Math.sin(time*.51+i*1.54)*.21,
    .28+(i%7)*.29+Math.cos(time*.68+i)*.12,-3.2-i*1.52+t);
  }
 }
 function junctionEffects(concourse){
  const pad=group(concourse);
  for(let i=0;i<3;i++)floor(pad,6.12,2.43,0,.010,-.9-i*2.46,floors[(i+1)%3]);
  floor(pad,5.48,.22,0,.025,-4.73,metalFloor);
  floor(pad,2.02,3.18,-1.32,.031,-3.58,puddles[0]);
  floor(pad,1.65,2.55,1.32,.031,-5.45,puddles[2]);
  floor(pad,.95,1.38,.25,.031,-2.27,puddles[1]);
  const wisps=[];
  for(const [i,x] of [-2.1,1.55,.11].entries()){
   const xWall=x<0?-3.05:3.05,z=-7.12+i*.76,c=colors[i];
   box(pad,.08,.46,1.23,xWall,2.02,z,black);
   box(pad,.10,.065,1.08,xWall,2.12,z,c.neon);
   const halo=add(pad,new T.PlaneGeometry(2.12,1.27),glare[i],xWall*.97,2.02,z);
   halo.rotation.y=xWall<0?Math.PI/2:-Math.PI/2;
   add(pad,new T.PlaneGeometry(.83,.92),glare[i],(xWall<0?-1:1)*2.18,2.04,z+.27);
   const m=add(pad,new T.PlaneGeometry(2.29,1.12),mistMat,x,.45,z+.31);
   wisps.push({m,x,z,i});
   box(pad,.12,.10,5.96,xWall,3.19,-4.80,conduit);
  }
  for(const side of [-1,1]){
   // Paired station plaques flush with the inner wall (x = ±3.05), clear of the portal posts.
   const mount=group(pad,side*3.046,1.52,-6.56);
   mount.rotation.y=-side*Math.PI/2;
   box(mount,1.31,.40,.050,0,0,.025,black);
   const map=tex(384,116,(p,w,h)=>{
    const border=side<0?'#83d1c9':'#f5cb82',face=side<0?'#123d51':'#422f26';
    p.fillStyle=face;p.fillRect(0,0,w,h);
    p.strokeStyle=border;p.lineWidth=3;p.strokeRect(4,4,w-8,h-8);
    p.fillStyle=border;
    for(const x of [15,w-15])for(const y of [15,h-15]){p.beginPath();p.arc(x,y,2.5,0,Math.PI*2);p.fill();}
    p.fillStyle='#fff4d7';p.textAlign='center';p.textBaseline='middle';p.font='850 63px system-ui';
    p.fillText(side<0?'LÍNEA D':'ANDÉN',w/2,h/2+1,w-52);
   });
   add(mount,new T.PlaneGeometry(1.22,.354),basic(map),0,0,.051);
   for(let i=0;i<3;i++)box(pad,.075,.035,.88,side*3.03,1.54+i*.18,-5.52,conduit);
  }
  return (time,reduced)=>{
   const t=reduced?0:time;
   for(const {m,x,z,i} of wisps)m.position.set(x+.31*Math.sin(t*.58+i),.46+.064*Math.sin(t*.33+i),z+.31);
  };
 }
 return {decorate,motion,junctionEffects,wallMaterial:walls};

}
