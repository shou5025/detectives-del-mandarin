import * as T from './vendor/three.module.min.js';

// Offline Canvas rasterizer for the same world-space meshes on WebGL-disabled devices.
export class MeshCanvasRenderer {
 constructor(){
  this.domElement=document.createElement('canvas');this.ctx=this.domElement.getContext('2d',{alpha:false});
  if(!this.ctx)throw Error('Canvas unavailable');
  this.domElement.dataset.engine='software';
  this.width=0;this.height=0;this.last=0;
  this.view=new T.Matrix4();this.cache=new WeakMap();this.colors=new WeakMap();this.textures=new WeakMap();
 }
 setPixelRatio(){}
 setSize(w,h){
  const ratio=Math.min(.88,780/Math.max(w,1),560/Math.max(h,1));
  this.width=Math.max(1,Math.round(w*ratio));this.height=Math.max(1,Math.round(h*ratio));
  this.domElement.width=this.width;this.domElement.height=this.height;
  this.image=this.ctx.createImageData(this.width,this.height);this.pixels=new Uint32Array(this.image.data.buffer);
  this.depth=new Float32Array(this.pixels.length);this.last=0;
 }
 texture(pic){
  let t=this.textures.get(pic);
  if(!t){const d=pic.getContext('2d').getImageData(0,0,pic.width,pic.height);t={w:d.width,h:d.height,data:d.data};this.textures.set(pic,t)}
  return t;
 }
 triangle(A,B,C,face,uvA,uvB,uvC){
  const W=this.width,H=this.height,buf=this.depth,img=this.pixels;
  const minx=Math.max(0,Math.floor(Math.min(A[0],B[0],C[0]))),maxx=Math.min(W-1,Math.ceil(Math.max(A[0],B[0],C[0])));
  const miny=Math.max(0,Math.floor(Math.min(A[1],B[1],C[1]))),maxy=Math.min(H-1,Math.ceil(Math.max(A[1],B[1],C[1])));
  const area=(B[1]-C[1])*(A[0]-C[0])+(C[0]-B[0])*(A[1]-C[1]);
  if(Math.abs(area)<.001||maxx<minx||maxy<miny)return;
  const wx0=(B[1]-C[1])/area,wy0=(C[0]-B[0])/area,wx1=(C[1]-A[1])/area,wy1=(A[0]-C[0])/area;
  const a=A[2],b=B[2],c=C[2], eps=-.00006;
  let l0=(minx+.5-C[0])*wx0+(miny+.5-C[1])*wy0, l1=(minx+.5-C[0])*wx1+(miny+.5-C[1])*wy1;
  if(!face.pic){
   for(let y=miny;y<=maxy;y++,l0+=wy0,l1+=wy1){
    let u=l0,v=l1,i=y*W+minx;
    for(let x=minx;x<=maxx;x++,i++,u+=wx0,v+=wx1){
     const n=1-u-v;if(u<eps||v<eps||n<eps)continue;
     const z=u*a+v*b+n*c;if(z<=buf[i])continue;
     buf[i]=z;img[i]=face.packed;
    }
   }
   return
  }
  const reflection=face.water&&this.waterFrame;
  const t=this.texture(face.pic), u0=uvA[0]*a,u1=uvB[0]*b,u2=uvC[0]*c,v0=uvA[1]*a,v1=uvB[1]*b,v2=uvC[1]*c;
  for(let y=miny;y<=maxy;y++,l0+=wy0,l1+=wy1){
   let u=l0,v=l1,i=y*W+minx;
   for(let x=minx;x<=maxx;x++,i++,u+=wx0,v+=wx1){
    const n=1-u-v;if(u<eps||v<eps||n<eps)continue;
    const z=u*a+v*b+n*c;if(z+0.00002<=buf[i])continue;
    const tx=Math.max(0,Math.min(t.w-1,Math.floor((u*u0+v*u1+n*u2)/z*t.w)));
    const ty=Math.max(0,Math.min(t.h-1,Math.floor((1-(u*v0+v*v1+n*v2)/z)*t.h)));
    const p=(ty*t.w+tx)*4,alp=t.data[p+3]*face.opacity/255;
    if(alp<.01)continue;
    let R=t.data[p],G=t.data[p+1],B=t.data[p+2];
    if(reflection){
     const ripple=Math.sin(y*.28+this.waterTime*3.1+tx*.14)*1.6;
     const rx=Math.max(0,Math.min(reflection.width-1.001,(1-(x+ripple)/W)*reflection.width));
     const ry=Math.max(0,Math.min(reflection.height-1.001,y/H*reflection.height));
     const ix=rx|0,iy=ry|0,fx=rx-ix,fy=ry-iy,w=reflection.width;
     const ri=(ix+iy*w)*4,row=w*4,rr=reflection.rgba,mirror=.79-.19*(y/H);
     const wa=(1-fx)*(1-fy),wb=fx*(1-fy),wc=(1-fx)*fy,wd=fx*fy;
     R=R*(1-mirror)+(rr[ri]*wa+rr[ri+4]*wb+rr[ri+row]*wc+rr[ri+row+4]*wd)*mirror;
     G=G*(1-mirror)+(rr[ri+1]*wa+rr[ri+5]*wb+rr[ri+row+1]*wc+rr[ri+row+5]*wd)*mirror;
     B=B*(1-mirror)+(rr[ri+2]*wa+rr[ri+6]*wb+rr[ri+row+2]*wc+rr[ri+row+6]*wd)*mirror;
    }
    if(alp>.99){buf[i]=z;img[i]=(255<<24)|(B<<16)|(G<<8)|R}
    else {const bg=img[i],inv=1-alp;
     img[i]=(255<<24)|(((B*alp+((bg>>16)&255)*inv)|0)<<16)|(((G*alp+((bg>>8)&255)*inv)|0)<<8)|((R*alp+(bg&255)*inv)|0)}
   }
  }
 }
 render(scene,camera,phase,reflecting=false){
  const stamp=performance.now();
  if(phase===this.phase&&stamp-this.last<35)return;
  this.last=stamp;this.phase=phase;
  scene.updateMatrixWorld(true);camera.updateMatrixWorld(true);
  const c=this.ctx,W=this.width,H=this.height,hW=W*.5,hH=H*.5,near=.13;
  const px=camera.projectionMatrix.elements[0],py=camera.projectionMatrix.elements[5];
  const rgb=0x192a46,list=[];
  const cr=(rgb>>16)&255,cg=(rgb>>8)&255,cb=rgb&255;
  this.pixels.fill((255<<24)|(cb<<16)|(cg<<8)|cr);this.depth.fill(0);
  function trim(points){
   let a=points.at(-1),last=a[2]<=-near,out=[];
   for(const b of points){
    const inside=b[2]<=-near;
    if(inside!==last){
     const q=(-near-a[2])/(b[2]-a[2]);
     out.push([a[0]+q*(b[0]-a[0]),a[1]+q*(b[1]-a[1]),-near,a[3]+q*(b[3]-a[3]),a[4]+q*(b[4]-a[4])])
    }
    if(inside)out.push(b);
    a=b;last=inside;
   }
   return out
  }
  scene.traverseVisible(mesh=>{
   if(!mesh.isMesh||!mesh.geometry?.attributes.position||Array.isArray(mesh.material))return;
   const {geometry:g,material:m}=mesh, attr=g.attributes.position, inds=g.index?.array, UV=g.attributes.uv?.array;
   if(reflecting){
    if(m.transparent||m.userData?.water)return;
    if(!g.boundingBox)g.computeBoundingBox();
    const lb=g.boundingBox.min,ub=g.boundingBox.max,world=mesh.matrixWorld.elements;
    const top=world[13]+(world[1]>=0?ub.x:lb.x)*world[1]+(world[5]>=0?ub.y:lb.y)*world[5]+(world[9]>=0?ub.z:lb.z)*world[9];
    if(top<.046)return;
   }
   const e=this.view.multiplyMatrices(camera.matrixWorldInverse,mesh.matrixWorld).elements;
   const p=attr.array;
   let v=this.cache.get(mesh);if(!v||v.length!==p.length){v=new Float32Array(p.length);this.cache.set(mesh,v)}
   let total=true,far=true;
   for(let i=0;i<p.length;i+=3){
    const x=p[i],y=p[i+1],z=p[i+2];
    v[i]=e[0]*x+e[4]*y+e[8]*z+e[12];
    v[i+1]=e[1]*x+e[5]*y+e[9]*z+e[13];
    const dz=v[i+2]=e[2]*x+e[6]*y+e[10]*z+e[14];
    if(dz<=-near)total=false;if(dz>=-43)far=false;
   }
   if(total||far)return;
   if(!this.colors.has(m)){const s=m.color?.getHex(T.SRGBColorSpace)??0xffffff;this.colors.set(m,[(s>>16)&255,(s>>8)&255,s&255])}
   const col=this.colors.get(m), emissive=m.emissiveIntensity&&m.emissive.getHex()!==0;
   const draw=g.drawRange;const end=Math.min(inds?.length??attr.count,draw.start+draw.count);
   for(let i=draw.start;i+2<end;i+=3){
    const ia=inds?inds[i]:i,ib=inds?inds[i+1]:i+1,ic=inds?inds[i+2]:i+2;
    const a=ia*3,b=ib*3,d=ic*3;
    const ax=v[a],ay=v[a+1],az=v[a+2],bz=v[b+2],dz=v[d+2];
    if(Math.min(az,bz,dz)>-near)continue;
    const ux=v[b]-ax,uy=v[b+1]-ay,uz=bz-az;
    const vx=v[d]-ax,vy=v[d+1]-ay,vz=dz-az;
    const nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;
    if(nx*ax+ny*ay+nz*az>=0&&m.side!==T.DoubleSide)continue;
    const zs=(az+bz+dz)/3;
    const uvOf=(idx)=>UV?[UV[idx*2],UV[idx*2+1]]:[0,0];
    let ps=[[ax,ay,az,...uvOf(ia)],[v[b],v[b+1],bz,...uvOf(ib)],[v[d],v[d+1],dz,...uvOf(ic)]];
    if(Math.max(az,bz,dz)>-near)ps=trim(ps);
    if(ps.length<3)continue;
    const proj=ps.map(p=>[hW+p[0]*px*hW/(-p[2]),hH-p[1]*py*hH/(-p[2]),1/(-p[2])]);
    if(proj.every(k=>k[0]<-2)||proj.every(k=>k[0]>W+2)||proj.every(k=>k[1]<-2)||proj.every(k=>k[1]>H+2))continue;
    const fog=Math.max(0,Math.min(.91,1-Math.exp(-(((-zs)*.035)**2))));
    const diffuse=(nx*-.38+ny*.72+nz*.58)/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
    let L=Math.min(1.28,.59+Math.max(0,diffuse)*.58);
    if(emissive)L=1.23;
    if(m.isMeshBasicMaterial)L=1;
    const R=Math.round(Math.min(255,col[0]*L*(1-fog)+cr*fog));
    const G=Math.round(Math.min(255,col[1]*L*(1-fog)+cg*fog));
    const B=Math.round(Math.min(255,col[2]*L*(1-fog)+cb*fog));
    const pic=m.map?.image;
    // Preserve transparent shadows, window scenery and exit signs using their authored UVs.
    list.push({proj,z:zs,packed:(255<<24)|(B<<16)|(G<<8)|R,pic:UV&&pic?.width?pic:null,uv:UV&&pic?.width?ps.map(point=>[point[3],point[4]]):null,opacity:m.transparent?m.opacity:1,water:!!m.userData?.water});
   }
  });
  for(const f of list)if(!f.pic||f.opacity>=1){
   const p=f.proj;
   for(let k=1;k<p.length-1;k++)this.triangle(p[0],p[k],p[k+1],f,f.uv?.[0],f.uv?.[k],f.uv?.[k+1]);
  }
  const transparent=list.filter(u=>u.pic&&u.opacity<1).sort((a,b)=>a.z-b.z);
  for(const f of transparent){const p=f.proj;for(let k=1;k<p.length-1;k++)this.triangle(p[0],p[k],p[k+1],f,f.uv[0],f.uv[k],f.uv[k+1])}
  c.putImageData(this.image,0,0);
 }
}
