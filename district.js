import coast from './coast.js'
import * as T from './vendor/three.module.min.js'
import outline from './boundary.js'

const tau=2*Math.PI, gold=0xe4ac52, bronze=0x845032, ivory=0xffdfa1, red=0x95291d
const clamp=x=>Math.min(1,Math.max(0,x))
const ease=x=>clamp(x)**2*(3-2*clamp(x))
let seed=221
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const project=(lon,lat)=>new T.Vector3((lon-87.56)*110,0,(24.06-lat)*120)
const points=towns.map(t=>project(t[3],t[2]))
const cube=new T.BoxGeometry(), round=new T.CylinderGeometry(1,1,1,32)
const ball=new T.SphereGeometry(1,16,12),stone=new T.DodecahedronGeometry()
const peak=new T.ConeGeometry(1,1,8)
const metal=new T.MeshStandardMaterial({roughness:.56,metalness:.24})
// Batch identical parts to limit draw calls on mobile.
function kit(parent){
 const group=new T.Group(),batches=new Map()
 parent.add(group)
 function add(shape,color,x,y,z,w,h,d,ry=0,rz=0){
  const part=new T.Object3D()
  part.position.set(x,y,z);part.scale.set(w,h,d);part.rotation.set(0,ry,rz)
  part.updateMatrix()
  if(!batches.has(shape))batches.set(shape,[])
  batches.get(shape).push([part.matrix,color])
 }
 function finish(){
  for(const [shape,parts] of batches){
   const batch=new T.InstancedMesh(shape,metal,parts.length)
   parts.forEach(([matrix,color],i)=>{
    batch.setMatrixAt(i,matrix)
    batch.setColorAt(i,new T.Color(color))
   })
   batch.castShadow=batch.receiveShadow=true
   group.add(batch)
  }
  return group
 }
 return {add,finish}
}
function slab(scene){
 const coords=outline.map(([lon,lat])=>project(lon,lat))
 const shape=new T.Shape(coords.map(v=>new T.Vector2(v.x,-v.z)))
 const geo=new T.ExtrudeGeometry(shape,{depth:1.1,bevelThickness:.12,bevelSize:.09,bevelSegments:1})
 geo.rotateX(-Math.PI/2)
 const land=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x9f6239,roughness:.93}))
 land.position.y=-1.1;land.receiveShadow=true;scene.add(land)
 const border=new T.TubeGeometry(new T.CatmullRomCurve3(coords,true),900,.125,5,true)
 scene.add(new T.Mesh(border,new T.MeshStandardMaterial({color:gold,emissive:0x794111})))
 const table=new T.Mesh(new T.PlaneGeometry(500,500),new T.MeshStandardMaterial({color:0x211613}))
 table.rotation.x=-Math.PI/2;table.position.y=-1.45;scene.add(table)
 const lines=new T.GridHelper(300,60,0x734e32,0x4c3220)
 lines.position.y=-1.44;scene.add(lines)
 const {add,finish}=kit(scene)
 for(let i=0;i<1850;i++){
  const x=rand()*100-50,z=rand()*124-62
  if(points.some(p=>Math.hypot(x-p.x,z-p.z)<5))continue
  let inside=false
  for(let a=0,b=coords.length-1;a<coords.length;b=a++){
   const u=coords[a],v=coords[b]
   if((u.z>z)!=(v.z>z)&&x<(v.x-u.x)*(z-u.z)/(v.z-u.z)+u.x)inside=!inside
  }
  if(inside){
   const s=.18+rand()*.65
   add(stone,rand()<.5?0x785332:0x6a4827,x,0,z,s,s*.55,s)
  }
 }
 finish()
}
function gear(parent,r,n){
 const {add,finish}=kit(parent)
 add(round,bronze,0,.12,0,r,.24,r)
 add(round,gold,0,.26,0,r*.94,.08,r*.94)
 add(round,0x462818,0,.33,0,r*.9,.09,r*.9)
 for(let i=0;i<n;i++){
  const a=tau*i/n,x=Math.sin(a),z=Math.cos(a)
  add(cube,gold,x*r,.15,z*r,r*3/n,.27,r*.14,a)
  add(round,ivory,x*r*.83,.39,z*r*.83,.055,.08,.055)
 }
 return finish()
}
function town(scene,i){
 const root=new T.Group()
 root.position.copy(points[i]);scene.add(root)
 const wheel=gear(root,4.15,48)
 const deck=kit(root)
 deck.add(round,bronze,0,.41,0,3.32,.18,3.32)
 deck.add(round,i===1?0x387478:0xa56537,0,.52,0,3.18,.08,3.18)
 deck.finish()
 const {add,finish}=kit(root)
 const box=(...a)=>add(cube,...a)
 function shrine(x,y,z,s,c){
  add(round,c,x,y+s*.25,z,s*.48,s*.5,s*.48)
  add(round,gold,x,y+s*.53,z,s*.53,s*.08,s*.53)
  add(ball,c,x,y+s*.55,z,s*.48,s*.64,s*.48)
  add(peak,gold,x,y+s*1.17,z,s*.23,s*.48,s*.23)
  add(ball,ivory,x,y+s*1.44,z,s*.075,s*.075,s*.075)
 }
 function stairs(){
  for(let j=0;j<5;j++)box(ivory,0,.05+j*.08,2.45-j*.21,1.8,.12+j*.15,.29)
 }
 for(let k=0;k<19;k++){
  const a=(k/18-.5)*3.8,x=Math.sin(a)*3,z=-Math.cos(a)*3,h=.48+rand()*.6
  add(round,bronze,x,.47,z,.06,.9,.06)
  add(stone,[0x52572a,0x96411b,0xd5862a][k%3],x,1,z,.44,h,.44)
 }
 if(i===0){
  for(let j=-2;j<=2;j++){
   box(ivory,j,1,0,.95,2,2)
   box(0x34516a,j,2,0,1,.18,2.1)
   for(let k=0;k<3;k++)box(0x442916,j,.5+k*.53,1.01,.43,.34,.05)
  }
  box(0x41718c,0,1.06,1.35,2.1,.13,.8)
  for(const x of [-.9,.9])box(ivory,x,.5,1.66,.12,1,.12)
 }else if(i===2){
  for(let j=0;j<8;j++)add(stone,0x885641,rand()*4-2,.25,rand()*3-1.5,.95,.8,.8,rand())
  add(stone,0x86452e,-.55,1.15,0,1.6,1.65,1.35,.15,.2)
  add(stone,0xb66c40,-.24,3.04,0,1.36,.83,1.08,.4,-.29)
  add(stone,0x9e6448,1.42,1,.5,.71,1.5,.89,.7,-.21)
 }else if(i===4){
  stairs()
  box(ivory,0,.32,0,4.65,.64,2.8)
  const colors=[0xaa3129,0x167c74,0xe0a03e,0x356c91]
  for(const side of [-1,1]){
   for(let j=-4;j<=4;j++){
    const x=j*.47
    for(let r=0;r<4;r++)box(colors[(j+4+r)%4],x,.89+r*.39,side*1.22,.44,.37,.09)
    box(ivory,x-.23,1.49,side*1.29,.055,1.78,.09)
    for(let k=0;k<7;k++){
     const a=k*Math.PI/6
     box(ivory,x+.2*Math.cos(a),1.95+.21*Math.sin(a),side*1.31,.08,.15,.08,0,a-Math.PI/2)
    }
   }
   for(let r=0;r<5;r++)box(ivory,0,.68+r*.4,side*1.3,4.32,.045,.09)
   box(0x296162,side*2.12,1.5,0,.1,1.7,2.46)
   for(let k=-3;k<=3;k++)box(ivory,side*2.19,1.5,k*.34,.08,1.73,.045)
   for(let k=0;k<8;k++)box(k%2?0x9c3d25:0xbd5331,0,2.38+k*.093,side*(1.46-k*.19),4.85,.16,.29)
  }
  box(gold,0,3.14,0,4.95,.13,.19)
 }else{
  const c=i===3?0xb95a2e:i===5?0xffe8c6:0xe6a359
  stairs()
  box(c,0,1.03,0,3.2,2,2.86)
  for(let n=0;n<4;n++)box(n%2?gold:red,0,1.92+n*.11,0,3.45+n*.055,.11,3+n*.055)
  for(let j=-1;j<=1;j++){
   const x=j*.93
   box(0x301711,x,.83,1.45,.68,1.1,.08)
   add(ball,0x301711,x,1.34,1.45,.34,.36,.05)
   for(let k=0;k<11;k++){
    const a=k*Math.PI/10
    box(gold,x+.38*Math.cos(a),1.33+.4*Math.sin(a),1.51,.12,.13,.12,0,a)
   }
  }
  if(i===3){
   for(let x=-1;x<=1;x++)for(let z=-1;z<=1;z++)shrine(x*1.14,2.3,z*1.04,x||z?.69:1.54,c)
  }else{
   shrine(0,2.3,0,i===5?2.15:1.64,i===5?red:c)
   for(const x of [-1.34,1.34])for(const z of [-1.1,1.1])shrine(x,2.3,z,.6,c)
  }
  if(i===5){
   box(gold,0,5.82,0,.04,1.09,.04)
   box(red,.37,6.16,0,.78,.39,.06,0,.08)
  }
  for(let j=0;j<20;j++){
   const a=j*.32
   add(ball,0xffbd32,2.8*Math.sin(a),.23,2.8*Math.cos(a),.075,.19,.075)
  }
 }
 const model=finish()
 model.position.y=.56
 return {wheel,model}
}
function locomotive(scene){
 const {add,finish}=kit(scene)
 for(let i=0;i<4;i++){
  const x=-i*1.6
  add(cube,red,x,.21,0,1.49,.23,.67)
  for(const side of [-1,1])for(const dx of [-.43,.43])
   add(ball,0x251917,x+dx,.15,side*.31,.2,.2,.07)
  if(i===0){
   add(round,0x241b14,x+.32,.79,0,.13,.75,.13)
   add(round,gold,x+.32,1.16,0,.18,.12,.18)
   add(cube,0x302525,x,.47,0,1.32,.37,.52)
   add(cube,red,x-.45,.76,0,.55,.63,.64)
  }else{
   add(cube,0x235054,x,.54,0,1.46,.55,.62)
   for(let j=-2;j<=2;j++)add(cube,ivory,x+.26*j,.61,0,.17,.22,.64)
   add(cube,bronze,x,.87,0,1.52,.14,.74)
  }
 }
 const train=finish()
 const tracks=kit(scene)
 for(let k=0;k<64;k++)tracks.add(cube,bronze,k*.36-11,.07,0,.14,.14,1)
 for(const z of [-.24,.24])tracks.add(cube,gold,0,.16,z,23,.085,.08)
 const rails=tracks.finish()
 rails.position.copy(points[4]);rails.position.z+=4.85
 train.position.copy(rails.position);train.position.y=.23
 const smoke=kit(scene)
 for(let j=0;j<8;j++)smoke.add(stone,0xc8ae84,-j*.29,1.35+Math.sqrt(j)*.5,0,.12+j*.04,.12+j*.04,.12+j*.04)
 train.add(smoke.finish())
 return train
}
function makeGlobe(){
 const sky=new T.Scene()
 sky.background=new T.Color(0x0c0908)
 const paper=document.createElement('canvas')
 paper.width=2048;paper.height=1024
 const pen=paper.getContext('2d')
 pen.fillStyle='#153136';pen.fillRect(0,0,2048,1024)
 pen.fillStyle='#be8746';pen.strokeStyle='#ffe2a0';pen.lineWidth=2
 for(const loop of coast){
  if(loop.some(p=>p[1]<-70))continue
  pen.beginPath()
  for(const [lon,lat] of loop)pen.lineTo((180+lon)*2048/360,(90-lat)*1024/180)
  pen.closePath();pen.fill();pen.stroke()
 }
 pen.fillStyle='#41190125'
 for(let j=0;j<50000;j++)pen.fillRect(rand()*2048,rand()*1024,rand()*4,1.2)
 pen.strokeStyle='#ffd88755';pen.lineWidth=1
 for(let j=0;j<=24;j++){
  pen.beginPath();pen.moveTo(j*2048/24,0);pen.lineTo(j*2048/24,1024);pen.stroke()
  pen.beginPath();pen.moveTo(0,j*2048/24);pen.lineTo(2048,j*2048/24);pen.stroke()
 }
 const texture=new T.CanvasTexture(paper)
 texture.colorSpace=T.SRGBColorSpace
 const globe=new T.Mesh(new T.SphereGeometry(1,72,48),new T.MeshStandardMaterial({map:texture,metalness:.18,roughness:.72}))
 sky.add(globe,new T.AmbientLight(0xffdfb9,1.3))
 const light=new T.DirectionalLight(0xffedc5,3.8)
 light.position.set(1,3,-2);sky.add(light)
 const rings=new T.Group()
 for(const r of [1.08,1.105,1.22]){
  rings.add(new T.Mesh(new T.TorusGeometry(r,.004,6,160),new T.MeshBasicMaterial({color:0xc28e4a})))
 }
 const ticks=kit(rings)
 for(let n=0;n<120;n++){
  const a=tau*n/120
  ticks.add(cube,gold,1.16*Math.cos(a),1.16*Math.sin(a),0,n%5?.036:.09,.008,.012,0,a)
 }
 ticks.finish();sky.add(rings)
 const stars=new T.BufferGeometry()
 stars.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:4200},()=>rand()*18-9),3))
 sky.add(new T.Points(stars,new T.PointsMaterial({size:.011,color:0xffd998})))
 return {sky,rings}
}

