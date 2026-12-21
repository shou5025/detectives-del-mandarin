// Intermittent ceiling leaks; each impact is anchored to an existing puddle.
const SOURCES=[
 {x:1.30,z:-5.42,wait:.30,period:2.14},
 {x:-1.43,z:-4.05,wait:1.27,period:2.69},
 {x:1.51,z:-5.93,wait:1.82,period:3.41},
];
const ceiling=4.102,water=.031,fall=.88,rippleLife=.86;
export function dripState(time,{wait,period}){
 const age=time<wait?-1:(time-wait)%period;
 if(age<0)return {falling:false,ripple:false};
 if(age<fall){const t=age/fall;return {falling:true,t,y:ceiling-.075-(ceiling-.075-water)*t*t,ripple:false};}
 const ripple=(age-fall)/rippleLife;
 return {falling:false,ripple:ripple<1,t:ripple};
}
export function buildJunctionDrips(parent,{T,add,tex}){
 const material=(map,opacity)=>new T.MeshBasicMaterial({map,transparent:true,opacity,depthWrite:false,toneMapped:false,side:T.DoubleSide});
 const trail=tex(32,128,(c,w,h)=>{
  const stem=c.createLinearGradient(0,0,0,h);
  stem.addColorStop(0,'#a2d9f600');stem.addColorStop(.60,'#abd9f275');stem.addColorStop(.86,'#dbf4ffd4');stem.addColorStop(1,'#beebff00');
  c.fillStyle=stem;c.beginPath();c.moveTo(w*.49,0);c.bezierCurveTo(w*.51,h*.38,w*.85,h*.86,w*.67,h*.98);
  c.quadraticCurveTo(w*.48,h,w*.34,h*.94);c.bezierCurveTo(w*.28,h*.88,w*.45,h*.4,w*.49,0);c.fill();
  c.fillStyle='#e9faffd8';c.beginPath();c.ellipse(w*.47,h*.88,w*.10,h*.042,0,0,Math.PI*2);c.fill();
 });
 const wave=tex(96,96,(c,w,h)=>{
  const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
  [[0,'#97cbe600'],[.59,'#97cbe600'],[.70,'#c3e7f211'],[.78,'#e0f3f7ad'],[.83,'#d9eefba6'],[.90,'#527d9a8a'],[1,'#55758e00']].forEach(([p,v])=>g.addColorStop(p,v));
  c.fillStyle=g;c.fillRect(0,0,w,h);
 });
 const stain=tex(72,72,(c,w,h)=>{
  const g=c.createRadialGradient(w/2,h/2,1,w/2,h/2,w/2);
  g.addColorStop(0,'#091520a9');g.addColorStop(.36,'#0f1b2a85');g.addColorStop(1,'#15374c00');
  c.fillStyle=g;c.fillRect(0,0,w,h);
 });
 const plane=new T.PlaneGeometry(1,1), stainMat=material(stain,.76), dropMat=material(trail,.98);
 const emitters=SOURCES.map((s,i)=>{
  const damp=add(parent,plane,stainMat,s.x,ceiling,s.z);damp.rotation.x=Math.PI/2;damp.scale.set(.61,.52,1);
  const drip=add(parent,plane,dropMat,s.x,0,s.z);drip.visible=false;
  const ringMat=material(wave,.8),ring=add(parent,plane,ringMat,s.x,water+.009+i*.001,s.z);
  ring.rotation.x=-Math.PI/2;ring.visible=false;
  return {s,drip,ring,ringMat};
 });
 return (time,reduced)=>{
  let falling=0,impact=0;
  for(const {s,drip,ring,ringMat} of emitters){
   const frame=dripState(time,s);
   drip.visible=!reduced&&frame.falling;
   ring.visible=!reduced&&frame.ripple;
   if(drip.visible){
    falling++;
    const span=Math.min(.07+.48*frame.t,(ceiling-frame.y)*1.8);
    drip.position.y=frame.y+span*.33;
    drip.scale.set(.09+frame.t*.055,span,1);
   }
   if(ring.visible){
    impact++;
    const t=frame.t,size=.055+.53*(1-(1-t)**1.45);
    ring.scale.set(size,size,1);ringMat.opacity=.89*(1-t)**1.25;
   }
  }
  return falling&&impact?'both':falling?'falling':impact?'ripples':'idle';
 };
}
