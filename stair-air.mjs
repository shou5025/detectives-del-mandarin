// Low-cost atmospheric animation shared by the GPU and software scene.
export function buildStairAir(parent,{T,group,add,ell,tex,glow}){
 let state=0x84e73f;
 const rand=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state/4294967296};
 const root=group(parent), drift=group(root), trash=group(root);
 const gold=glow('#f6d6ae',.24),dustBlue=glow('#a5bfc8',.18);
 const dust=Array.from({length:39},(_,i)=>{
  const size=.006+rand()*.013;
  const m=ell(drift,0,0,0,size*(1.1+rand()*.25),size,size,i%3?gold:dustBlue);
  return {m,size,x:(rand()-.5)*2.7,y:.84+rand()*2.15,z:-5.0-rand()*3.63,phase:rand()*Math.PI*2,i};
 });
 const scraps=[
  {base:'#ded3b2',print:'#9b7a56',aspect:.72},
  {base:'#acb9bd',print:'#315774',aspect:1.0},
  {base:'#d2ad70',print:'#7d5350',aspect:.46},
  {base:'#e0d7bd',print:'#a19b81',aspect:.8}
 ];
 const paper=scraps.map(({base,print,aspect},i)=>{
  const map=tex(88,110,(p,w,h)=>{
   p.beginPath();p.moveTo(5,8);p.lineTo(w-12,5);p.lineTo(w-3,20);p.lineTo(w-9,h-8);
   if(i%2===0){p.lineTo(w*.55,h-4);p.lineTo(w*.45,h-12);p.lineTo(w*.31,h-6)}
   p.lineTo(7,h-9);p.closePath();p.save();p.clip();
   const fill=p.createLinearGradient(0,0,w,h);fill.addColorStop(0,base);fill.addColorStop(.65,base);fill.addColorStop(1,'#817461');
   p.fillStyle=fill;p.fillRect(0,0,w,h);
   if(i!==3){
    p.fillStyle=print;p.globalAlpha=.64;
    p.fillRect(12,18,w-25,5);
    for(let j=0;j<5;j++)p.fillRect(12,33+j*8,17+(j*19)%40,1.6);
   }
   p.globalAlpha=.24;p.strokeStyle='#655a55';p.lineWidth=1.95;
   p.beginPath();p.moveTo(w*.15,0);p.lineTo(w*.57,h*.49);p.lineTo(w,h*.66);p.stroke();
   p.restore();
  });
  const m=new T.MeshBasicMaterial({map,side:T.DoubleSide,transparent:true,opacity:.98,depthWrite:false});
  const g=new T.PlaneGeometry(.20*aspect,.25,3,3);
  const position=g.attributes.position;
  for(let a=0;a<position.count;a++){
   const x=position.getX(a),y=position.getY(a);
   position.setZ(a,.032*Math.sin(x*17+i)+.020*Math.sin(y*15-i));
  }
  g.computeVertexNormals();
  return {m:add(trash,g,m,0,0,0),i};
 });
 const beamMap=tex(160,180,(p,w,h)=>{
  const im=p.createImageData(w,h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const f=y/(h-1), spread=.11+.33*f, d=Math.abs(x/(w-1)-.5)/spread;
   const v=Math.max(0,1-d)**1.65*(1-f)**.78*Math.min(1,f*10);
   const k=(y*w+x)*4;im.data[k]=255;im.data[k+1]=198;im.data[k+2]=125;im.data[k+3]=Math.round(v*87);
  }
  p.putImageData(im,0,0)
 });
 const beamMat=new T.MeshBasicMaterial({map:beamMap,transparent:true,opacity:.53,depthWrite:false,toneMapped:false});
 function attachBeam(pendant){return add(pendant,new T.PlaneGeometry(1.02,1.53),beamMat,0,-.97,.09)}
 function update(active,t,lampX,reduced){
  root.visible=active;drift.visible=trash.visible=!reduced;
  if(!active||reduced)return false;
  for(const {m,size,x,y,z,phase,i} of dust){
   const lift=(y-.84+t*(.036+(i%4)*.016))%2.17;
   m.position.set(lampX*.62+x+Math.sin(.75*t+phase)*.31,.84+lift,z+.25*Math.cos(t*.47+phase));
   m.scale.setScalar(size*(.81+.19*Math.sin(t*1.36+phase)));
  }
  let lifted=false;
  // A few scraps lift in sequence on a draft, travel close to the stair treads, then settle.
  for(const {m,i} of paper){
   const p=((t-i*.31-.29)%6.5+6.5)%6.5/2.75;
   m.visible=p<1.0;
   if(!m.visible)continue;
   lifted=true;
   const arc=Math.sin(p*Math.PI), z=-4.45-p*(1.52+i*.21);
   const floor=.13+Math.max(0,Math.min(1.19,(-z-4.57)*.414));
   const x=-2.02+p*(2.35+i*.27)+Math.sin(p*7.1+i)*.24;
   m.position.set(x,floor+arc*(.25+i*.10)+.06*Math.sin(p*17+i),z);
   m.rotation.set(-1.12+p*6.1+i*.72,.49+2.75*p+i*.41,1.6*Math.sin(p*7+i));
   m.scale.setScalar(Math.min(1,.25+p*9,.28+(1-p)*8));
  }
  return lifted;
 }
 return {attachBeam,update};
}