const times=[0,6,12,18,24,36,48,54,62]
export function makeDistrict(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false})
 renderer.shadowMap.enabled=true
 const {sky,rings}=makeGlobe()
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(41,1,.12,450)
 scene.background=new T.Color(0x231913)
 scene.fog=new T.FogExp2(0x4b2f1f,.004)
 const sun=new T.DirectionalLight(0xffdaa0,3.1)
 sun.castShadow=true
 sun.shadow.mapSize.set(1024,1024)
 Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10,near:1,far:60})
 sun.shadow.bias=-.00045
 scene.add(sun,sun.target,new T.HemisphereLight(0xffecd1,0xad6552,1.63))
 slab(scene)
 const cities=points.map((_,i)=>town(scene,i))
 const train=locomotive(scene)
 const mist=new T.Group()
 mist.position.copy(points[1])
 for(let j=0;j<14;j++){
  const puff=new T.Mesh(ball,new T.MeshBasicMaterial({color:0xffefda,transparent:true,depthWrite:false}))
  mist.add(puff)
 }
 scene.add(mist)
 const curves=points.slice(1).map((end,i)=>{
  const start=points[i],dir=end.clone().sub(start)
  const lateral=new T.Vector3(-dir.z,0,dir.x).normalize()
  const knots=[0,.26,.56,.78,1].map((t,n)=>{
   const v=start.clone().lerp(end,t).addScaledVector(lateral,[0,1.5,-1.8,1,0][n])
   v.y=.24;return v
  })
  const curve=new T.CatmullRomCurve3(knots)
  const road=new T.Mesh(new T.TubeGeometry(curve,130,.12,6,false),new T.MeshBasicMaterial({color:0xffbe53}))
  scene.add(road)
  return {curve,road}
 })
 const beacon=new T.Mesh(ball,new T.MeshBasicMaterial({color:0xffffc5}))
 scene.add(beacon)
 const sparks=new T.BufferGeometry()
 sparks.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:900},()=>rand()*22-11),3))
 const motes=new T.Points(sparks,new T.PointsMaterial({color:0xffbf61,size:.044}))
 scene.add(motes)
 const focus=new T.Vector3()
 let w,h
 function render(t){
  if(w!==innerWidth||h!==innerHeight){
   w=innerWidth;h=innerHeight
   renderer.setPixelRatio(Math.min(1.5,devicePixelRatio,1500/Math.max(w,h)))
   renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
  }
  if(t<0){
   const time=t+4,zoom=ease((time-1.4)/2.6)
   const lon=(20+68*ease(time/3.9))*Math.PI/180,lat=.31+.17*zoom
   const distance=T.MathUtils.lerp(4.5/Math.min(1,camera.aspect),1.47,zoom)
   camera.position.set(Math.cos(lon)*Math.cos(lat),Math.sin(lat),-Math.sin(lon)*Math.cos(lat)).multiplyScalar(distance)
   camera.lookAt(0,0,0)
   rings.quaternion.copy(camera.quaternion);rings.rotateZ(time*.22)
   renderer.render(sky,camera)
   return
  }
  const fit=Math.max(1,.89/camera.aspect)
  const i=times.findIndex(v=>v>t)-1
  const elapsed=t-times[i],duration=times[i+1]-times[i]
  const progress=elapsed/duration
  const finale=i===7
  const moving=!finale&&i<6?ease((elapsed-duration+2.6)/2.6):0
  const lift=Math.sin(moving*Math.PI)
  const retreat=finale?ease(elapsed/3.6):0
  const index=Math.min(i,6)
  focus.copy(points[index])
  if(moving)focus.copy(curves[index].curve.getPointAt(moving))
  beacon.visible=moving>0;beacon.position.copy(focus);beacon.position.y=.62
  beacon.scale.setScalar(.35+lift*.25)
  focus.y=1.25+(i===5?.85:0)
  focus.lerp(new T.Vector3(0,0,3),retreat)
  curves.forEach(({road},n)=>{
   const fraction=n<i?1:n===i?moving:0
   road.geometry.setDrawRange(0,Math.floor(130*fraction)*36)
  })
  cities.forEach(({model,wheel},j)=>{
   wheel.rotation.y=t*.37+j
   model.scale.y=.015+.985*ease((t-times[j]+.2)/1.55)
  })
  mist.visible=i===1
  mist.children.forEach((p,j)=>{
   const phase=(j/14+t*.35)%1
   p.position.set(Math.sin(j*17)*1.9+phase,.6+3.8*phase,1.9+Math.cos(j)*.5)
   p.scale.setScalar(.09+.44*phase);p.material.opacity=.45*(1-phase)
  })
  train.position.x=points[4].x+10-(elapsed-1)*1.86
  train.visible=i===4
  motes.position.copy(focus);motes.rotation.y=t*.09
  sun.target.position.copy(focus);sun.position.copy(focus).add(new T.Vector3(-12,18,11))
  const distance=(13.7+1.6*Math.cos(progress*Math.PI)+lift*24)*fit
  const radius=T.MathUtils.lerp(distance,197*Math.max(1,.75/camera.aspect),retreat)
  const turn=(progress-.42)*1.5*(1-retreat)
  const angle=.47+lift*.69+retreat*.98
  camera.position.copy(focus).add(new T.Vector3(Math.sin(turn)*Math.cos(angle),Math.sin(angle),Math.cos(turn)*Math.cos(angle)).multiplyScalar(radius))
  camera.lookAt(focus)
  camera.far=Math.max(450,radius*1.8);camera.updateProjectionMatrix()
  renderer.render(scene,camera)
  return {index,finale,elapsed,labels:points.map(p=>p.clone().project(camera))}
 }
 return render
}
