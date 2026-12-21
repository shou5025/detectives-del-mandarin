// Textured volumes and spill cards are visible in both the WebGL and software paths.
export function stationLight({T,tex,add}){
 const palette=[['190,236,255','76,165,216'],['255,216,160','226,138,75']];
 const material=(map,opacity)=>new T.MeshBasicMaterial({
  map,transparent:true,opacity,depthWrite:false,toneMapped:false,side:T.DoubleSide
 });
 const kits=palette.map(([bright,edge])=>{
  const beam=tex(120,180,(c,w,h)=>{
   for(let y=0;y<h;y++){
    const t=y/(h-1),span=.106+.382*t, strength=.43*(1-t)**1.65+.025*Math.sin(Math.PI*t);
    const fade=Math.min(1,t*24)*Math.min(1,(1-t)*8);
    const g=c.createLinearGradient(0,0,w,0);
    g.addColorStop(0,'rgba('+edge+',0)');
    g.addColorStop(.5-span,'rgba('+edge+',0)');
    g.addColorStop(.5-.52*span,'rgba('+edge+','+strength*fade*.43+')');
    g.addColorStop(.5,'rgba('+bright+','+strength*fade+')');
    g.addColorStop(.5+.52*span,'rgba('+edge+','+strength*fade*.43+')');
    g.addColorStop(.5+span,'rgba('+edge+',0)');
    g.addColorStop(1,'rgba('+edge+',0)');
    c.fillStyle=g;c.fillRect(0,y,w,1);
   }
  });
  const halo=tex(96,96,(c,w,h)=>{
   const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
   g.addColorStop(0,'rgba('+bright+',.74)');g.addColorStop(.21,'rgba('+bright+',.31)');
   g.addColorStop(.54,'rgba('+edge+',.105)');g.addColorStop(1,'rgba('+edge+',0)');
   c.fillStyle=g;c.fillRect(0,0,w,h);
  });
  const pool=tex(112,112,(c,w,h)=>{
   const g=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
   g.addColorStop(0,'rgba('+bright+',.62)');g.addColorStop(.28,'rgba('+bright+',.38)');
   g.addColorStop(.61,'rgba('+edge+',.13)');g.addColorStop(1,'rgba('+edge+',0)');
   c.fillStyle=g;c.fillRect(0,0,w,h);
  });
  return {beam:material(beam,.73),halo:material(halo,.87),pool:material(pool,.88),window:material(pool,.54)};
 });
 const beamShape=new T.PlaneGeometry(2.31,3.04);
 const haloShape=new T.PlaneGeometry(1.55,.69);
 const poolShape=new T.PlaneGeometry(3.22,2.9);
 function fixture(parent,k,x,z){
  const m=kits[k===1?1:0];
  const air=add(parent,beamShape,m.beam,x,1.88,z);
  const glow=add(parent,haloShape,m.halo,x,3.41,z+.22);
  const pool=add(parent,poolShape,m.pool,x,.040,z);
  pool.rotation.x=-Math.PI/2;
  return {air,glow};
 }
 const windowShape=new T.PlaneGeometry(2.30,1.82);
 function windowSpill(parent,i,x){
  const o=add(parent,windowShape,kits[i===0?1:0].window,x,.036,0);
  o.rotation.x=-Math.PI/2;
  return o;
 }
 return {fixture,windowSpill};
}
