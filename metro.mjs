// Shared geometry for the WebGL and software paths. All distances are in world units.
export function buildMetro(scene,{group,box,round,decal,mat,glow,ell}){
 const C={
  ground:mat('#456477'),stone:mat('#86a6a9'),stoneDark:mat('#517082'),dark:mat('#183448'),roof:mat('#365264'),
  blue:mat('#30727e'),cream:mat('#e0c18d'),edge:mat('#ffcf74'),track:mat('#233945'),steel:mat('#799aa2'),
  cool:glow('#bff4f2',.48),warm:glow('#ffd68a',.52),night:mat('#173449'),glass:mat('#2f6979'),
  rose:mat('#bf6264'),mint:mat('#4c9c96'),ink:mat('#233f52'),coral:mat('#f29569'),paper:mat('#fbdfb1')
 };
 const metro=group(scene), concourse=group(scene), stairs=group(scene);
 const modules=[], length=5.6;
 for(let k=0;k<7;k++){
  const g=group(metro);modules.push(g);
  box(g,4.82,.24,length,0,-.13,0,C.stoneDark);
  box(g,10.6,.19,length,0,3.85,0,C.roof);
  for(let j=0;j<3;j++){
   const z=(j-1)*length/3;
   box(g,1.43,.035,1.82,0,-.008,z,k%3===1?C.stone:C.ground);
   for(const side of [-1,1]){
    box(g,1.27,.04,1.82,side*1.38,-.008,z,C.stoneDark);
    box(g,.37,.05,1.82,side*2.19,-.005,z,C.edge);
    for(let q=0;q<3;q++)box(g,.20,.017,.031,side*2.19,.031,z+(q-1)*.45,C.cream);
    box(g,2.8,.13,.094,side*3.85,-.26,z,C.track);
   }
  }
  for(const side of [-1,1]){
   box(g,3.18,.19,length,side*4.0,-.45,0,C.dark);
   for(const x of [3.18,4.06])box(g,.065,.08,length,side*x,-.25,0,C.steel);
   box(g,.22,4.2,length,side*5.27,1.66,0,C.blue);
   box(g,.12,1.32,length-.15,side*5.12,1.55,0,C.stone);
   const z=-length/2+.28;
   box(g,.27,3.75,.38,side*2.33,1.87,z,C.ink);
   box(g,.36,.92,.44,side*2.33,.44,z,C.blue);
   box(g,.38,.08,.46,side*2.33,.91,z,C.edge);
   box(g,.56,.075,2.37,side*1.96,3.64,.45,C.cool);
  }
  box(g,10.62,.23,.31,0,3.68,-length/2+.28,C.dark);
  box(g,2.77,.11,.72,0,3.55,.27,C.blue);
  box(g,2.50,.05,.51,0,3.47,.27,k%3===1?C.warm:C.cool);
  if(k%3===0){
   box(g,2.05,.41,.14,0,2.98,-1.40,C.ink);
   decal(g,k===0?'M · ANDÉN 01':'M · LÍNEA D',0,2.98,-1.316,1.99,.40,'#ffe2a6','#19384c');
  }
 }
 const trains=[];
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
    for(const z of [-2.2,0,2.2]){
     box(g,.039,.91,1.50,face*.979,1.75,z,C.ink);
     box(g,.048,.61,1.25,face*.997,1.81,z,C.glass);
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
   }
  }
 }
 // Three genuine open passages; reverse travel is back down the arrival platform.
 const hub=group(concourse,0,0,-7.65), spread=1.80;
 box(concourse,6.5,.19,19,0,-.10,-6.7,C.ground);
 box(concourse,6.7,.17,19,0,4.20,-6.7,C.roof);
 for(const side of [-1,1]){
  box(concourse,.30,4.2,11,side*3.20,2.09,-3.35,C.blue);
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
   box(hall,.08,.066,6.1,side*.69,.81,-3,C.steel);
  }
  for(let j=0;j<3;j++)box(hall,1.17,.06,.40,0,2.96,-.65-j*2.34,i===0?C.cool:C.warm);
  box(hall,1.54,3.1,.18,0,1.52,-6.03,C.night);
  for(const side of [-1,1])box(path,.17,3.15,.60,side*.81,1.56,.014,C.stoneDark);
  box(path,1.77,.34,.6,0,3.04,.018,C.ink);
  decal(path,['‹','↑','›'][i+1],0,3.03,.325,.73,.31,'#ffdf92','#17364e');
  box(path,1.63,.06,.31,0,.031,.13,C.edge);
 }
 for(const x of [-2.74,-.9,.9,2.74])box(hub,.25,3.1,.55,x,1.53,.08,C.stoneDark);

 const stairBays=[], stairSpread=1.18;
 box(stairs,5.3,.19,13,0,-.112,-3.7,C.stoneDark);
 box(stairs,5.4,.18,10,0,4.45,-3.8,C.roof);
 box(stairs,.20,4.5,6.7,0,2.19,-6.68,C.blue);
 for(const s of [-1,1]){
  box(stairs,.16,4.43,12,s*2.35,2.2,-4.8,C.blue);
  box(stairs,.12,.11,8,s*2.25,2.75,-4.38,C.steel);
  const bay=group(stairs,s*stairSpread,0,-4.44);stairBays.push(bay);
  box(bay,1.82,.07,1.4,0,.023,.55,C.ground);
  box(bay,1.74,.04,.19,0,.066,.17,C.edge);
  for(let i=0;i<9;i++){
   const top=(i+1)*.159,z=-.27-i*.385;
   box(bay,1.81,top,.415,0,top/2,z,C.stone);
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
 return {metro,stairs,concourse,hub,stairBays,stairSpread,
   update(travel,time){
    const t=((travel*2.85)%length+length)%length;
    modules.forEach((part,k)=>part.position.z=t-length*k-1);
    trains[0].position.z=((time*5.5+47)%48)-22;
    trains[1].position.z=23-((time*5.1+8)%48);
   }};
}
